"use strict";
const base=new URL('.',document.currentScript.src);
const d=document, dialog=d.querySelector('#searchDialog'), input=d.querySelector('#q'), results=d.querySelector('#results'), theme=d.querySelector('#theme');
let previous, loader;
const normal=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function show(){
 let words=normal(input.value).trim().split(/\s+/).filter(Boolean);
 results.replaceChildren();
 let hits=(window.notebookIndex||[]).filter(x=>words.every(w=>normal(x.title+' '+x.description+' '+x.terms).includes(w)));
 if(!hits.length){results.textContent='No entries found.';return}
 const ul=d.createElement('ul');
 for(const x of hits){const li=d.createElement('li'), a=d.createElement('a'), small=d.createElement('small');a.href=new URL(x.url.replace(/^\//,''),base);a.append(x.title);small.textContent=x.description;a.append(small);li.append(a);ul.append(li)}
 results.append(ul)
}
function open(){
 if(dialog.open)return;
 previous=d.activeElement;dialog.showModal();input.focus();
 if(window.notebookIndex){show();return}
 if(!loader){results.textContent='Loading index…';loader=d.createElement('script');loader.src=new URL('search-index.js',base);loader.onload=show;loader.onerror=()=>{results.textContent='Search could not load. Browse the essay index instead.';loader=null};d.head.append(loader)}
}
d.querySelector('.searchOpen').onclick=open;
d.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();open()}});
input.oninput=show;
dialog.addEventListener('close',()=>previous?.focus());
theme.value=d.documentElement.dataset.theme||'device';
theme.onchange=()=>{if(theme.value==='device')delete d.documentElement.dataset.theme;else d.documentElement.dataset.theme=theme.value;try{localStorage.setItem('mb-theme',theme.value)}catch{}};
