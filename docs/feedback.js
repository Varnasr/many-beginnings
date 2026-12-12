"use strict";
(() => {
  const dialog=document.querySelector('#feedback-dialog');
  const launch=document.querySelector('[data-feedback-open]');
  if(!dialog||!launch||typeof dialog.showModal!=='function')return;
  launch.setAttribute('aria-haspopup','dialog');
  launch.setAttribute('aria-controls',dialog.id);
  launch.addEventListener('click',event=>{
    if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||event.button!==0)return;
    event.preventDefault();
    dialog.querySelector('input[name="page"]').value=location.pathname;
    dialog.showModal();
    dialog.querySelector('select').focus();
  });
  dialog.addEventListener('close',()=>launch.focus());
})();
