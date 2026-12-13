"use strict";
(() => {
  const map=document.querySelector('.net');
  if(!map)return;
  const space='http://www.w3.org/2000/svg';
  const points=[...map.querySelectorAll('.net-nodes a')].map(a=>{
    const dot=a.querySelector('circle');
    return {a, label:a.querySelector('text'),title:a.querySelector('title').textContent,x:+dot.getAttribute('cx'),y:+dot.getAttribute('cy'),r:+dot.getAttribute('r')};
  });
  const tooltip=document.createElementNS(space,'g');
  const backdrop=document.createElementNS(space,'rect');
  const fullName=document.createElementNS(space,'text');
  tooltip.setAttribute('aria-hidden','true');
  tooltip.setAttribute('class','map-label-tooltip');
  tooltip.setAttribute('visibility','hidden');
  backdrop.setAttribute('rx','4');
  tooltip.append(backdrop,fullName);
  map.append(tooltip);
  const intersects=(a,b,m=4)=>a.x<b.x+b.width+m&&a.x+a.width+m>b.x&&a.y<b.y+b.height+m&&a.y+a.height+m>b.y;
  const vb=map.viewBox.baseVal;
  const inside=(b)=>b.x>=4&&b.y>=4&&b.x+b.width<=vb.width-4&&b.y+b.height<=vb.height-4;
  function layout(){
    if(!map.getBoundingClientRect().width)return;
    const placed=[];
    const visible=points.filter(p=>!p.a.classList.contains('subject-outside'));
    const dots=visible.map(p=>({x:p.x-p.r,y:p.y-p.r,width:p.r*2,height:p.r*2}));
    const sorted=[...visible].sort((a,b)=>b.r-a.r||a.label.textContent.length-b.label.textContent.length);
    for(const p of sorted){
      const {label,x,y,r}=p;
      p.a.setAttribute('aria-label',p.title);
      const candidates=[
        [x,y+r+18,'middle'],[x,y-r-9,'middle'],
        [x+r+11,y+4,'start'],[x-r-11,y+4,'end']
      ];
      let matched=false;
      for(const [lx,ly,anchor] of candidates){
        label.setAttribute('x',lx);
        label.setAttribute('y',ly);
        label.setAttribute('text-anchor',anchor);
        const box=label.getBBox();
        if(!inside(box)||placed.some(b=>intersects(box,b,6))||dots.some(b=>intersects(box,b,2)))continue;
        placed.push(box);
        matched=true;
        break;
      }
      label.classList.toggle('map-label-obscured',!matched);
    }
  }
  let hovering,focused;
  function show(){
    const p=focused||hovering;
    if(!p){tooltip.setAttribute('visibility','hidden');return}
    fullName.textContent=p.title;
    const nameWidth=fullName.getComputedTextLength();
    const width=nameWidth+20;
    const left=Math.max(6,Math.min(vb.width-width-6,p.x-width/2));
    const top=p.y>42?p.y-p.r-36:p.y+p.r+7;
    backdrop.setAttribute('x',left);
    backdrop.setAttribute('y',top);
    backdrop.setAttribute('width',width);
    backdrop.setAttribute('height',29);
    fullName.setAttribute('x',left+10);
    fullName.setAttribute('y',top+19);
    tooltip.setAttribute('visibility','visible');
  }
  for(const p of points){
    p.a.addEventListener('mouseenter',()=>{hovering=p;show()});
    p.a.addEventListener('mouseleave',()=>{hovering=null;show()});
    p.a.addEventListener('focus',()=>{focused=p;show()});
    p.a.addEventListener('blur',()=>{focused=null;show()});
  }
  map.addEventListener('relayout-labels',layout);
  layout();
  if(document.fonts)document.fonts.ready.then(layout);
  if('ResizeObserver' in window)new ResizeObserver(layout).observe(map);
})();
