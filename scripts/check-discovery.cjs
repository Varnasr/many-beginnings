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

// Check the same search implementation loaded in the browser, not just index presence.
const {prepare,search,oneEdit}=require('../docs/notebook-search.js');
const searchable=prepare(ctx.window.notebookIndex);
const atheistEssays=['bhagat-singh-atheism','atheism-in-india','can-we-be-good-without-god','carvaka-lokayata','early-sceptics-king','indian-rationalists','ambedkar-and-periyar-on-conversion'].map(s=>'/essays/'+s+'/');
for(const query of ['atheism','athiesm','atheist','non-belief']){
 const result=search(searchable,query);
 for(const url of atheistEssays)assert.ok(result.hits.some(x=>x.url===url),query+' misses '+url);
 if(query==='athiesm')assert.equal(result.corrected,'atheism');
}
assert.equal(search(searchable,'Why Bhagat Singh Was an Atheist').hits[0]?.url,'/essays/bhagat-singh-atheism/');
assert.equal(search(searchable,'Cārvāka').hits[0]?.url,'/essays/carvaka-lokayata/');
assert.ok(search(searchable,'Chaman Lal').hits.some(x=>x.url==='/essays/bhagat-singh-atheism/'),'Source author should be indexed');
assert.ok(oneEdit('athiesm','atheism')&&oneEdit('bhagt','bhagat')&&!oneEdit('atheism','capitalism'));
assert.equal(search(searchable,'fjnxkqz').hits.length,0);
console.log('Checked search relevance, typo correction, diacritics and source-author discovery.');
assert.ok(search(searchable,'shunyata').hits.some(x=>x.url==='/essays/what-is-emptiness/'),'Lexicon spelling should discover referenced essays');
assert.ok(search(searchable,'karnna').hits.some(x=>x.url==='/essays/karna-debt/'),'Single typographic error should preserve essay discovery');
assert.equal(require('../docs/notebook-search.js').normalize('कर्ण'),'कर्ण','Preserve non-Latin writing marks');
