(() => {
  'use strict';
  const essay=document.querySelector('[data-essay-reader]');
  if(!essay)return;
  const slug=essay.dataset.essayReader;
  const applause=document.querySelector('[data-applause]');
  if(applause&&globalThis.crypto?.getRandomValues){
    const button=applause.querySelector('button'), status=applause.querySelector('[role=status]');
    const endpoint='https://beginnings.impactmojo.in/.netlify/functions/applause';
    const storage='mb-applause-v1:'+slug;
    let value={token:'',clapped:false};
    try{
      const saved=JSON.parse(localStorage.getItem(storage)||'null');
      if(saved&&/^[a-f0-9]{32}$/.test(saved.token))value=saved;
      button.hidden=false;
      const show=()=>{
        button.setAttribute('aria-pressed',String(Boolean(value.clapped)));
        button.querySelector('span').textContent=value.clapped?'Applauded':'Applaud';
      };
      show();
      button.addEventListener('click',async()=>{
        button.disabled=true;
        try{
          if(!value.token){
            value.token=[...crypto.getRandomValues(new Uint8Array(16))].map(v=>v.toString(16).padStart(2,'0')).join('');
            localStorage.setItem(storage,JSON.stringify(value));
          }
          const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({slug,token:value.token,action:value.clapped?'remove':'add'}),signal:AbortSignal.timeout(8000)});
          if(!response.ok)throw Error('not saved');
          const data=await response.json();
          if(typeof data.clapped!=='boolean'||!Number.isInteger(data.count))throw Error('invalid');
          value.clapped=data.clapped;localStorage.setItem(storage,JSON.stringify(value));show();
          status.textContent=(data.clapped?'Applause added. ':'Applause removed. ')+data.count+' '+(data.count===1?'reader has':'readers have')+' applauded.';
        }catch{status.textContent='Couldn’t save your applause. Please try again.';}
        finally{button.disabled=false;}
      });
    }catch{/* A blocked store cannot remember which applause belongs to this browser. */}
  }

  const box=document.querySelector('[data-recorded-voices]');
  const voices=box?.querySelector('select'), player=box?.querySelector('audio');
  if(voices&&player)voices.addEventListener('change',()=>{
    player.pause();
    player.src=voices.value;
    player.load();
  });
})();
