"use strict";
const base=new URL('.',document.currentScript.src);
const d=document, dialog=d.querySelector('#searchDialog'), input=d.querySelector('#q'), results=d.querySelector('#results');
let previous, loader;
let preparedIndex, preparedSearch;
function show(){
 const index=window.notebookIndex||[];
 if(index!==preparedIndex){preparedIndex=index;preparedSearch=window.notebookSearch.prepare(index);}
 const {hits,corrected}=window.notebookSearch.search(preparedSearch,input.value);
 results.replaceChildren();
 if(!hits.length){results.textContent='No entries found. Try a shorter term, alternative spelling, or the name of an author.';return}
 if(input.value.trim()){
  const status=d.createElement('p');status.className='search-status';
  status.textContent=(corrected?'Showing results for “'+corrected+'”. ':'')+hits.length+(hits.length===1?' result':' results');
  results.append(status);
 }
 const categories=[['Essays',x=>x.url.startsWith('/essays/')],['Guides',x=>x.url.startsWith('/trails/')],['Atlas and Timelines',x=>/^\/(map|timeline)\//.test(x.url)],['Lexicon',x=>x.url.startsWith('/lexicon/')],['Other Pages',()=>true]];
 let remaining=hits;
 for(const [label,belongs] of categories){
  const items=remaining.filter(belongs);remaining=remaining.filter(x=>!belongs(x));if(!items.length)continue;
  const heading=d.createElement('h3');heading.className='search-section-title';heading.textContent=label+' ('+items.length+')';results.append(heading);
  const ul=d.createElement('ul');
  for(const x of items){const li=d.createElement('li'), a=d.createElement('a'), small=d.createElement('small');a.href=new URL(x.url.replace(/^\//,''),base);a.append(x.title);small.textContent=x.description;a.append(small);li.append(a);ul.append(li)}
  results.append(ul);
 }
}
function open(){
 if(dialog.open)return;
 previous=d.activeElement===d.body?searchButton:d.activeElement;dialog.showModal();input.focus();
 if(window.notebookIndex){show();return}
 if(!loader){results.textContent='Loading index…';loader=d.createElement('script');loader.src=new URL('search-index.js?v=search-2',base);loader.onload=show;loader.onerror=()=>{results.textContent='Search could not load. Browse the essay index instead.';loader=null};d.head.append(loader)}
}
const searchButton=d.querySelector('.searchOpen');
const searchLabel=dialog.querySelector('label[for="q"]');
searchLabel.id='searchTitle';
dialog.setAttribute('aria-labelledby',searchLabel.id);
searchButton.setAttribute('aria-keyshortcuts','Meta+K Control+K');
searchButton.onclick=open;
d.addEventListener('keydown',e=>{
 if(!e.isComposing&&e.key==='Escape'&&dialog.open){e.preventDefault();e.stopPropagation();dialog.close();return}
 if(e.isComposing||e.altKey||e.shiftKey||!(e.metaKey||e.ctrlKey)||!(e.key.toLowerCase()==='k'||e.code==='KeyK'))return;
 e.preventDefault();
 if(!e.repeat){if(dialog.open)input.focus();else open()}
},true);
input.oninput=show;
dialog.addEventListener('close',()=>previous?.focus());
const doc=d.documentElement,get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},put=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};
const tbs=d.querySelectorAll('[data-theme-set]'),sync=()=>{const c=doc.dataset.theme||'';tbs.forEach(b=>b.setAttribute('aria-pressed',b.dataset.themeSet===c))};
tbs.forEach(b=>b.addEventListener('click',()=>{const v=b.dataset.themeSet;if(v)doc.dataset.theme=v;else delete doc.dataset.theme;put('mb-theme',v||null);sync()}));sync();
const SZ=[90,100,112,125,140],size=()=>{const z=parseInt(get('mb-size')||'100',10);return SZ.indexOf(z)<0?100:z};
d.querySelectorAll('[data-size]').forEach(b=>b.addEventListener('click',()=>{const st=+b.dataset.size,i=SZ.indexOf(size()),z=st===0?100:SZ[Math.max(0,Math.min(SZ.length-1,i+st))];doc.style.setProperty('--zoom',z/100);put('mb-size',z===100?null:String(z))}));
const tog=(sel,cls,key)=>{const b=d.querySelector(sel);if(!b)return;const s=()=>b.setAttribute('aria-pressed',doc.classList.contains(cls));b.addEventListener('click',()=>{const on=!doc.classList.contains(cls);doc.classList.toggle(cls,on);put(key,on?'1':null);s()});s()};
tog('[data-dys]','dys','mb-dys');tog('[data-underline]','ul','mb-underline');tog('[data-motion]','still','mb-motion');
const menu=d.querySelector('details.a11y');if(menu){d.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open&&!dialog.open){menu.open=false;menu.querySelector('summary').focus()}});d.addEventListener('click',e=>{if(menu.open&&!menu.contains(e.target))menu.open=false})}

