(() => {
  'use strict';
  const article=document.querySelector('[data-essay-reader]');
  const marks=article?.querySelectorAll('mark[data-mm]');
  if(!marks?.length)return;
  const names={evidence:'Evidence',distinction:'Distinction',implication:'Why it matters'};
  const tip=document.createElement('div');
  tip.id='essay-margin-note';tip.className='essay-margin-note';tip.role='tooltip';tip.hidden=true;
  const label=document.createElement('span'), note=document.createElement('span');
  label.className='margin-note-label';note.className='margin-note-copy';
  tip.append(label,note);document.body.append(tip);
  let active=null,pinned=false,delay;
  const cancel=()=>clearTimeout(delay);
  function close(){
    cancel();
    if(active){active.setAttribute('aria-expanded','false');active.removeAttribute('aria-describedby');}
    tip.hidden=true;active=null;pinned=false;
  }
  function show(mark,point){
    cancel();
    if(active&&active!==mark)close();
    active=mark;
    const tone=mark.dataset.mmTone;
    label.textContent=names[tone]||'Margin note';note.textContent=mark.dataset.mm;
    tip.dataset.tone=tone;tip.hidden=false;
    const boxes=[...mark.getClientRects()];
    const box=boxes.find(r=>point&&point.clientX>=r.left&&point.clientX<=r.right&&point.clientY>=r.top&&point.clientY<=r.bottom)||boxes.at(-1)||mark.getBoundingClientRect();
    const viewport=document.documentElement;
    const w=tip.offsetWidth,h=tip.offsetHeight, gap=9,m=10;
    const x=Math.max(m,Math.min(viewport.clientWidth-w-m,box.left+box.width/2-w/2));
    const below=box.bottom+gap;
    const y=Math.max(m,Math.min(viewport.clientHeight-h-m,below+h<=viewport.clientHeight-m?below:box.top-h-gap));
    tip.style.left=x+'px';tip.style.top=y+'px';
    mark.setAttribute('aria-expanded','true');mark.setAttribute('aria-describedby',tip.id);
  }
  const soon=()=>{cancel();delay=setTimeout(()=>{if(!pinned&&document.activeElement!==active)close();},160);};
  marks.forEach(mark=>{
    mark.tabIndex=0;mark.setAttribute('role','button');mark.setAttribute('aria-expanded','false');
    mark.addEventListener('pointerenter',ev=>{if(!pinned&&ev.pointerType!=='touch')show(mark,ev)});
    mark.addEventListener('pointerleave',soon);
    mark.addEventListener('focus',()=>show(mark));
    mark.addEventListener('blur',()=>{pinned=false;soon()});
    const toggle=(ev)=>{
      if(active===mark&&pinned){close();return;}
      show(mark,ev);pinned=true;
    };
    mark.addEventListener('click',ev=>{if(!getSelection()?.toString().trim())toggle(ev)});
    mark.addEventListener('keydown',e=>{
      if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle();}
    });
  });
  tip.addEventListener('pointerenter',cancel);tip.addEventListener('pointerleave',soon);
  document.addEventListener('pointerdown',e=>{
    if(active&&!tip.contains(e.target)&&!e.target.closest?.('mark[data-mm]'))close();
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&active)close();});
  window.addEventListener('resize',close);window.addEventListener('scroll',close,{passive:true});
  article.parentElement.addEventListener('click',e=>{if(e.target.closest?.('.essay-reader-tools,.essay-page-nav'))close();});
})();
