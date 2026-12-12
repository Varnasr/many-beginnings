'use strict';
(() => {
  const prefix='mb-cornell-v1:';
  const format='many-beginnings-reading-notes';
  const status=document.querySelector('#status');
  const string=(value,limit)=>typeof value==='string'?value.slice(0,limit):'';
  const isObject=value=>value&&typeof value==='object'&&!Array.isArray(value);
  const validKey=key=>/^mb-cornell-v1:[a-z0-9]+(?:-[a-z0-9]+)*$/.test(key);
  function clean(data) {
    if(!isObject(data)||!isObject(data.sections))return null;
    const sections=Object.create(null);
    for(const [key,note] of Object.entries(data.sections)){
      if(key.length>180||!key.match(/\|\d+$/)||!isObject(note))continue;
      sections[key]={title:string(note.title,180),cues:string(note.cues,8000),notes:string(note.notes,16000)};
    }
    return {sections,summary:string(data.summary,8000)};
  }
  const combine=(a,b,max)=>{
    if(!a)return b;if(!b||a===b||a.includes('\n\nImported Notes\n'+b))return a;
    const result=a+'\n\nImported Notes\n'+b;
    if(result.length>max)throw new Error('One section exceeds the editor’s length limit. Your existing notes were kept; use the backup file for the extra text.');
    return result;
  };
  document.querySelector('#export').addEventListener('click',()=>{
    try {
      const notes=Object.create(null);
      for(let i=0;i<localStorage.length;i++){
        const key=localStorage.key(i);
        if(!key?.startsWith(prefix)||!validKey(key))continue;
        try {const n=clean(JSON.parse(localStorage.getItem(key)));if(n)notes[key]=n;}catch{}
      }
      const count=Object.keys(notes).length;
      if(!count){status.textContent='No reading notes were found on this address in this browser.';return;}
      const href=URL.createObjectURL(new Blob([JSON.stringify({format,version:1,notes},null,2)],{type:'application/json'}));
      const link=document.createElement('a');link.href=href;link.download='many-beginnings-reading-notes.json';document.body.append(link);link.click();link.remove();
      setTimeout(()=>URL.revokeObjectURL(href),30000);
      status.textContent='Downloaded notes for '+count+(count===1?' essay.':' essays.');
    }catch{status.textContent='This browser did not give access to saved notes.';}
  });
  document.querySelector('#import').addEventListener('change',async event=>{
    const file=event.target.files[0];event.target.value='';if(!file)return;
    if(file.size>8000000){status.textContent='This notes file is too large.';return;}
    try{
      const backup=JSON.parse(await file.text());
      if(backup?.format!==format||backup.version!==1||!isObject(backup.notes))throw new Error('Choose a notes backup downloaded from this page.');
      const pending=[];
      for(const [key,value] of Object.entries(backup.notes)){
        if(!validKey(key))continue;
        const old=clean(value);if(!old)continue;
        const raw=localStorage.getItem(key);
        const next=raw?clean(JSON.parse(raw)):{sections:Object.create(null),summary:''};
        if(!next)continue;
        for(const [id,n] of Object.entries(old.sections)){
          const current=next.sections[id];
          next.sections[id]=current?{title:current.title||n.title,cues:combine(current.cues,n.cues,8000),notes:combine(current.notes,n.notes,16000)}:n;
        }
        next.summary=combine(next.summary,old.summary,8000);
        pending.push([key,JSON.stringify(next)]);
      }
      if(!pending.length){status.textContent='There were no usable notes in this backup.';return;}
      let count=0;
      try{for(const [key,value] of pending){localStorage.setItem(key,value);count++;}}catch{
        status.textContent='This browser ran out of storage after restoring notes for '+count+' essays. Keep the backup and try again after freeing browser storage.';return;
      }
      status.textContent='Restored notes for '+count+(count===1?' essay.':' essays.')+' Open or reload an essay to see them.';
    }catch(error){status.textContent=error instanceof SyntaxError?'Choose a valid notes backup.':error.message||'This browser could not import those notes.';}
  });
})();
