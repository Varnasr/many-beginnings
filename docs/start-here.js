(() => {
  const list=document.querySelector('#start-here > ul[data-starter-round]');
  if(!list)return;
  const rounds=list.parentElement.querySelectorAll('template[data-start-here-round]');
  const epoch=Number(list.dataset.starterEpoch);
  const week=Number(list.dataset.starterWeek);
  if(!rounds.length || !Number.isFinite(epoch) || !(week>0))return;
  const elapsed=Math.floor((Date.now()-epoch)/week);
  let index=((elapsed%rounds.length)+rounds.length)%rounds.length;
  try {
    const key='mb-start-here-v1';
    const saved=JSON.parse(sessionStorage.getItem(key)||'null');
    if(saved?.week===elapsed && Number.isInteger(saved.round) && saved.round>=0 && saved.round<rounds.length) {
      index=saved.round;
      if(performance.getEntriesByType('navigation')[0]?.type==='reload')index=(index+1)%rounds.length;
    }
    sessionStorage.setItem(key,JSON.stringify({week:elapsed,round:index}));
  } catch {/* Private browsing can keep the weekly defaults without storage. */}
  if(index!==Number(list.dataset.starterRound)){
    list.replaceChildren(rounds[index].content.cloneNode(true));
    list.dataset.starterRound=String(index);
  }
})();
