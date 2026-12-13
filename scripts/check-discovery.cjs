'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {join}=require('node:path');
const {runInNewContext}=require('node:vm');
const essays=require('../all-essays.cjs');
const docs=join(__dirname,'../docs');
const read=(p)=>fs.readFileSync(join(docs,p),'utf8');
function targets(html,base){
 return new Set([...html.matchAll(/\bhref="([^"]+)"/g)].map(m=>{
  try{return /^\/essays\/([^/]+)\/$/.exec(new URL(m[1],'https://manyroots.in/'+base).pathname)?.[1]}catch{return null}
 }).filter(Boolean));
}
const readTree=section=>new Set(fs.readdirSync(join(docs,section),{withFileTypes:true})
 .filter(d=>d.isDirectory() && fs.existsSync(join(docs,section,d.name,'index.html')))
 .flatMap(d=>[...targets(read(section+'/'+d.name+'/index.html'),section+'/'+d.name+'/')]));
const ctx={window:{}};
runInNewContext(read('search-index.js'),ctx);
const front=read('index.html');
const starts=[...front.matchAll(/<template data-start-here-round="\d+">([\s\S]+?)<\/template>/g)].flatMap(match=>[...targets(match[1],'')]);
const lists={
 search:new Set(ctx.window.notebookIndex.map(x=>/^\/essays\/([^/]+)\/$/.exec(x.url)?.[1])),
 guides:readTree('trails'),
 map:targets(read('map/index.html'),'map/'),
 lexicon:targets(read('lexicon/index.html'),'lexicon/'),
 subjects:readTree('subjects'),
 rotation:new Set(starts)
};
for(const [name,set] of Object.entries(lists)){
 const gaps=essays.filter(x=>!set.has(x.slug)).map(x=>x.slug);
 assert.equal(gaps.length,0,name+' missing: '+gaps.join(', '));
}
console.log('Checked '+essays.length+' essays across search, guides, map, lexicon, subjects and Start Here.');
