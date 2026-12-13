(() => {
  'use strict';
  const essay = document.querySelector('[data-essay-reader]');
  if (!essay) return;
  const slug = essay.dataset.essayReader;

  for (const button of document.querySelectorAll('[data-essay-copy]')) {
    button.hidden = false;
    button.addEventListener('click', async () => {
      const status = button.parentElement.querySelector('[role=status]');
      const copy = button.dataset.essayCopy;
      const fallback = () => {
        const field = document.createElement('textarea');
        field.value = copy;
        Object.assign(field.style, {position:'fixed', top:'0', opacity:'0'});
        document.body.append(field); field.select();
        const ok = document.execCommand('copy');
        field.remove();button.focus();
        if (!ok) throw Error('copy failed');
      };
      try {
        try { await navigator.clipboard.writeText(copy); } catch { fallback(); }
        button.textContent = 'Copied';
        status.textContent = 'Essay link copied.';
        setTimeout(() => { button.textContent = 'Copy link'; }, 1600);
      } catch {
        status.textContent = 'Could not copy. The link is in your address bar.';
      }
    });
  }

  const ratings = essay.querySelector('[data-essay-rating]');
  if (ratings && globalThis.crypto?.getRandomValues) {
    const key = 'mb-rating-v1:' + slug, total = ratings.querySelector('[data-rating-total]');
    const status = ratings.querySelector('[data-rating-status]');
    const stars = [...ratings.querySelectorAll('[data-rate]')];
    const clear = ratings.querySelector('[data-rating-clear]');
    let own = null, token = '', initialized = false, version = 0;
    try { token = localStorage.getItem(key) || ''; localStorage.getItem(key); }
    catch { token = null; }
    if (token !== null) {
      if (!/^[a-f0-9]{32}$/.test(token)) {
        token = [...crypto.getRandomValues(new Uint8Array(16))].map(n => n.toString(16).padStart(2,'0')).join('');
      }
      const paint = ({rating,average,count}) => {
        own = rating;
        for (const star of stars) {
          const value = Number(star.dataset.rate);
          star.setAttribute('aria-pressed', String(value === own));
          star.classList.toggle('is-filled', own !== null && value <= own);
        }
        clear.hidden = own === null;
        total.textContent = count ? average.toFixed(1)+' out of 5 · '+count+' '+(count===1?'rating':'ratings') : 'No ratings yet';
      };
      async function request(action, rating) {
        const serial = ++version, write = action !== 'status';
        if (write) [...stars,clear].forEach(b => { b.disabled = true; });
        try {
          if (write) localStorage.setItem(key, token);
          const r = await fetch('https://manyroots.in/.netlify/functions/essay-rating', {
            method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({slug,token,action,rating}),
            signal:AbortSignal.timeout(8000)
          });
          if(!r.ok)throw Error('rating failed');
          const data=await r.json();
          if (!(data.rating === null || Number.isInteger(data.rating) && data.rating >= 1 && data.rating <= 5)
              || !(data.average === null || Number.isFinite(data.average) && data.average >= 1 && data.average <= 5)
              || !Number.isInteger(data.count) || data.count < 0 || (data.count > 0) !== (data.average !== null)) throw Error('invalid totals');
          if (serial !== version) return;
          paint(data);
          if (write) status.textContent = data.rating ? 'Your '+data.rating+'-star rating was saved.' : 'Your rating was cleared.';
        } catch {
          if (serial !== version) return;
          if(write){status.textContent='Could not save your rating. Please try again.';status.classList.add('visible-status');}
          else if (!total.textContent) total.textContent = 'Rating total unavailable';
        } finally {
          if (write && serial === version) [...stars,clear].forEach(b => { b.disabled = false; });
        }
      }
      function loadTotal() {
        if (initialized) return;
        initialized = true;
        void request('status');
      }
      ratings.hidden = false;
      stars.forEach(b => b.addEventListener('click', () => { initialized=true;status.classList.remove('visible-status');void request('rate', Number(b.dataset.rate)); }));
      clear.addEventListener('click', () => {status.classList.remove('visible-status');void request('remove');});
      if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(entries => {
          if (entries.some(e => e.isIntersecting)) { observer.disconnect(); loadTotal(); }
        });
        observer.observe(ratings);
      } else loadTotal();
    }
  }

  const panel = essay.querySelector('[data-personal-highlights]');
  if (!panel) return;
  const paragraphs = [...essay.querySelectorAll('[data-highlight-paragraph]')];
  if (!paragraphs.length) return;
  const key='mb-highlights-v1:'+slug;
  let records=[];
  try { const existing=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(existing))records=existing.filter(x=>x&&Array.isArray(x.parts)&&typeof x.quote==='string').slice(0,100); }
  catch { /* Broken data should never prevent reading. */ }
  const list=panel.querySelector('[data-highlight-list]'), count=panel.querySelector('[data-highlight-count]');
  const status=panel.querySelector('[data-highlight-status]');
  panel.after(status);
  const selectTool=document.createElement('button');
  selectTool.type='button';selectTool.className='selection-highlight';selectTool.textContent='Highlight';
  selectTool.hidden=true;
  document.body.append(selectTool);
  let staged=null, sequence=0, frame=0;
  const getParagraph=n=>(n?.nodeType===Node.ELEMENT_NODE?n:n?.parentElement)?.closest?.('[data-highlight-paragraph]');
  for (const p of paragraphs) if(!p.id)p.id='passage-'+p.dataset.highlightParagraph;
  const canPaint=typeof Highlight==='function'&&Boolean(globalThis.CSS?.highlights);
  const position=(p,n)=>{
    const w=document.createTreeWalker(p,NodeFilter.SHOW_TEXT);let x,last;
    while(x=w.nextNode()){
      last=x;
      if(n<=x.length)return [x,n];
      n-=x.length;
    }
    return last?[last,last.length]:null;
  };
  function rangeFor(part) {
    if(!Number.isInteger(part.block)||!Number.isInteger(part.offset)||part.offset<0||typeof part.text!=='string'||!part.text)return null;
    const p=paragraphs[part.block];if(!p)return null;
    const body=p.textContent;
    let at=part.offset;
    if(body.slice(at,at+part.text.length)!==part.text){
      at=body.indexOf(part.text);
      if(at<0||body.indexOf(part.text,at+1)>=0)return null;
    }
    const start=position(p,at),end=position(p,at+part.text.length);
    if(!start||!end)return null;
    const r=document.createRange();r.setStart(...start);r.setEnd(...end);return r;
  }
  function render() {
    const marks=records.flatMap(rec=>rec.parts.map(rangeFor).filter(Boolean));
    if(canPaint) CSS.highlights.set('mb-personal-highlight',new Highlight(...marks));
    count.textContent=records.length?'('+records.length+')':'';
    list.replaceChildren();
    if (!records.length) {
      const no=document.createElement('li');no.textContent='No highlights yet.';list.append(no);return;
    }
    for (const [i,record] of records.entries()) {
      const li=document.createElement('li');
      const quote=document.createElement('blockquote');quote.textContent=record.quote;li.append(quote);
      if(record.parts.length && rangeFor(record.parts[0])){
        const jump=document.createElement('a');
        jump.href='#'+paragraphs[record.parts[0].block].id;jump.textContent='Go to passage';li.append(jump);
      }
      const remove=document.createElement('button');remove.type='button';remove.textContent='Remove';
      remove.setAttribute('aria-label','Remove highlight '+(i+1));
      remove.addEventListener('click',()=>{
        const after=records.filter((_,j)=>j!==i);
        try{localStorage.setItem(key,JSON.stringify(after));records=after;render();panel.querySelector('summary').focus();status.textContent='Highlight removed.';}
        catch{status.textContent='Could not remove your highlight.';}
      });
      li.append(remove);list.append(li);
    }
  }
  function hide() { selectTool.hidden=true; }
  function readSelection() {
    const selection=getSelection();const id=++sequence;
    if(frame)cancelAnimationFrame(frame);
    if(!selection||selection.isCollapsed||!selection.rangeCount){
      if(document.activeElement!==selectTool)hide();return;
    }
    const r=selection.getRangeAt(0),first=getParagraph(r.startContainer),last=getParagraph(r.endContainer);
    if(!first||!last||!essay.contains(first)||!essay.contains(last)){staged=null;hide();return;}
    const lo=paragraphs.indexOf(first),hi=paragraphs.indexOf(last);
    const selected=r.toString();
    if(lo<0||hi<lo||hi-lo>5||selected.length>1600||!selected.trim()){staged=null;hide();return;}
    const parts=[];
    for(let i=lo;i<=hi;i++){
      const p=paragraphs[i],sub=document.createRange();sub.selectNodeContents(p);
      if(i===lo)sub.setStart(r.startContainer,r.startOffset);
      if(i===hi)sub.setEnd(r.endContainer,r.endOffset);
      const before=document.createRange();before.selectNodeContents(p);
      before.setEnd(sub.startContainer,sub.startOffset);
      const share=sub.toString();if(share.length)parts.push({block:i,offset:before.toString().length,text:share});
    }
    if(!parts.length){hide();return;}
    staged={parts,quote:selected.replace(/\s+/g,' ').trim()};
    frame=requestAnimationFrame(()=>{
      if(id!==sequence)return;
      const rect=r.getBoundingClientRect();
      if(rect.bottom<0||rect.top>innerHeight){hide();return;}
      selectTool.hidden=false;
      const w=selectTool.offsetWidth,h=selectTool.offsetHeight;
      selectTool.style.left=Math.max(8,Math.min(innerWidth-w-8,(rect.left+rect.right-w)/2))+'px';
      const above=rect.top-h-10;
      selectTool.style.top=(above>=8?above:Math.min(innerHeight-h-8,rect.bottom+10))+'px';
    });
  }
  selectTool.addEventListener('pointerdown',e=>e.preventDefault());
  function save() {
    if(!staged)return;
    const copy=staged;staged=null;hide();
    if(records.some(x=>JSON.stringify(x.parts)===JSON.stringify(copy.parts))){status.textContent='This passage is already highlighted.';return;}
    try{
      const after=[...records,copy].slice(-100); localStorage.setItem(key,JSON.stringify(after));records=after;render();
      getSelection()?.removeAllRanges();status.textContent='Highlight saved in this browser.';
    }catch{status.textContent='Could not save your highlight in this browser.';panel.open=true;panel.scrollIntoView({block:'nearest'});}
  }
  selectTool.addEventListener('click',save);
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape')hide();
    if(e.altKey&&e.shiftKey&&e.key.toLowerCase()==='h'&&!selectTool.hidden){e.preventDefault();save();}
  });
  document.addEventListener('selectionchange',readSelection);
  window.addEventListener('scroll',hide,{passive:true});
  window.addEventListener('resize',hide);
  panel.hidden=false;
  render();
})();
