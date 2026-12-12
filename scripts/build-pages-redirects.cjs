// GitHub Pages serves compatibility links, never a second indexable copy.
const fs=require('node:fs'),path=require('node:path');
const out='pages-redirects';
fs.mkdirSync(out,{recursive:true});
const origin='https://manyroots.in';
const versions=[...fs.readFileSync('docs/sitemap.xml','utf8').matchAll(/<loc>(https:\/\/manyroots\.in\/[^<]*)<\/loc>/g)];
for(const [,url] of versions) {
 const dir=path.join(out,new URL(url).pathname.slice(1));
 fs.mkdirSync(dir,{recursive:true});
 fs.writeFileSync(path.join(dir,'index.html'),'<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Many Beginnings Has Moved</title><link rel="canonical" href="'+url+'"><script>location.replace('+JSON.stringify(url)+'+location.search+location.hash)</script><noscript><meta http-equiv="refresh" content="0;url='+url+'"></noscript><p><a href="'+url+'">Continue to Many Beginnings</a> · <a href="'+ '../'.repeat(new URL(url).pathname.split('/').filter(Boolean).length)+'move-notes/">Export notes from this browser</a></p></html>');
}
fs.cpSync('docs/move-notes',path.join(out,'move-notes'),{recursive:true});
fs.writeFileSync(path.join(out,'404.html'),'<!doctype html><html lang="en"><meta charset="utf-8"><meta name="robots" content="noindex"><title>Many Beginnings Has Moved</title><script>const base="/many-beginnings/";if(location.pathname.startsWith(base))location.replace('+JSON.stringify(origin) +'+"/"+location.pathname.slice(base.length)+location.search+location.hash)</script><p><a href="'+origin+'/">Many Beginnings</a></p></html>');
