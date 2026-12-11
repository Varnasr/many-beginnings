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

  const box=document.querySelector('[data-device-voice]');
  if(!box||!('speechSynthesis' in window)||!('SpeechSynthesisUtterance' in window))return;
  const synth=window.speechSynthesis, start=box.querySelector('[data-speak]'), stop=box.querySelector('[data-stop]'), status=box.querySelector('[role=status]');
  const title=document.querySelector('h1')?.textContent.trim()||'';
  const clean=el=>{const copy=el.cloneNode(true);copy.querySelectorAll('.cite').forEach(n=>n.remove());return copy.textContent.trim()};
  const sentences=typeof Intl.Segmenter==='function'?new Intl.Segmenter('en-IN',{granularity:'sentence'}):null;
  const paragraphs=[title,...[...essay.querySelectorAll('[data-read-aloud]')].map(clean)].filter(Boolean)
    .flatMap(text=>sentences?[...sentences.segment(text)].map(x=>x.segment.trim()).filter(Boolean):[text]);
  const voices=()=>synth.getVoices().filter(x=>x.localService&&/^en[-_]in$/i.test(x.lang));
  const select=box.querySelector('select');
  function refresh(){
    const prev=select.value;
    select.replaceChildren(...voices().map(v=>new Option(v.name,v.voiceURI)));
    if([...select.options].some(o=>o.value===prev))select.value=prev;
    start.disabled=!select.options.length;
    if(!playing)status.textContent=start.disabled?'No on-device Indian-English voice found.':'Uses the selected voice on this device.';
    select.disabled=start.disabled||playing;
  }
  let playing=false,index=0,session=0;
  const stopSpeech=()=>{session++;playing=false;synth.cancel();stop.disabled=true;start.textContent='Play';refresh();};
  const next=(stamp)=>{
    if(stamp!==session||!playing)return;
    if(index>=paragraphs.length){stopSpeech();status.textContent='End of essay.';return;}
    const u=new SpeechSynthesisUtterance(paragraphs[index]);u.lang='en-IN';u.voice=voices().find(v=>v.voiceURI===select.value);u.rate=.93;
    u.onend=()=>{index++;next(stamp);};
    u.onerror=()=>{if(stamp===session){stopSpeech();status.textContent='This device couldn’t continue reading aloud.';}};
    synth.speak(u);
  };
  start.addEventListener('click',()=>{
    if(!playing){index=0;playing=true;start.textContent='Pause';stop.disabled=false;select.disabled=true;status.textContent='Reading aloud.';next(++session);}
    else if(synth.paused){synth.resume();start.textContent='Pause';status.textContent='Reading aloud.';}
    else{synth.pause();start.textContent='Resume';status.textContent='Paused.';}
  });
  stop.addEventListener('click',stopSpeech);
  box.addEventListener('toggle',()=>{if(!box.open&&playing)stopSpeech();});
  window.addEventListener('pagehide',()=>{if(playing)stopSpeech();});
  synth.addEventListener?.('voiceschanged',refresh);
  refresh();box.hidden=false;
})();
