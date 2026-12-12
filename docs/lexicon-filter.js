"use strict";
(() => {
  const filter=document.querySelector('[data-lexicon-filter]');
  if(!filter)return;
  const input=filter.querySelector('input');
  const status=filter.querySelector('[role="status"]');
  const search=filter.querySelector('[data-lexicon-search]');
  const sections=Array.from(document.querySelectorAll('.lexicon-letter'));
  const norm=(s)=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  const groups=sections.map(section=>({
    section,
    nav:document.querySelector('.lexicon-nav a[href="#'+section.id+'"]'),
    entries:Array.from(section.querySelectorAll('.lexicon-entry')).map(entry=>[entry,norm(entry.querySelector('dt').textContent+' '+entry.querySelector('dd > p').textContent)])
  }));
  const apply=()=>{
    let count=0;
    const terms=norm(input.value).split(' ').filter(Boolean);
    for(const {section,nav,entries} of groups){
      let visible=0;
      for(const [entry,text] of entries){
        entry.hidden=!terms.every(term=>text.includes(term));
        if(!entry.hidden)visible++;
      }
      section.hidden=visible===0;
      if(nav)nav.hidden=section.hidden;
      count+=visible;
    }
    status.textContent=count===0?'No matching Lexicon terms.':count+' '+(count===1?'term':'terms');
    search.hidden=!terms.length;
  };
  const reveal=()=>{
    if(location.hash.length<2)return;
    let target;
    try {target=document.getElementById(decodeURIComponent(location.hash.slice(1)));} catch {return;}
    if(target?.closest('.lexicon-letter')&&(target.hidden||target.closest('.lexicon-letter').hidden)){
      input.value='';apply();target.scrollIntoView();
    }
  };
  search.addEventListener('click',()=>{
    const q=document.querySelector('#searchDialog #q');
    const trigger=document.querySelector('.searchOpen');
    if(!q||!trigger)return;
    q.value=input.value.trim();
    trigger.click();
  });
  input.addEventListener('input',apply);
  window.addEventListener('hashchange',reveal);
  filter.hidden=false;apply();reveal();
})();