/* Essay of the day: rotates daily (India time) and can be paged by hand. */
(()=>{const box=document.querySelector('[data-featured]');if(!box||!window.featuredEssays)return;
const list=window.featuredEssays,card=box.querySelector('.featured-card');let i=Math.floor((Date.now()+19800000)/864e5)%list.length;
const draw=(dir)=>{const x=list[i];card.href=new URL(x.u.replace(/^\//,''),base).href;card.querySelector('.featured-tag').textContent=x.g;card.querySelector('strong').textContent=x.t;card.querySelector('.featured-deck').textContent=x.d;
if(dir&&!matchMedia('(prefers-reduced-motion:reduce)').matches)card.animate([{opacity:0,transform:'translateX('+(dir*14)+'px)'},{opacity:1,transform:'none'}],{duration:260,easing:'ease-out'})};
box.querySelectorAll('[data-f]').forEach(b=>b.addEventListener('click',()=>{const n=+b.dataset.f;i=(i+n+list.length)%list.length;draw(n)}));draw(0)})();

/* Map: highlight neighbours on hover or tap */
(()=>{const svg=document.querySelector('.net');if(!svg)return;const nodes=[...svg.querySelectorAll('.net-nodes a')],lines=[...svg.querySelectorAll('.net-edges line')];
const clear=()=>{svg.classList.remove('dim');nodes.forEach(n=>n.classList.remove('on'));lines.forEach(l=>l.classList.remove('on'))};
const on=s=>{clear();svg.classList.add('dim');const keep=new Set([s]);lines.forEach(l=>{if(l.dataset.a===s||l.dataset.b===s){l.classList.add('on');keep.add(l.dataset.a);keep.add(l.dataset.b)}});nodes.forEach(n=>{if(keep.has(n.dataset.s))n.classList.add('on')})};
nodes.forEach(n=>{n.addEventListener('mouseenter',()=>on(n.dataset.s));n.addEventListener('focus',()=>on(n.dataset.s));n.addEventListener('mouseleave',clear);n.addEventListener('blur',clear);
n.addEventListener('click',ev=>{if(matchMedia('(hover:none)').matches&&!n.classList.contains('armed')){ev.preventDefault();nodes.forEach(m=>m.classList.remove('armed'));n.classList.add('armed');on(n.dataset.s)}})});
svg.addEventListener('click',ev=>{if(ev.target===svg)clear()})})();

/* Copy summary */
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('.copy-sum');if(!b)return;const t=b.dataset.copy;const done=()=>{const o=b.textContent;b.textContent='Copied';setTimeout(()=>b.textContent=o,1600)};if(navigator.clipboard)navigator.clipboard.writeText(t).then(done,done);else{const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(e){}a.remove();done()}});

/* Phones: show the essay's first paragraph before the reading tools, contents, picture and study links. */
document.addEventListener('DOMContentLoaded',()=>{try{
  if(!matchMedia('(max-width:600px)').matches)return;
  const essay=document.querySelector('article.prose[data-essay-reader]');if(!essay)return;
  const first=[...essay.children].find(el=>el.matches('p[data-highlight-paragraph]'));if(!first)return;
  const tools=[...essay.children].filter(el=>el!==first&&el.compareDocumentPosition(first)&Node.DOCUMENT_POSITION_FOLLOWING);
  const contents=document.getElementById('on-this-page');
  essay.prepend(first);
  let at=first;
  if(contents){at.after(contents);at=contents}
  for(const el of tools){at.after(el);at=el}
  document.documentElement.classList.add('opening-first');
}catch(e){}});
/* Generated Cloudflare analytics config */
(()=>{if(location.hostname!=="manyroots.in")return;const s=document.createElement("script");s.type="module";s.src="https://static.cloudflareinsights.com/beacon.min.js";s.setAttribute("data-cf-beacon","{\"token\":\"9dedfe3416be4c1b8b722fb6d52f29c7\"}");document.head.append(s);})();
