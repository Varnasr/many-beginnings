(function(root,factory){
  const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.notebookSearch=api;
})(globalThis,function(){
  'use strict';
  const normalize=value=>String(value||'').normalize('NFD').replace(/(\p{Script=Latin})\p{M}+/gu,'$1').normalize('NFC').toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu,' ').trim();
  const words=value=>normalize(value).split(' ').filter(Boolean);
  function oneEdit(a,b){
    if(a===b||Math.abs(a.length-b.length)>1)return false;
    if(a.length===b.length){
      const dif=[];for(let i=0;i<a.length;i++)if(a[i]!==b[i])dif.push(i);
      return dif.length===1||(dif.length===2&&dif[1]===dif[0]+1&&a[dif[0]]===b[dif[1]]&&a[dif[1]]===b[dif[0]]);
    }
    if(a.length>b.length)[a,b]=[b,a];
    let i=0,j=0,skip=0;while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++;}else{if(++skip>1)return false;j++;}}
    return true;
  }
  function prepare(index){
    const vocabulary=new Map();
    const rows=index.map((entry,order)=>{
      const title=normalize(entry.title),alias=normalize(entry.aliases),description=normalize(entry.description),text=normalize(entry.terms);
      const keyWords=new Set([...words(title),...words(alias)]);
      for(const w of keyWords){if(w.length>=4)vocabulary.set(w,(vocabulary.get(w)||0)+1);}
      const titleWords=new Set(words(title)),aliasWords=new Set(words(alias));
      const haystack=[title,alias,description,text].join(' ');return {entry,order,title,alias,description,text,haystack,allWords:new Set(haystack.split(' ')),titleWords,aliasWords};
    });
    return {rows,vocabulary};
  }
  function search(prepared,raw){
    const original=words(raw),query=original.join(' ');
    const {rows,vocabulary}=prepared;
    if(!original.length)return {hits:rows.map(x=>x.entry),corrected:null};
    function rank(tokens,prefix=false){
      const phrase=tokens.join(' ');
      return rows.filter(r=>tokens.every(w=>r.allWords.has(w)||(prefix&&[...r.allWords].some(t=>t.startsWith(w))))).map(r=>{
        let score=(r.title===phrase?110:0)+(r.title.includes(phrase)?45:0)+(r.alias.includes(phrase)?30:0)+(r.description.includes(phrase)?12:0)+(r.text.includes(phrase)?5:0);
        for(const w of tokens)score+=(r.titleWords.has(w)?18:r.title.includes(w)?9:0)+(r.aliasWords.has(w)?13:r.alias.includes(w)?5:0)+(r.description.includes(w)?4:0);
        if(/^\/essays\//.test(r.entry.url)&&tokens.some(w=>r.titleWords.has(w)||r.aliasWords.has(w)))score+=18;
        return {entry:r.entry,score,order:r.order};
      }).sort((a,b)=>b.score-a.score||a.order-b.order);
    }
    let ranked=rank(original);if(!ranked.length)ranked=rank(original,true);
    if(ranked.length)return {hits:ranked.map(r=>r.entry),corrected:null};
    // Correct only when the exact search is empty, and never guess between multiple plausible spellings.
    const corrected=original.map((w,i)=>{
      if(w.length<4||vocabulary.has(w))return w;
      const options=[...vocabulary.keys()].filter(v=>oneEdit(w,v));
      if(options.length===1)return options[0];
      const other=original.filter((_,j)=>j!==i);
      if(other.length){const plausible=options.filter(v=>rank([...other,v]).length);if(plausible.length===1)return plausible[0];}
      return w;
    });
    if(corrected.join(' ')!==query){ranked=rank(corrected);if(ranked.length)return {hits:ranked.map(r=>r.entry),corrected:corrected.join(' ')};}
    return {hits:[],corrected:null};
  }
  return {normalize,prepare,search,oneEdit};
});
