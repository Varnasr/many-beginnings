const fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto');
const root=path.join(__dirname,'essay-additions');
const additions=fs.readdirSync(root).filter(name=>name.endsWith('.json')).sort().map(name=>require(path.join(root,name)));
const essays=require('./essays.json').concat(additions);
if(new Set(essays.map(e=>e.slug)).size!==essays.length)throw Error('Duplicate essay slug');
const revisionRoot=path.join(__dirname,'essay-depth');
const revisions=fs.existsSync(revisionRoot)?fs.readdirSync(revisionRoot).filter(name=>name.endsWith('.json')).sort().flatMap(name=>require(path.join(revisionRoot,name))):[];
const revisionBySlug=new Map();
const knownSlugs=new Set(essays.map(x=>x.slug));
for(const r of revisions){
 if(!knownSlugs.has(r.slug)||revisionBySlug.has(r.slug))throw Error('Unknown or duplicate revision: '+r.slug);
 revisionBySlug.set(r.slug,r);
}
module.exports=essays.map(essay=>{
 const r=revisionBySlug.get(essay.slug);
 if(!r)return essay;
 const matches=essay.body.map((line,i)=>line.startsWith(r.after)?i:-1).filter(i=>i>=0);
 if(typeof r.after!=='string'||r.after.length<50||matches.length!==1)throw Error('Revision needs a unique paragraph anchor: '+r.slug);
 if(!Array.isArray(r.paras)||!r.paras.length||r.paras.some(p=>typeof p!=='string'||!p.trim()))throw Error('Missing revision prose: '+r.slug);
 const sources=essay.sources.map(([label,url],i)=>[r.sourceLabels?.[i+1]||label,url]).concat(r.sources||[]);
 for(const para of r.paras)for(const m of para.matchAll(/\[([0-9, –-]+)\]/g))for(const n of m[1].match(/\d+/g)||[]){
  if(+n<1||+n>sources.length)throw Error('Bad revision citation '+n+' in '+r.slug);
 }
 const at=matches[0]+1;
 const body=[...essay.body.slice(0,at),...r.paras,...essay.body.slice(at)];
 const depthRevision=createHash('sha256').update(JSON.stringify(body)).digest('hex');
 return {...essay,body,sources,depthRevision};
});
