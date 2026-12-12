const fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'essay-additions');
const additions=fs.readdirSync(root).filter(name=>name.endsWith('.json')).sort().map(name=>require(path.join(root,name)));
const essays=require('./essays.json').concat(additions);
if(new Set(essays.map(e=>e.slug)).size!==essays.length)throw Error('Duplicate essay slug');
module.exports=essays;
