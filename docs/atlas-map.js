'use strict';
(() => {
 const root=document.querySelector('.atlas');
 if(!root)return;
 const tools=root.querySelector('[data-atlas-tools]'), search=root.querySelector('#atlas-search');
 const controls=[...root.querySelectorAll('[name="atlas-view"]')];
 const lines=[...root.querySelectorAll('[data-line]')];
 const byId=new Map(lines.map(r=>[r.id,r]));
 const state=root.querySelector('[data-atlas-status]'), empty=root.querySelector('[data-atlas-empty]');
 const details=root.querySelector('[data-atlas-directory]');
 const dialog=root.querySelector('[data-atlas-dialog]'), panel=dialog.querySelector('[data-dialog-content]');
 const title=dialog.querySelector('#atlas-dialog-title');
 const clean=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 let view='school',lastFocus=null,returnHash='';
 tools.hidden=false;
 const zoomSteps=[100,125,150];
 let zoomIndex=0;
 const zoomMore=root.querySelector('[data-atlas-zoom="more"]');
 const zoomLess=root.querySelector('[data-atlas-zoom="less"]');
 const zoomValue=root.querySelector('[data-atlas-zoom-value]');
 function setZoom(index){
   zoomIndex=Math.min(zoomSteps.length-1,Math.max(0,index));
   const level=zoomSteps[zoomIndex];
   root.dataset.zoom=String(level);
   zoomValue.value=level+'%';
   zoomLess.disabled=zoomIndex===0;
   zoomMore.disabled=zoomIndex===zoomSteps.length-1;
 }
 zoomLess.addEventListener('click',()=>setZoom(zoomIndex-1));
 zoomMore.addEventListener('click',()=>setZoom(zoomIndex+1));
 setZoom(0);

 function refresh(){
   const terms=clean(search.value.trim()).split(/\s+/).filter(Boolean);
   let n=0;
   for(const line of lines){
     let matches=0, moreMatches=false;
     const more=line.querySelector('[data-extra]');
     for(const stop of line.querySelectorAll('[data-stop]')){
       const normal=clean(stop.dataset.terms);
       const match=terms.every(term=>normal.includes(term));
       stop.classList.toggle('atlas-quiet',!match);
       if(match){matches++;if(more?.contains(stop))moreMatches=true;}
     }
     line.hidden=line.dataset.view!==view||!matches;
     if(more && terms.length && moreMatches)more.open=true;
     if(!line.hidden)n++;
   }
   const group=view==='school'?(n===1?'school':'schools'):(n===1?'question':'questions');
   state.textContent=n+(terms.length?' matching ':' ')+group;
   root.querySelector('[data-atlas-column]').textContent=view==='school'?'Philosophical Schools':'Questions';
   empty.hidden=n!==0;
 }
 function setView(next){
   view=next;
   controls.forEach(r=>{r.checked=r.value===next;});
   refresh();
 }
 function locationId(){try{return decodeURIComponent(location.hash.slice(1));}catch{return '';}}
 function closeBeforeJump(){
   if(dialog.open)dialog.close('jump');
 }
 function moveTo(el,changeHash=true){
   if(!el)return;
   closeBeforeJump();
   if(changeHash&&locationId()!==el.id)history.pushState(null,'','#'+el.id);
   const ancestor=el.closest('details');
   if(ancestor)ancestor.open=true;
   requestAnimationFrame(()=>el.scrollIntoView({block:'start'}));
 }
 function moveToLine(line,changeHash=true){
   if(!line)return;
   search.value='';
   setView(line.dataset.view);
   moveTo(line,changeHash);
   requestAnimationFrame(()=>line.querySelector('h3')?.focus({preventScroll:true}));
 }
 function showStop(slug,updateHash=true){
   const target=document.getElementById('stop-'+slug);
   if(!target)return;
   if(typeof dialog.showModal!=='function'){
     details.open=true;target.open=true;moveTo(target,updateHash);return;
   }
   if(!dialog.open){
     lastFocus=document.activeElement;
     returnHash=location.hash;
   }
   title.textContent=target.querySelector('summary').textContent;
   panel.replaceChildren(target.querySelector('[data-stop-content]').cloneNode(true));
   if(updateHash&&locationId()!==target.id)history.pushState({atlasStop:true},'','#'+target.id);
   if(!dialog.open)dialog.showModal();
 }
 function followLocation(initial=false){
   const id=locationId();
   if(id==='how-we-know'){
     const moved=document.querySelector('.atlas-moved a');
     if(moved){location.replace(moved.href);return;}
   }
   if(id.startsWith('stop-')){
     showStop(id.slice(5),false);return;
   }
   if(dialog.open)dialog.close('location');
   if(id==='start-with-a-question'){
     setView('question');
     if(initial)requestAnimationFrame(()=>tools.scrollIntoView({block:'start'}));
   }else if(id==='essay-network'){
     setView('school');
   }else if(byId.has(id)){
     moveToLine(byId.get(id),false);
   }else if(id.startsWith('connection-')||id.startsWith('change-')){
     const direct=document.getElementById(id);
     moveTo(direct?.dataset.jumpTo?document.getElementById(direct.dataset.jumpTo):direct,false);
   }
 }
 controls.forEach(c=>c.addEventListener('change',()=>{
   if(!c.checked)return;
   setView(c.value);
   const url=new URL(location.href);
   url.hash=c.value==='question'?'#start-with-a-question':'#essay-network';
   history.replaceState(null,'',url);
 }));
 search.addEventListener('input',refresh);
 root.addEventListener('click',ev=>{
   if(ev.button!==0||ev.metaKey||ev.ctrlKey||ev.altKey||ev.shiftKey)return;
   const a=ev.target.closest('a');
   if(!a)return;
   if(a.dataset.stopLink){ev.preventDefault();showStop(a.dataset.stopLink);return;}
   if(a.hasAttribute('data-line-link')){
     ev.preventDefault();moveToLine(byId.get(a.hash.slice(1)));return;
   }
   if(a.hasAttribute('data-connection-link')){
     ev.preventDefault();moveTo(document.getElementById(a.hash.slice(1)));return;
   }
   if(dialog.open&&a.hash==='#reading-routes')closeBeforeJump();
 });
 dialog.addEventListener('close',()=>{
   if(dialog.returnValue==='jump'||dialog.returnValue==='location'){dialog.returnValue='';return;}
   if(locationId().startsWith('stop-')){
     const url=new URL(location.href);
     url.hash=returnHash===location.hash?'#essay-network':returnHash;
     history.replaceState(null,'',url);
   }
   if(lastFocus instanceof HTMLElement&&lastFocus.isConnected)lastFocus.focus({preventScroll:true});
   dialog.returnValue='';
 });
 window.addEventListener('hashchange',()=>followLocation());
 setView('school');
 followLocation(true);
})();
