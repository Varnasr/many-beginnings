const fs=require('node:fs'), path=require('node:path');
const audioRevisions=require('./scripts/assemble-audio.cjs');
const hostedAudio=require('./narration-assets/hosted.json');
for(const [file,asset] of Object.entries(hostedAudio)){
 if(!/^[a-z0-9-]+-(female|male)\.mp3$/.test(file)||!asset||!Number.isSafeInteger(asset.bytes)||asset.bytes<10000||asset.bytes>4500000||
 !/^[a-f0-9]{64}$/.test(asset.sha256)||asset.key!==file.slice(0,-4)+'-'+asset.sha256.slice(0,16)+'.mp3'){
   throw Error('Invalid hosted narration manifest entry: '+file);
 }
}
const E=require('./all-essays.cjs'), N=require('./listening-notes.json');
const {summaryFor,messageFor,whatsappFor}=require('./essay-sharing.cjs');
for(const essay of E)summaryFor(essay);
fs.writeFileSync('netlify/essay-rating-slugs.json',JSON.stringify(E.map(x=>x.slug))+'\n');
const learning=require('./essay-learning.json');
const A=Object.fromEntries(E.map(x=>[x.slug,x]));
const lexicon=require('./discovery-links.cjs').extendLexicon(require('./lexicon.json'),A).sort((a,b)=>a[1].localeCompare(b[1],'en',{sensitivity:'base'}));
const artwork=require('./artwork.json');
const feedback=require('./feedback.cjs');
const trailArtwork=require('./trail-artwork.json');
const marginNotes=require('./essay-marginalia.json');
const analytics=require('./web-analytics.json');
if(analytics.cloudflareBeaconToken&&!/^[a-zA-Z0-9_-]{20,80}$/.test(analytics.cloudflareBeaconToken))throw Error('Invalid public Cloudflare beacon token.');
if(!/^[a-z0-9.-]+$/.test(analytics.hostname))throw Error('Invalid analytics hostname.');
const analyticsMark='/* Generated Cloudflare analytics config */';
const siteUI=fs.readFileSync('docs/ui.js','utf8').split(analyticsMark)[0].trimEnd()+'\n';
const analyticsJS=analytics.cloudflareBeaconToken?analyticsMark+'\n(()=>{if(location.hostname!=='+JSON.stringify(analytics.hostname)+')return;const s=document.createElement("script");s.type="module";s.src="https://static.cloudflareinsights.com/beacon.min.js";s.setAttribute("data-cf-beacon",'+JSON.stringify(JSON.stringify({token:analytics.cloudflareBeaconToken}))+');document.head.append(s);})();\n':'';
fs.writeFileSync('docs/ui.js',siteUI+analyticsJS);
const plateImg=(art,priority=false)=>'<img src="/'+e(art[0])+(art[0].startsWith('art/')?'?v=folio-3':'')+'" alt="'+e(art[1])+'" width="'+art[2]+'" height="'+art[3]+'" decoding="async"'+(priority?' fetchpriority="high"':' loading="lazy"')+'>';
const essayArt=slug=>'<figure class="essay-lead-art">'+plateImg(artwork.essays[slug],true)+'<figcaption>'+(slug==='ashoka-after-kalinga'?'<a href="https://commons.wikimedia.org/wiki/File:First_Separate_Rock_Edict_in_Dhauli.jpg">First Separate Rock Edict at Dhauli, detail from E. Hultzsch’s 1925 facsimile</a>':'Editorial illustration')+'</figcaption></figure>';
const traditions=require('./traditions.json').filter(t=>t.essays.some(k=>A[k]));
const traditionUrl=id=>'/traditions/'+id+'/';

const themes=['Reading the past','Gender, caste & power','History & myth','Buddhism & practice','Ways of knowing','Origins','Religion and public life','Death and liberation','Science and Scripture'];
const desc=['Archaeology, ancient DNA and ways of reading historical sources.','Marriage, kinship, work and the authority to make rules.','Epics and the people who tell them.','Chanting and reading the Lotus Sutra.','Perception, inference and testimony.','Creation in the Ṛgveda and the Dao De Jing.','Readings on religious kinship, communalism and political identity.','Rebirth, liberation and what different traditions mean by a self.'];
const e=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const link=(slug)=>'/essays/'+slug+'/';
const mark='<img class="notebook-mark" src="/palm-mark-light.svg" width="32" height="32" alt="">';
const shell=(title,description,body,active='')=>'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="'+e(description)+'"><title>'+e(title)+'</title><script>(function(){try{var h=document.documentElement,L=localStorage,t=L.getItem("mb-theme");if(t==="light"||t==="dark")h.dataset.theme=t;var z=L.getItem("mb-size");if(z)h.style.setProperty("--zoom",z/100);if(L.getItem("mb-underline"))h.classList.add("ul");if(L.getItem("mb-motion"))h.classList.add("still");if(L.getItem("mb-dys"))h.classList.add("dys")}catch(e){}})()</script><link rel="icon" href="/palm-mark-16.png" sizes="16x16" type="image/png"><link rel="icon" href="/palm-mark-32.png" sizes="32x32" type="image/png"><link rel="icon" href="/palm-mark.svg" type="image/svg+xml" sizes="any"><link rel="apple-touch-icon" href="/palm-mark-180.png" sizes="180x180"><link rel="stylesheet" href="/style.css?v=reader-tools-21'+(active==='home'?'-home-sections':'')+'"><script defer src="/notebook-search.js?v=1"></script><script defer src="/ui.js?v=search-2"></script><link rel="stylesheet" href="/navigation.css?v=11"><link rel="stylesheet" href="/feedback.css?v=2"><script defer src="/feedback.js?v=1"></script>'+(active==='home'?'<link rel="stylesheet" href="/home-gallery.css?v=18"><script defer src="/home-gallery.js?v=3"></script>':'')+(['map','timeline','comparative'].includes(active)?'<link rel="stylesheet" href="/atlas-map.css?v=6">'+(active==='map'?'<script defer src="/atlas-map.js?v=3"></script>':''):'')+'' +(body.includes('data-essay-reader=')?'<link rel="stylesheet" href="/essay-engagement.css?v=2">':'')+'</head><body class="page-'+active+'"><a class="skip" href="#main">Skip to content</a><header class="header"><div class="container head"><a class="brand" href="/" aria-label="Many Beginnings home">'+mark+'<span>Many Beginnings</span></a><nav aria-label="Primary"><a '+(active==='essays'?'aria-current="page" ':'')+'href="/essays/">Essays</a><a '+(['map','timeline','comparative'].includes(active)?'aria-current="'+(active==='map'?'page':'location')+'" ':'')+'href="/map/">Atlas</a><a '+(active==='trails'?'aria-current="page" ':'')+'href="/trails/" aria-label="Reading Guides">Guides</a><a '+(active==='reading'?'aria-current="page" ':'')+'href="/reading/" aria-label="Reading Room"><span class="nav-wide">Reading Room</span><span class="nav-compact" aria-hidden="true">Reading</span></a><a '+(active==='lexicon'?'aria-current="page" ':'')+'href="/lexicon/">Lexicon</a></nav><div class="tools"><button class="searchOpen" type="button" aria-haspopup="dialog"><svg class="s-ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg><span>Search</span> <kbd>⌘ K</kbd></button><details class="a11y"><summary aria-label="Accessibility"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="7" r="1.3" class="dot"/><path d="M7.5 10h9M12 10v4.5M9.5 18l2.5-3.5 2.5 3.5"/></svg><span>Accessibility</span></summary><div class="a11y-panel"><p class="a11y-head">Accessibility</p><div class="a11y-row" role="group" aria-label="Text size"><span>Text Size</span><span class="seg"><button type="button" data-size="-1" aria-label="Smaller text">A&minus;</button><button type="button" data-size="0" aria-label="Normal text size">A</button><button type="button" data-size="1" aria-label="Larger text">A+</button></span></div><button type="button" class="a11y-row a11y-toggle" data-dys aria-pressed="false"><span>Dyslexia-Friendly Font</span><i aria-hidden="true"></i></button><button type="button" class="a11y-row a11y-toggle" data-underline aria-pressed="false"><span>Underline Links</span><i aria-hidden="true"></i></button><button type="button" class="a11y-row a11y-toggle" data-motion aria-pressed="false"><span>Reduce Motion</span><i aria-hidden="true"></i></button><p class="a11y-more">Choices stay on this device only.</p></div></details><div class="theme-switch" role="group" aria-label="Colour theme"><button type="button" data-theme-set="light" aria-label="Light theme"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg></button><button type="button" data-theme-set="" aria-label="Follow the device setting"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="1"/><path d="M8 20h8M12 16v4"/></svg></button><button type="button" data-theme-set="dark" aria-label="Dark theme"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/></svg></button></div></div></div></header><main id="main">'+body+'</main><footer class="footer footer-compact"><div class="container footer-inner"><div class="foot-first"><a class="foot-support" href="/support/">Support</a><p class="foot-credit">Many Beginnings by <a href="https://www.impactmojo.in/">ImpactMojo</a></p></div><div class="foot-inline foot-related"><span>Also from ImpactMojo:</span><a href="https://offtheroll.in/">Off the Roll</a><a href="https://delimit.in/">House of the People</a></div><nav class="foot-inline foot-policy" aria-label="Site policies"><a href="/faq/">Questions and answers</a><a href="/terms/">Terms of use</a><a href="/privacy/">Privacy</a><a href="/accessibility/">Accessibility</a><a href="/editorial/#rights">Rights and reuse</a><a href="/editorial/">Editorial standards</a><a href="/corrections/">Corrections</a></nav></div></footer><dialog id="searchDialog"><form method="dialog"><button aria-label="Close search">Close</button></form><label for="q">Search essays and sources</label><input id="q" type="search" placeholder="Try Karna, Dholavira or Hume"><div id="results" aria-live="polite"></div></dialog>'+(active==='feedback'?'':feedback.launcher)+'</body></html>';
const entry=(x)=>'<li id="'+e(x.slug)+'"><a href="'+link(x.slug)+'"><span>'+e(x.title)+'</span><small>'+e(x.deck)+'</small></a></li>';
const listing=()=>themes.map((t,i)=>'<section class="shelf band'+i+'" id="theme-'+i+'"><header><h2>'+e(t)+'</h2><p>'+desc[i]+'</p></header><ul>'+E.filter(x=>x.tag===t).map(entry).join('')+'</ul></section>').join('');
/* Reader-facing Title Case. URLs, IDs, citations and body prose are unchanged. */
const smallTitleWords=new Set('a an and as at but by for from in nor of on or per the to via with yet'.split(' '));
function titleText(text){
 const words=[...text.matchAll(/&(?:#[\da-fx]+|[a-z]+);|\p{L}[\p{L}\p{M}\p{N}]*(?:[’']\p{L}[\p{L}\p{M}]*)*/giu)].filter(m=>!m[0].startsWith('&'));
 if(!words.length)return text;
 let result='',at=0;
 words.forEach((m,i)=>{
  const token=m[0], end=m.index+token.length, gap=text.slice(at,m.index), lower=token.toLowerCase();
  const isSmall=i>0&&i<words.length-1&&!/[:/?!]\s*$/.test(gap)&&smallTitleWords.has(lower);
  result+=gap+(isSmall?lower:token.charAt(0).toUpperCase()+token.slice(1));at=end;
 });
 return result+text.slice(at);
}
const titleMarkup=s=>s.split(/(<[^>]+>)/).map((x,i)=>i%2?x:titleText(x)).join('');
function titleLabels(html){
 const headings=html.replace(/(<h[1-6]\b[^>]*>)([\s\S]*?)(<\/h[1-6]>)/gi,(_,a,b,c)=>a+titleMarkup(b)+c);
 const menus=headings.replace(/(<nav\b[^>]*>)([\s\S]*?)(<\/nav>)/gi,(_,a,b,c)=>a+b.replace(/(<a\b[^>]*>)([\s\S]*?)(<\/a>)/gi,(_,start,label,end)=>start+label.split(/(<small\b[^>]*>[\s\S]*?<\/small>)/gi).map((part,i)=>i%2?part:titleMarkup(part)).join('')+end)+c)
  .replace(/(?<!<details name="essay-check">)(<summary\b[^>]*>)([\s\S]*?)(<\/summary>)/gi,(_,a,b,c)=>a+titleMarkup(b)+c);
 return menus.replace(/(<(?:p|a)\b[^>]*class="[^"]*\b(?:eyebrow|notebook-eyebrow|a11y-head|back)\b[^"]*"[^>]*>)([\s\S]*?)(<\/(?:p|a)>)/gi,(_,a,b,c)=>a+titleMarkup(b)+c);
}

const siteOrigin='https://manyroots.in';
function whatsappShare(dir) {
 if(dir==='feedback'||dir.startsWith('feedback/'))return '';
 const essay=dir.startsWith('essays/')&&A[dir.slice(7)];
 const url=siteOrigin+'/'+(dir?dir+'/':'');
 const message=dir
   ? 'Have a look at this corner of Many Beginnings. It’s a notebook for anyone curious about where our stories and ideas came from.'
   : 'What did Rama eat in the forest? Why did a Chinese monk stop in Sumatra on his way to India? Those are the kinds of questions in Many Beginnings. Thought you’d like it.';
 const icon='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-4 14.9l-.4-.2-2.7.7.7-2.6-.3-.4A8 8 0 0 1 12 4zm-3 3.2c-.4-1-.9-1-1.2-1h-.5c-.5 0-1.4.7-1.4 2s1.4 3.6 3.2 5.3c1.9 1.6 3.9 2.5 5.1 2.3 1.1-.2 2.2-.9 2.5-1.7.2-.6.2-1.1.1-1.2s-.3-.3-.6-.4l-1.8-.9c-.4-.2-.6-.2-.9.2l-.8.9c-.2.2-.4.3-.8.1a7.1 7.1 0 0 1-3.4-2.9c-.2-.3 0-.5.2-.7l.5-.6c.2-.2.3-.4.1-.8L9 7.2z"/></svg>';
 return '<a class="feedback-tab whatsapp-tab" href="'+(essay?whatsappFor({essay,url}):'https://wa.me/?text='+encodeURIComponent(message+'\n\n'+url))+'" aria-label="Share on WhatsApp" target="_blank" rel="noopener noreferrer">'+icon+'<span>Share on WhatsApp</span></a>';
}
const siteRoutes=[];
const absolutePage=dir=>siteOrigin+'/'+(dir?dir+'/':'');
const headingSlug=s=>s.toLowerCase().normalize('NFKD').replace(/\p{M}/gu,'').replace(/[’']/g,'').replace(/[^\p{L}\p{N}]+/gu,'-').replace(/^-|-$/g,'')||'section';
function essayHeadingIds(x){
 const seen=new Set(['self-check','the-gift','sources','diagram-title','everyday-title','on-this-page','main']);
 return x.body.filter(t=>t.startsWith('## ')).map(t=>{
  const label=t.slice(3), stem=headingSlug(label); let id=stem,n=2;
  while(seen.has(id))id=stem+'-'+n++;
  seen.add(id);return {id,label};
 });
}
function essayContents(x){
 const links=essayHeadingIds(x).concat(x.slug==='texts-in-context'?[{id:'guide-to-hindu-texts',label:'A Reader’s Guide to the Texts'}]:[],[{id:'self-check',label:'Self-Check'},{id:'sources',label:'Notes and Sources'}]);
 return '<nav class="essay-sections" id="on-this-page" aria-label="On this page"><details><summary>On This Page</summary><ol>'+links.map(h=>'<li><a href="#'+e(h.id)+'">'+e(h.label)+'</a></li>').join('')+'</ol></details></nav>';
}
function pageSEO(dir,html){
 const x=dir.startsWith('essays/')?A[dir.split('/')[1]]:null;
 const url=absolutePage(dir), title=html.match(/<title>([^<]+)<\/title>/)[1], description=html.match(/<meta name="description" content="([^"]*)">/)[1];
 const subject=dir.startsWith('subjects/')?artwork.subjects[dir.split('/')[1]]:null;
 const tradition=dir.startsWith('traditions/')?traditions.find(t=>t.id===dir.split('/')[1]):null;
 const trail=dir.startsWith('trails/')?trailArtwork[dir.split('/')[1]]:null;
 const art=x?artwork.essays[x.slug]:subject||trail||artwork.essays[tradition?.essays.find(k=>A[k])]||['leaf-manuscript.webp','Bound palm-leaf manuscripts resting on cloth.'];
 const ogFile=x?'social/essay-'+x.slug+'.jpg':subject?'social/subject-'+dir.split('/')[1]+'.jpg':tradition?'social/tradition-'+tradition.id+'.jpg':trail?'social/trail-'+dir.split('/')[1]+'.jpg':'social/many-beginnings.jpg';
 const image=siteOrigin+'/'+ogFile;
 const structured=x?{'@context':'https://schema.org','@type':'Article',headline:x.title,description:x.deck,inLanguage:'en',mainEntityOfPage:url,url,image:[image,siteOrigin+'/'+art[0]],publisher:{'@type':'Organization',name:'ImpactMojo',url:'https://www.impactmojo.in/'},articleSection:x.tag,wordCount:wc(x)}:!dir?{'@context':'https://schema.org','@type':'WebSite',name:'Many Beginnings',url,inLanguage:'en',publisher:{'@type':'Organization',name:'ImpactMojo',url:'https://www.impactmojo.in/'}}:null;
 const social=(p,v)=>'<meta property="'+p+'" content="'+v+'">';
 const metadata='<link rel="canonical" href="'+url+'">'+social('og:site_name','Many Beginnings')+social('og:type',x?'article':'website')+social('og:title',title)+social('og:description',description)+social('og:url',url)+social('og:locale','en_IN')+social('og:image',image)+social('og:image:type','image/jpeg')+social('og:image:width','1200')+social('og:image:height','630')+social('og:image:alt',e(art[1]))+'<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="'+title+'"><meta name="twitter:description" content="'+description+'"><meta name="twitter:image" content="'+image+'"><meta name="twitter:image:alt" content="'+e(art[1])+'">'+(structured?'<script type="application/ld+json">'+JSON.stringify(structured).replace(/</g,'\\u003c')+'</script>':'');
 if(dir!=='feedback/thanks')siteRoutes.push(url);
 return html.replace('</head>',metadata+(dir==='feedback/thanks'?'<meta name="robots" content="noindex">':'')+'</head>');
}
function save(dir,html){
 html=pageSEO(dir,html).replace('</body>',whatsappShare(dir)+'</body>');
 if(dir.startsWith('essays/')) html=html.replace('</head>','<link rel="stylesheet" href="/essay-reader.css?v=4"></head>');
 if (['', 'map', 'timeline', 'timeline/comparative'].includes(dir) || dir.startsWith('essays/')) {
   html=html.replace('</head>','<link rel="stylesheet" href="/notebook-paper.css?v=2"></head>');
 }
 html=html.replace('style.css?v=reader-tools-21','style.css?v=notebook-margins-30-tabs');
 const p=path.join('docs',dir), base=dir ? '../'.repeat(dir.split('/').length) : './';
 fs.mkdirSync(p,{recursive:true});
 fs.writeFileSync(path.join(p,'index.html'),titleLabels(guided.affected(dir)?html.replace('style.css?v=reader-tools-21','style.css?v=reading-trails-19'):html).replace(/((?:href|src|value)=")\/(?=[^/"]|")/g,'$1'+base));
}

const groups=[
 ['customs','Objects and customs','A bangle, a land grant and the authority behind a household rule.',['bangle','caste-and-cosmic-body','authority']],
 ['past','Evidence of the past','A city, a burial and the problem of reading an old text as historical evidence.',['harappan-city','ancestry','madurai-haplogroups','indus-signs','harappans-and-indo-aryans','vedic-evidence','historian-frame','texts-in-context','beyond-the-sanskrit-epics','ashoka-after-kalinga']],
 ['epics','Epics and origins','A promise in the Mahābhārata, different tellings of the Rāma story and accounts of how a world begins.',['karna-debt','draupadi-dice-hall','many-ramayanas','sita-two-ordeals','itihasa','origins']],
 ['thought','Practice and knowledge','From chanting the Lotus Sutra to asking what can count as evidence.',['nichiren','pramana','self']],
 ['religion','Religion and public life','Shared figures, religious rules and disputes over who belongs.',['mary-in-two-scriptures','sanatan-dharma','the-name-hinduism','justice-after-death','what-you-leave-in-the-field']],
 ['liberation','Death and liberation','Rebirth, nirvāṇa, mokṣa and the aims of a life.',['death-and-rebirth','nirvana-and-emptiness','brahman-and-vedanta','four-aims']],
 ['ritual','Ritual, food and drink','Meals, offerings, incense and the rules around them.',['food-boundaries']],
 ['science','Science and scripture','The moving Earth, the first light and the stories people tell about fossils.',[]]
];
for(const x of E){if(!x.homeSubject)continue;const group=groups.find(g=>g[0]===x.homeSubject);if(!group)throw Error('Unknown home subject: '+x.slug);if(!group[3].includes(x.slug))group[3].push(x.slug);}
const intro='<p><em>Many Beginnings</em> is our notebook on philosophy, religion and history from around the world. Much of it is about India’s own traditions of thought. The rest is our study of Western, Chinese, Japanese, African and other philosophies, which we read as Indians and from India.</p><p>We studied philosophy first. It taught us how to think, and to ask how we know what we think we know. We love the idea of India, and to us India is syncretism. It is people borrowing from and arguing with one another. Communal hatred and xenophobia are neither Indian nor logical. They rest on untruths about our past and about who belongs here. We started this notebook because one way back to the India we know is to engage honestly with scripture, history and philosophy, including what they say about caste and religion.</p>';
const introReader='<p>You don’t need to have read the epics or studied philosophy. An essay might begin with a question Draupadi asks in the dice hall, or with an order Ashoka had carved into rock. You can go back to the text or the inscription and see what you make of it.</p>';
const introMethod='<p class="notebook-method">A story can tell us what a poet thought a king owed his people. To find out when a city was built, we look for a different kind of evidence. Stories also change with the teller. Put two tellings of Sita’s ordeal side by side and you can see how much turns on who gets to speak. <a href="/about/#how-we-read">How we read mythology, history and belief</a>. Read <a href="/essays/what-stories-can-tell-us-about-the-past/">What Can a Story Tell Us About the Past?</a></p>';
const starters=require('./start-here.cjs');
const rotation=[...starters.rounds];
const inRotation=new Set(rotation.flat().map(([slug])=>slug));
const unseen=groups.map(g=>g[3].filter(slug=>!inRotation.has(slug)).map(slug=>{
 const x=A[slug];return [slug,x.deck];
}));
const queued=new Set();const editorialQueue=[];
while(unseen.some(q=>q.length)){
 for(const q of unseen)while(q.length){
  const row=q.shift();if(queued.has(row[0]))continue;
  queued.add(row[0]);editorialQueue.push(row);break;
 }
}
for(const x of E)if(!queued.has(x.slug)&&!inRotation.has(x.slug))editorialQueue.push([x.slug,x.deck]);
for(let i=0;i<editorialQueue.length;i+=3){
 const read=editorialQueue.slice(i,i+3);
 while(read.length<3)read.push(rotation[0].find(([s])=>!read.some(([r])=>r===s)));
 rotation.push(read);
}
const weeks=Math.floor((Date.now()-starters.epoch)/starters.week);
const starterRound=((weeks%rotation.length)+rotation.length)%rotation.length;
function starterLinks(round){
 return round.map(([slug,hook])=>{
  const item=A[slug],plate=artwork.essays[slug];
  if(!item||!plate||!hook)throw Error('Invalid Start Here feature: '+slug);
  return '<li><a href="'+link(slug)+'" aria-labelledby="start-'+slug+'"><img src="/'+e(plate[0])+'" alt="" width="'+plate[2]+'" height="'+plate[3]+'" decoding="async" loading="lazy"><span><strong id="start-'+slug+'">'+e(item.title)+'</strong><small>'+e(hook)+'</small></span><span class="home-start-arrow" aria-hidden="true">→</span></a></li>';
 }).join('');
}
const startHere='<section class="home-start" id="start-here" aria-labelledby="start-here-title"><h2 id="start-here-title">Start Here</h2><p class="home-question-route"><a href="/map/#start-with-a-question">Start With a Question</a></p><ul data-starter-round="'+starterRound+'" data-starter-epoch="'+starters.epoch+'" data-starter-week="'+starters.week+'">'+starterLinks(rotation[starterRound])+'</ul>'+rotation.map((round,i)=>'<template data-start-here-round="'+i+'">'+starterLinks(round)+'</template>').join('')+'</section><script defer src="/start-here.js?v=2"></script>';
const fgroup=s=>{for(const g of groups)if(g[3].includes(s))return g[1];return ''};
const objectGallery=require('./home-gallery.cjs')({e,A,artwork,link,fgroup,titleText});
const fdata=groups.flatMap(g=>g[3]).map(s=>({u:link(s),t:A[s].title,d:A[s].deck||'',g:titleText(fgroup(s))}));
const fday=Math.floor((Date.now()+19800000)/864e5)%fdata.length, f0=fdata[fday];
const featured='<section class="featured container" aria-labelledby="featured-label" data-featured><div class="featured-head"><h2 id="featured-label">Essay of the day</h2><div class="featured-ctl"><button type="button" data-f="-1" aria-label="Previous essay">\u2190</button><button type="button" data-f="1" aria-label="Next essay">\u2192</button></div></div><a class="featured-card" href="'+f0.u+'"><span class="featured-tag">'+e(f0.g)+'</span><strong>'+e(f0.t)+'</strong><span class="featured-deck">'+e(f0.d)+'</span><span class="featured-go">Read the essay \u2192</span></a><script>window.featuredEssays='+JSON.stringify(fdata).replace(/</g,'\\u003c')+';window.featuredStart='+fday+';</script></section>';
const inlinePlate=artwork.subjects;
const subjectLink=id=>'/subjects/'+id+'/';
const andList=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];
const countWord=n=>n===1?'one essay':n+' essays';
const notebookContents='<section id="whats-in-the-notebook"><h2>What Is in the Notebook</h2><p>The notebook holds '+E.length+' essays. Each one starts from a text, an object, a place or a person, and each is cited to the sources it rests on.</p><p>The essays fall under '+groups.length+' subjects: '+andList(groups.map(g=>'<a href="'+subjectLink(g[0])+'">'+e(g[1])+'</a> ('+g[3].filter(k=>A[k]).length+')'))+'.</p><p>They also follow '+traditions.length+' traditions of thought and belief, read where they meet India or where their questions meet India’s: '+andList(traditions.map(t=>'<a href="/traditions/'+t.id+'/">'+e(t.name)+'</a> ('+countWord(t.essays.filter(k=>A[k]).length)+')'))+'. Many essays take up a question that crosses traditions, such as caste, evidence or death, and are listed by subject only.</p><p>We add new essays as they are written, and these numbers update with them.</p></section>';
const notebookCounts='<p class="notebook-counts" id="notebook-counts">The notebook holds '+E.length+' essays, each starting from a text, an object, a place or a person and cited to the sources it rests on. They fall under '+groups.length+' subjects: '+andList(groups.map(g=>'<a href="'+subjectLink(g[0])+'">'+e(g[1])+'</a> ('+g[3].filter(k=>A[k]).length+')'))+'. They also follow <a href="/traditions/">'+traditions.length+' traditions of thought and belief</a>. <a href="/about/#whats-in-the-notebook">See every tradition and its essays</a>.</p>';
const aboutNotebook='<section class="gallery-about container" id="about-the-notebook" aria-labelledby="gallery-about-title"><h2 id="gallery-about-title">About the Notebook</h2><figure class="gallery-about-image"><img src="/leaf-manuscript.webp" alt="A stack of long palm leaves bound with cotton cord." width="1440" height="960" decoding="async" loading="lazy"></figure><div class="gallery-about-copy">'+intro+introReader+introMethod+notebookCounts+'</div></section>';
const index='<section class="notebook-index container" id="notebook"><header><h2>In the Notebook</h2><nav class="paper-tabs" aria-label="Notebook subjects">'+groups.map(([id,title])=>'<a href="'+subjectLink(id)+'">'+e(title.replace(/\band\b/gi,'&'))+'</a>').join('')+'</nav></header>'+groups.map(([id,title,note,items])=>{
 const plate=inlinePlate[id], url=subjectLink(id);
 return '<section class="notebook-section'+(plate?' has-plate':'')+'" id="'+id+'" aria-labelledby="'+id+'-title"><header><h3 id="'+id+'-title"><a class="subject-title-link" href="'+url+'">'+e(title)+'</a></h3><p>'+e(note)+'</p><a class="subject-more" href="'+url+'" aria-label="See all '+items.length+' essays in '+e(titleText(title))+'">See all '+items.length+' essays</a>'+(plate?'<figure class="notebook-plate" style="--plate-ratio:'+plate[2]+' / '+plate[3]+'">'+plateImg(plate)+'</figure>':'')+'</header><ul>'+items.slice(0,4).map((s,i)=>'<li'+(i>=2?' class="home-extra"':'')+'><a href="'+link(s)+'"><strong>'+e(A[s].title)+'</strong><small>'+e(A[s].deck)+'</small></a></li>').join('')+'</ul></section>';
}).join('')+'</section>';

const traditionStrip='<section class="container traditions-strip" aria-labelledby="traditions-strip-title"><div><h2 id="traditions-strip-title">Read by Tradition</h2><p>Start with one tradition, then follow its links to other essays.</p></div><a href="/traditions/">Browse traditions</a></section>';
const guided=require('./guided-trails.cjs').render({e,link,A,save,shell,titleText});
guided.savePages();
const forthcoming=require('./forthcoming.cjs').filter(([slug])=>!A[slug]);
const comingSoon=forthcoming.length?'<section class="container forthcoming" id="coming-soon" aria-labelledby="forthcoming-title"><details><summary><h2 id="forthcoming-title">Coming Soon</h2><span>'+forthcoming.length+(forthcoming.length===1?' essay in the works':' essays in the works')+'</span></summary><ul>'+forthcoming.map(([,title,deck])=>'<li><strong>'+e(title)+'</strong><p>'+e(deck)+'</p></li>').join('')+'</ul></details></section>':'';

save('',shell('Many Beginnings | History, Religion and Philosophy','A notebook by ImpactMojo on philosophy, religion and history from around the world, read from India, with essays and a reading map.',objectGallery+startHere+traditionStrip+guided.home+featured+comingSoon+index+aboutNotebook,'home'));
const trail=(name,note,slugs)=>'<section class="trail"><h2>'+e(name)+'</h2><p>'+e(note)+'</p><ol>'+slugs.map(k=>'<li><a href="'+link(k)+'">'+e(A[k].title)+'</a></li>').join('')+'</ol></section>';
const trails=[
['Archaeology and ancient texts','Read Dholavira’s ruins alongside a burial, a hymn and an argument about evidence.',['harappan-city','ancestry','vedic-evidence','pramana']],
['Rules in the household','Bangles, food and marriage are all places to look for the exercise of power.',['bangle','food-boundaries','karna-debt','authority']],
['Epics and their tellers','Start with the Deccan and follow what changes when an old story is told from somewhere else.',['historian-frame','itihasa','many-ramayanas','karna-debt']],
['Buddhist practice and philosophy','Read a Buddhist account of chanting, then compare ideas about perception and the self.',['nichiren','self','pramana','origins']],
 ['Religion and public life','Read Mary in two scriptures, then ask how an old name for religious duty takes on a political life.',['mary-in-two-scriptures','what-you-leave-in-the-field','sanatan-dharma','authority','itihasa']],
 ['Death, rebirth and judgement','Begin with rebirth in Indian traditions and compare accounts of justice after death in Zoroastrian, Jewish, Christian and Muslim texts.',['death-and-rebirth','justice-after-death','mary-in-two-scriptures']],
 ['Liberation, reality and the good life','Set an early Buddhist discourse beside Nāgārjuna, then read Vedānta and the four aims of a life.',['nirvana-and-emptiness','brahman-and-vedanta','four-aims','self']],
 ['The Gītā, Vedas and Purāṇas','Start with the speaker and the passage. Follow the different ways these texts talk about conduct, creation and caste.',['texts-in-context','vedic-evidence','caste-and-cosmic-body','sanatan-dharma']],
 ['Reading the epics closely','Draupadi’s question in the dice hall, Sita’s two ordeals, and what a critical edition can tell us about a story.',['draupadi-dice-hall','sita-two-ordeals','many-ramayanas','karna-debt']],
 ['Harappans, migration and language','Read the Indus signs alongside archaeology, the Rakhigarhi genome and Indo-Aryan linguistic history.',['indus-signs','harappans-and-indo-aryans','ancestry','madurai-haplogroups','harappan-city']],
 ['Outside the epics','From a Buddhist nun and a Tamil poem to Ashoka’s edicts and the history of a religious name.',['beyond-the-sanskrit-epics','ashoka-after-kalinga','the-name-hinduism','sanatan-dharma']],
 ['Pots, tools and animals','What household objects and the traces animals leave can tell us about work.',['cooking-pots','cow-and-working-ox','people-who-worked-iron','what-horses-were-for']],
 ['Worship, caste and kingship','Follow what went into a ritual, a land grant and a king’s claim to rule.',['worship-before-temples','brahmins-birth-and-work','what-a-king-owed']],
 ['Reading an excavation','Compare a name scratched on a pot at Keeladi, the signs at Dholavira and names invented in a genetics paper.',['keeladi-on-the-vaigai','indus-signs','ani-and-asi','ancestry']]
];
trails.push(...[["Fields, Roads and Water", "Follow the work of growing food, moving salt and keeping wells, drains and roads usable. The sources give us stores and coins, but also people whose work rarely earned a record of its own.", ["herders-and-farmers", "who-did-the-work", "who-got-the-water", "who-cleaned-the-streets", "the-salt-road", "a-night-on-the-road"]], ["Reading Confucius, Laozi and Zhuangzi", "One conversation starts with a stolen sheep. Another begins in a kitchen. Read what these scenes ask of families, rulers and people learning a skill.", ["confucius-family-and-public-life", "daoism-and-wu-wei"]], ["Where Stories of Rama Went", "A story changes when it is copied, staged, taken to another country or told in a language new to it. Begin with the different tellings, then follow a manuscript and a performance.", ["many-ramayanas", "ramayana-around-the-world", "ramayana-in-southeast-asia"]], ["Religious Life Across Borders", "A traveller brings back monastic texts, a printer records a gift and a community reopens a place of worship. Begin with the work that lets practices travel or survive.", ["chinese-travellers-in-india", "buddhism-around-the-world", "shrines-and-temples-in-japan", "religions-of-russia"]]]);
trails.push(['Smoke and Company','Compare a ritual fire, courtly tobacco and the forms of work and fellowship that went with smoking.',['what-the-smoke-left-behind','what-did-they-mean-by-bhang','traditions-of-smoking','who-did-the-work']]);
const subjectInfo=require('./subject-pages.json');
const subjectEntries=groups.map(([id,title,note,items],idx)=>'<li class="subject-choice topic-'+idx+'"><a href="'+subjectLink(id)+'"><figure class="subject-index-plate">'+plateImg(inlinePlate[id])+'</figure><h2>'+e(title)+'</h2><p>'+e(note)+'</p><span>'+items.length+' essays</span></a></li>').join('');
save('subjects',shell('Subjects | Many Beginnings','Subjects and ways into the essays on history, religion and philosophy.','<section class="container subject-index"><h1>Subjects</h1><p class="subject-deck">Choose a subject and see how the essays in it connect.</p><ul>'+subjectEntries+'</ul></section>','subjects'));
const essayLink=k=>'<a href="'+link(k)+'">'+e(A[k].title)+'</a>';
for(const [idx,[id,title,note,items]] of groups.entries()){
 const info=subjectInfo[id], plate=inlinePlate[id];
 if(!info||!items.includes(info.start)||!info.pair||!items.includes(info.pair.from)||!items.includes(info.pair.to)||!Array.isArray(info.intro))throw Error('Missing or invalid subject landing page: '+id);
 const reading=items.map(k=>'<li><a href="'+link(k)+'"><h3>'+e(A[k].title)+'</h3><p>'+e(A[k].deck)+'</p></a></li>').join('');
 const optional=info.cross&&A[info.cross.slug]?'<section><h2>Read Across Subjects</h2><p>'+essayLink(info.cross.slug)+'</p><p>'+e(info.cross.reason)+'</p></section>':'';
 const others=groups.filter(g=>g[0]!==id).map(([k,t])=>'<li><a href="'+subjectLink(k)+'">'+e(t)+'</a></li>').join('');
 const figure=plate?'<figure class="subject-plate">'+plateImg(plate)+'</figure>':'';
 const page='<section class="subject-hero topic-'+idx+'"><div class="container"><nav class="subject-breadcrumb" aria-label="Breadcrumb"><a href="/subjects/">All subjects</a></nav><p class="eyebrow">'+items.length+' essays</p><h1>'+e(title)+'</h1><p class="subject-deck">'+e(note)+'</p></div></section><div class="container subject-layout"><article class="prose subject-copy">'+info.intro.map(p=>'<p>'+e(p)+'</p>').join('')+figure+'<section id="start-reading" class="subject-start"><h2>Start Here</h2><p>'+essayLink(info.start)+'</p><p>'+e(info.startReason)+'</p></section><section id="connections"><h2>Read These Together</h2><p class="subject-pair">'+essayLink(info.pair.from)+'<span aria-hidden="true">+</span>'+essayLink(info.pair.to)+'</p><p>'+e(info.pair.reason)+'</p></section><section id="essays-in-this-subject"><h2>Essays in This Subject</h2><ul class="subject-essay-list">'+reading+'</ul></section>'+optional+'</article><aside class="rail"><h2 class="eyebrow">More Subjects</h2><nav aria-label="More subjects"><ul>'+others+'</ul></nav><p><a href="/map/">Explore the Reading Map</a></p></aside></div>';
 save('subjects/'+id,shell(titleText(title)+' | Many Beginnings',note,page,'subjects'));
}
const traditionCardList=traditions.map((t,i)=>'<li class="subject-choice topic-'+(i%6)+'"><a href="'+traditionUrl(t.id)+'"><h2>'+e(t.name)+'</h2><p>'+e(t.intro)+'</p></a></li>').join('');
save('traditions',shell('Read by Tradition | Many Beginnings','Essays arranged by religious, philosophical and non-religious traditions of thought.','<section class="container subject-index"><h1>Read by Tradition</h1><p class="subject-deck">Start with a text, a practice or a community. Each page separates standalone essays from comparisons and other related reading.</p><ul>'+traditionCardList+'</ul></section>','traditions'));
const traditionEssayList=slugs=>'<ul class="subject-essay-list">'+slugs.filter(k=>A[k]).map(k=>'<li><a href="'+link(k)+'"><h3>'+e(A[k].title)+'</h3><p>'+e(A[k].deck)+'</p></a></li>').join('')+'</ul>';
for(const [i,t] of traditions.entries()){
 const more=traditions.filter(y=>y.id!==t.id).map(y=>'<li><a href="'+traditionUrl(y.id)+'">'+e(y.name)+'</a></li>').join('');
 const body='<section class="subject-hero topic-'+(i%6)+'"><div class="container"><nav class="subject-breadcrumb" aria-label="Breadcrumb"><a href="/traditions/">All traditions</a></nav><h1>'+e(t.name)+'</h1><p class="subject-deck">'+e(t.intro)+'</p></div></section><div class="container subject-layout"><article class="prose subject-copy"><section id="essays-in-this-tradition"><h2>Essays</h2>'+traditionEssayList(t.essays)+'</section>'+(t.related.some(k=>A[k])?'<section><h2>Comparisons and Related Reading</h2>'+traditionEssayList(t.related)+'</section>':'')+'</article><aside class="rail"><h2 class="eyebrow">More Traditions</h2><nav aria-label="More traditions"><ul>'+more+'</ul></nav><p><a href="/subjects/">See the subjects</a></p></aside></div>';
 save('traditions/'+t.id,shell(t.name+' | Many Beginnings',t.intro,body,'traditions'));
}
/* ---- The same atlas model powers the school and question lenses. ---- */
const gof=s=>{for(let i=0;i<groups.length;i++)if(groups[i][3].includes(s))return i;return 0};
const atlas=require('./unified-map.cjs');
const atlasModel=require('./unified-map-data.cjs').model({E,groups});
const atlasTabs=active=>'<div class="atlas-index"><p class="atlas-index-label">Atlas</p><nav class="atlas-tabs" aria-label="Atlas views">'+[
 ['map','/map/','Reading Map','Map'],['timeline','/timeline/','Historical Timeline','History'],
 ['comparative','/timeline/comparative/','Comparative Timeline','Compare']
].map(([id,url,label,compact])=>'<a href="'+url+'"'+(id===active?' aria-current="page"':'')+' aria-label="'+label+'"><span class="atlas-tab-wide">'+label+'</span><span class="atlas-tab-compact" aria-hidden="true">'+compact+'</span></a>').join('')+'</nav></div>';
save('map',shell('Reading Map | Many Beginnings','Follow essays through named schools or shared questions.','<section class="container index inner map-page">'+atlasTabs('map')+'<header class="sectionTop map-intro"><h1>Reading Map</h1><p>An atlas of philosophical schools and the questions their texts leave us.</p><p class="map-shortcuts"><a href="#start-with-a-question">Explore a Question</a><a href="#compact-map-heading">Essay Index</a><a href="#reading-routes">Reading Guides</a></p></header><p id="how-we-know" class="atlas-moved">Looking for <a href="/timeline/comparative/">How Do We Know Something?</a> It now has its own tab.</p>'+atlas.render({e,link,E,groups,trails})+'<div class="sectionTop routes-head" id="reading-routes"><h2>Reading Guides</h2><p>Read a few essays together on a subject, such as women and power or science and scripture.</p><p><a href="/trails/land-work-and-pay/">Who Owns the Land and Who Does the Work?</a></p><p><a href="/trails/">Browse the Reading Guides</a></p></div></section>','map'));

const dates=[
 ['c. 2600–1900 BCE','Archaeology','The Mature Harappan phase','This dates a phase of urban settlement and material remains. It does not identify the language of the signs or the ancestry of every resident.',link('indus-signs'),'Read about the signs'],
 ['Second millennium BCE','Estimated oral composition','The older layers of the Ṛgveda','Dating rests on language, comparison and the world described in the hymns. The range is approximate and does not date a surviving written copy.','https://academic.oup.com/book/33632','Jamison and Brereton’s introduction'],
 ['Third century BCE','Dated inscriptions','Ashoka’s edicts','Royal orders and statements on stone give us a historical anchor. What the king recorded still needs to be distinguished from what officials and subjects did.',link('ashoka-after-kalinga'),'Read the Kalinga edicts'],
 ['Late first millennium BCE into the early centuries CE','Estimated textual growth','The Sanskrit epics','Scholars assign different dates to different layers. An estimate for composition or redaction does not date the war in the Mahābhārata or the events in the Rāmāyaṇa.',link('draupadi-dice-hall'),'Read the Mahābhārata case'],
 ['First millennium CE and later','Multiple textual histories','The Purāṇas','Materials accumulated and changed at different times. Give the work, passage and edition before assigning a date; there is no single date for the Purāṇas.','https://wellcomecollection.org/works/xxpyb8ed','Rocher’s study of the Purāṇas'],
 ['1966 CE','Modern editorial publication','The Mahābhārata Critical Edition','The Bhandarkar Oriental Research Institute completed an edition assembled from many manuscript witnesses. This securely dated editorial act is a different event from composition or transmission.','https://bori.ac.in/department/mahabharata/','BORI’s project record']
];

const TL=[-3000,2100];const tpos=y=>((y-TL[0])/(TL[1]-TL[0])*100).toFixed(2);
const lanes=[
 ['Archaeology',-2600,-1900,'c. 2600–1900 BCE','Mature Harappan phase',0,'tl-0'],
 ['Estimated oral composition',-2000,-1000,'Second millennium BCE','Older layers of the Ṛgveda',1,'tl-1'],
 ['Dated inscriptions',-300,-200,'Third century BCE','Ashoka’s edicts',0,'tl-2'],
 ['Estimated textual growth',-300,300,'Late first millennium BCE into the early centuries CE','Sanskrit epics',1,'tl-3'],
 ['Multiple textual histories',0,1500,'First millennium CE and later','Purāṇas',1,'tl-4'],
 ['Modern editorial publication',1960,1972,'1966 CE','Mahābhārata Critical Edition',0,'tl-5']
];
const ticks=[-3000,-2500,-2000,-1500,-1000,-500,0,500,1000,1500,2000];
const tick=y=>y===0?'1 CE':(y<0?-y+' BCE':y+' CE');
const tlChart='<div class="tl-chart" role="group" aria-label="Timeline drawn to scale, 3000 BCE to 2000 CE"><div class="tl-axis" aria-hidden="true">'+ticks.map(y=>'<span style="left:'+tpos(y)+'%"><i></i>'+tick(y)+'</span>').join('')+'</div>'+lanes.map(([k,a,b,d,t,est,id])=>'<a class="tl-row" href="#'+id+'"><span class="tl-k">'+e(k)+'</span><span class="tl-track"><span class="tl-bar'+(est?' est':'')+'" style="left:'+tpos(a)+'%;width:max(.7%,'+(tpos(b)-tpos(a)).toFixed(2)+'%)"></span><span class="tl-name" style="'+(a>-500?'right:'+(100-tpos(a)).toFixed(2)+'%':'left:'+tpos(b)+'%')+'">'+e(t)+'</span></span></a>').join('')+'</div><p class="tl-legend"><span><i class="tl-bar"></i> Dated evidence</span><span><i class="tl-bar est"></i> Scholarly estimate of a range</span><span>Drawn to scale. Ranges are approximate and follow the entries below.</span></p>';
const tlGroups=[
 ['settlements-and-hymns','Settlements and Early Hymns'],
 ['inscriptions-and-texts','Inscriptions, Epics and Early Texts'],
 ['manuscripts-and-observation','Manuscripts, Charters and Observations'],
 ['protest-and-public-record','Public Records, Protest and New Evidence'],
 ['routes-shrines-and-states','Travellers, Shrines and States']
];
const addedDates=require('./timeline-additions.cjs');
const newDate=([,id,d,k,t,n,url,l,slug])=>{
 if(!A[slug])throw Error('Invalid timeline essay: '+slug);
 return [id,d,k,t,n,url,l,slug];
};
const keptDate=(i)=>['tl-'+i,...dates[i]];
const additions=(group)=>addedDates.filter(r=>r[0]===group).map(newDate);
const extra=Object.fromEntries(addedDates.map(r=>[r[1],newDate(r)]));
const timelineRows=[
 [extra.mehrgarh,extra.dholavira,keptDate(0),keptDate(1),extra['keeladi-charcoal']],
 [keptDate(2),keptDate(3),extra.sanchi,extra['gandhara-scroll'],keptDate(4),extra.prabhavatigupta,extra.aryabhata,extra["lohaner-charter"]],
 additions(2),
 [...additions(3).slice(0,3),keptDate(5),...additions(3).slice(3)],
 additions(4)
];
function timelineEntry([id,d,k,t,n,url,l,slug]){
 return '<li id="'+e(id)+'"><header><p>'+e(titleText(k))+'</p><strong>'+e(d)+'</strong></header><div><h3>'+e(t)+'</h3><p>'+e(n)+'</p><div class="timeline-links"><a href="'+e(url)+'">'+e(l)+'</a>'+(slug?'<a href="'+link(slug)+'">Read the Related Essay</a>':'')+(id==='nagpur-buddhism'?'<a href="'+link('ambedkar-and-periyar-on-conversion')+'">Compare Ambedkar and Periyar</a>':'')+'</div></div></li>';
}
const timelineJump='<nav class="timeline-jump" aria-label="Jump to a timeline section">'+tlGroups.map(([id,t])=>'<a href="#'+id+'">'+e(t)+'</a>').join('')+'</nav>';
const timelineSections=tlGroups.map(([id,t],i)=>'<section class="timeline-section" id="'+id+'" aria-labelledby="'+id+'-title"><h2 id="'+id+'-title">'+e(t)+'</h2><ol class="chronology">'+timelineRows[i].map(timelineEntry).join('')+'</ol></section>').join('');
const chron='<section class="container index inner timeline-page">'+atlasTabs('timeline')+'<div class="sectionTop"><h1>Dates and the Evidence for Them</h1><p>A burial, the composition of a hymn, a surviving copy and the year an edition came out are different kinds of dates. Each entry tells you what can actually be dated and where to read more.</p><p><a href="/editorial/#decolonising">How we name historical periods</a></p></div>'+timelineJump+timelineSections+'<div class="timeline-graphic"><details><summary>Compare Six Date Ranges on a Scale</summary>'+tlChart+'</details></div><div class="sectionTop"><h2>Read Further</h2><p><a href="/trails/">Browse the Reading Guides</a> · <a href="/map/">Explore the Reading Map</a></p></div></section>';
save('timeline',shell('Dates and the Evidence for Them | Many Beginnings','A chronology distinguishing archaeology, estimates for textual layers, inscriptions and scholarly editions.',chron,'timeline'));
const compareTitle='How Do We Know Something?';
const comparePage='<section class="container index inner map-page">'+atlasTabs('comparative')+'<div class="atlas atlas-comparative">'+require('./knowledge-atlas.cjs').render({e,link,E})+'</div></section>';
save('timeline/comparative',shell(compareTitle+' | Many Beginnings','Compare what Nyāya, Buddhist thinkers and Mīmāṃsā accept as evidence.',comparePage,'comparative'));
const [peopling,indus,migration,vedic]=require('./reading-sources.json').map(x=>x[1]);
const bib=(author,title,url)=>[author,title,url];
const broad=peopling[4];
const oldIndia=bib('Upinder Singh','A History of Ancient and Early Medieval India','https://www.pearsoned.co.in/prc/book/upinder-singh-a-history-ancient-medieval-india-from-stone-age-12th-century-1e-1/9788131716779');
const readingThemes=[
 ['faiths-in-their-own-words','Voices, Texts and Commentaries',[
  ...['the-earthworm-under-london','when-the-witness-is-family','what-nanak-asked-of-truth','the-cow-who-asked-for-help','what-an-icon-can-show'].flatMap(id=>[['Many Beginnings',A[id].title,link(id),A[id].deck],...A[id].sources.slice(0,2).map(([label,url])=>['',label,url])]),
 ]],
 ['philosophers-in-disagreement','Philosophers in Disagreement',[
  ...['child-at-the-well','the-person-you-forgot-to-count','a-father-a-son-and-a-missing-word','a-word-for-what-keeps-you-warm','who-covered-the-sun'].flatMap(id=>[['Many Beginnings',A[id].title,link(id),A[id].deck],...A[id].sources.slice(0,2).map(([label,url])=>['',label,url])]),
 ]],
 ['land-work-and-rights','Land, Labour and the Right to Refuse',[
  ['Many Beginnings','Who Owns the Land and Who Does the Work?','/trails/land-work-and-pay/','Read land, labour and payment records separately. Use the guide to ask whose claims could actually be enforced.'],
  ['Many Beginnings','What a Grant Can Give','/trails/grants-walls-and-songs/','Read a copper charter beside a Tamil temple roster and a Dakhani work song.'],
  ...['what-did-the-king-give','udaram-in-the-third-house','womens-property','who-did-the-work','who-got-the-water'].flatMap(id=>A[id].sources.slice(0,2).map(([label,url])=>['',label,url])),
 ]],
 ['myth-memory-and-history','Myth, Memory and Historical Evidence',[
  ['Many Beginnings','What Can a Story Tell Us About the Past?',link('what-stories-can-tell-us-about-the-past'),'Read two tellings of an epic alongside the work of historians who ask whose accounts survive.'],
  ['Romila Thapar','The Past Before Us: Historical Traditions of Early North India','https://www.jstor.org/stable/j.ctt6wpq6f','Start here for how early Indian texts preserve and use the past, without treating them all as chronicles.'],
  ['A. K. Ramanujan','Three Hundred Rāmāyaṇas: Five Examples and Three Thoughts on Translation','https://publishing.cdlib.org/ucpressebooks/public/book/many-ramayanas-the-diversity-of-a-narrative-tradition-in-south-asia.html','Find the essay in Paula Richman’s open-access collection. Read it for what changes when a story is told in another language or tradition.'],
  ['James Mill','The History of British India','https://www.loc.gov/item/05002068/','A primary source for how a colonial historian divided up India’s past. Read Books II and III to see what his headings make visible and what they flatten.'],
  ['Shahid Amin','Event, Metaphor, Memory: Chauri Chaura, 1922–1992','https://www.ucpress.edu/books/event-metaphor-memory/paper','Amin reads legal records alongside local accounts to ask what happened at Chauri Chaura and why people remembered it differently.'],
  ['Dipesh Chakrabarty','Provincializing Europe: Postcolonial Thought and Historical Difference','https://press.princeton.edu/books/paperback/9780691130019/provincializing-europe','Why Europe’s experience should not be the yardstick for dating or explaining everyone else’s modernity.'],
  ['Michel-Rolph Trouillot','Silencing the Past: Power and the Production of History','https://www.beacon.org/Silencing-the-Past-P2496.aspx','Read the opening chapter for the choices about whose accounts are produced, preserved and heard.']
 ]],
 ['early-india','Early India and the Deccan',[
  [broad[0],'Early India: From the Origins to AD 1300, pp. 69–88 and 98–136',broad[2]],oldIndia,
  bib('Nayanjot Lahiri','Ashoka in Ancient India','https://www.jstor.org/stable/j.ctvjk2w8j'),
  bib('Romila Thapar','A translation of the edicts of Aśoka','https://projects.mcah.columbia.edu/indianart/pdf/asoka_thapar.pdf'),
  bib('Manu S. Pillai','The Ivory Throne; Rebel Sultans; Gods, Guns & Missionaries (editions and discussion)',link('historian-frame')),
  [indus[2][0],'Ancient India, pp. 20–27 and 33–78',indus[2][2]],
  [indus[3][0],'India’s Ancient Past, pp. 74–93 and the early and later Vedic chapters',indus[3][2]],
  indus[4]
 ]],
 ['indus','The Indus Cities and Their Signs',[indus[0],...indus.slice(7),...['sarasvati-river'].flatMap(id=>[1,12,13].map(i=>['',...A[id].sources[i]])),...A['indus-signs'].sources.filter(([label])=>label.includes('Rao')||label.includes('Farmer')).map(([label,url])=>['',label,url])]],
 ['ancestry','Migration, Language and Ancient DNA',[
  migration[3],migration[2],migration[1],migration[0],migration[5],peopling[3],peopling[5],peopling[6],...peopling.slice(0,3),
  ...[3,6,7].map(i=>['',...A['madurai-haplogroups'].sources[i]]),
  bib('Stephanie W. Jamison and Joel P. Brereton','The Rigveda: historical context','https://academic.oup.com/book/33632/chapter-abstract/288152818')
 ]],
 ['scripture','Vedic and Hindu Texts',[
  bib('Stephanie W. Jamison and Joel P. Brereton','The Rigveda: The Earliest Religious Poetry of India','https://academic.oup.com/book/33632'),
  vedic[1],
  bib('Bhagavad Gītā, the Ṛgveda and the Bhāgavata Purāṇa','Selected passages and editions',link('texts-in-context')),
  bib('A Reader’s Guide to Hindu Texts','The Vedas, Upaniṣads, epics, Purāṇas and Dharmaśāstra',link('texts-in-context')+'#guide-to-hindu-texts'),
  bib('Central Hindu College','Sanâtana Dharma (Benares, 1903)','https://books.google.com/books/about/San%C3%A2tana_Dharma.html?id=iDBMAAAAIAAJ'),
  bib('Vātsyāyana','Kāmasūtra 1.2: dharma, artha and kāma',link('four-aims')),
  ...[2,4,12].map(i=>['',...A['when-verse-became-song'].sources[i]])
 ]],
 ['gender-caste','Caste, Gender and the Household',[
  vedic[0],bib('Kumkum Roy (ed.)','Women in Early Indian Societies','https://wellcomecollection.org/works/nss67rq6'),
  ...indus.slice(5,7),
  bib('B. R. Ambedkar','Annihilation of Caste and Castes in India: editions and passages',link('authority')),
  bib('Devdutt Pattanaik','Shikhandi and Pashu','https://devdutt.com/category/content/books/'),
  bib('Manusmṛti and Mahad','Manu’s rules, Ambedkar’s writings and the court record',link('what-manu-made-sacred')),
  bib('Religious texts and menstrual rules','Jain debates and sources on ritual practice',link('menstruation-and-religion')),
  bib('Manusmṛti, with Medhātithi’s commentary, translated by Ganganatha Jha','Chapter 9.194–200 on strīdhana',A['womens-property'].sources[1][1]),
  bib('Georg Bühler','Sanchi votive inscriptions, including Sāmikā and her daughter',A['womens-property'].sources[4][1]),
  bib('Aarti Kawlra','Sari and the Narrative of Nation in 20th-Century India',A['what-we-wear'].sources[6][1]),
  bib('Emma Tarlo','Clothing Matters: Dress and Identity in India',A['what-we-wear'].sources[8][1]),
  bib('V. V. Mirashi, ed.','Poona copper plates of Prabhāvatīguptā',A['womens-property'].sources[6][1]),
  bib('Bina Agarwal, Pervesh Anthwal and Malvika Mahesh','How Many and Which Women Own Land in India?',A['womens-property'].sources[9][1])
 ]],
 ['epics','Epics, Myth and Retellings',[
  bib('Paula Richman (ed.)','Many Ramayanas: The Diversity of a Narrative Tradition in South Asia','https://www.ucpress.edu/books/many-ramayanas/epub-pdf'),
  bib('Bhandarkar Oriental Research Institute','The Mahābhārata Critical Edition: an account of the edition','https://bori.ac.in/department/mahabharata/'),
  bib('Devdutt Pattanaik','Jaya; Sita; My Gita; Olympus','https://www.penguin.co.in/book_author/devdutt-patnaik/'),
  bib('Devdutt Pattanaik','Myth = Mithya','https://www.penguin.co.in/book/myth-mithya/'),
  bib('Amruta Patil and Devdutt Pattanaik','Aranyaka: Book of the Forest','https://www.penguin.co.in/book_author/devdutt-patnaik/')
 ]],
 ['renunciation','Marriage and Renunciation',[
  bib('Reading Trail','Exile and Renunciation','/trails/duty-and-departure/'),
  ...[0,1,4,5,7,8].map(i=>['',...A['who-gets-to-leave'].sources[i]])
 ]],
 ['practice','Buddhist, Jain and Vedānta Traditions',[
  bib('Nichiren and the Lotus Sutra','On Attaining Buddhahood and chapters 2 and 16 of the Lotus Sutra',link('nichiren')),
  bib('Pūjyapāda (commentary)','Tattvārtha Sūtra, chapter 10 on liberation','https://www.wisdomlib.org/jainism/book/tattvartha-sutra-with-commentary/d/doc1084940.html'),
  bib('Nāgārjuna','Mūlamadhyamakakārikā, chapter 24, translated by Jay Garfield','https://academic.oup.com/book/50348/chapter-abstract/422714085'),
  bib('The Chāndogya Upaniṣad, Śaṅkara and Madhva','Text and commentaries on the self and brahman',link('brahman-and-vedanta'))
 ]],
 ['zoroastrian','Parsi and Zoroastrian Traditions',A['sugar-in-the-milk']?[1,2,4,6,8].map(i=>['',...A['sugar-in-the-milk'].sources[i]]):[]],
 ['comparative','Scriptures in Conversation',[
  bib('The Qur’an and the Gospel of Luke','The accounts of Mary, with passage references',link('mary-in-two-scriptures')),
  bib('The Torah, the Qur’an and the Guru Granth Sahib','Passages on harvest, earning and giving',link('what-you-leave-in-the-field')),
  bib('The Hadhokht Nask and the Bundahišn','Zoroastrian texts on the soul after death and the renovation of the world',link('justice-after-death')),
  bib('Devdutt Pattanaik','Eden','https://www.penguin.co.in/book/eden/')
 ]]
];
const essayReadings=(slug,numbers)=>numbers.map(n=>{const [label,url]=A[slug].sources[n-1];return bib('',label,url);});
readingThemes.push(
 ['fields-and-public-works','Land, Work and Public Works',[
  ...essayReadings('herders-and-farmers',[2,3]),...essayReadings('who-did-the-work',[1,3]),
  ...essayReadings('who-got-the-water',[1,3,6]),...essayReadings('who-cleaned-the-streets',[1,9]),
  ...essayReadings('the-salt-road',[3,4,8]),...essayReadings('a-night-on-the-road',[1,4])
 ]],
 ['early-china','Early Chinese Thought',[
  ...essayReadings('confucius-family-and-public-life',[1,3,5,6]),...essayReadings('daoism-and-wu-wei',[1,2,3,4])
 ]],
 ['rama-across-languages','The Ramayana Across Languages and Stages',[
  ...essayReadings('ramayana-around-the-world',[2,4,6,10,11]),...essayReadings('ramayana-in-southeast-asia',[1,4,5,7]),
  ...essayReadings('the-flag-in-ramas-army',[1,3,4,5,7,8,9])
 ]],
 ['religion-and-travel','Religious Life Across Borders',[
  ...essayReadings('chinese-travellers-in-india',[1,2,3]),...essayReadings('buddhism-around-the-world',[1,2,3,5,8]),
  ...essayReadings('shrines-and-temples-in-japan',[1,5,8,9]),...essayReadings('religions-of-russia',[1,4,7,8])
 ]]
);
readingThemes.push(['smoking-and-social-life','Smoking and Social Life',essayReadings('traditions-of-smoking',[1,4,5,6,8,9,11])]);
readingThemes.push(['yoga-and-its-texts','Yoga and Its Texts',[
 ...essayReadings('patanjali-eight-limbs',[1,2]),...essayReadings('yoga-in-the-gita',[1,2]),...essayReadings('the-goddess-in-the-yoga-manuscript',[1,2,5]),...essayReadings('when-yoga-went-on-film',[1,3,4,6])
]],['materialism-ritual-and-liberation','Materialism, Ritual and Liberation',[
 ['','Dīgha Nikāya 2, Fruits of the Contemplative Life','https://www.dhammatalks.org/suttas/DN/DN02.html','The king’s account puts sharply different answers side by side. Read it as a Buddhist text, not as a record from each school.'],
 ['','Dharmakīrti, Nyāyabindu','https://gretil.sub.uni-goettingen.de/gretil/corpustei/transformations/html/sa_dharmakIrti-nyAyabindu.htm','Chapters on perception and inference in the Sanskrit text.'],
 ['','Kṣemarāja, Pratyabhijñāhṛdaya','https://gretil.sub.uni-goettingen.de/gretil/corpustei/transformations/html/sa_kSemarAja-pratyabhijJAhRdaya.htm','Read the mirror image in the commentary on sūtra 2.'],
 ['','Shalu Nigam on scientific temper and humanism','https://countercurrents.org/2026/12/the-philosophical-crux-of-developing-the-scientific-temper-and-humanism-in-india/','An interpretation of M.N. Roy as an intellectual antecedent; it does not establish that Roy supplied the constitutional wording.'],

 ...essayReadings('carvaka-lokayata',[1,5,6]),...essayReadings('mimamsa-milking-vessel',[1,2,4]),...essayReadings('samkhya-dancer',[1,2]),...essayReadings('ambedkar-navayana',[1,2,3]),
 ['','Darshana Map','https://darshanamap.com/','An interactive map of Indian philosophy. Use it to find schools and thinkers; check the linked readings before relying on dates or classifications.']
]]);
readingThemes.push(['logic-and-categories','Logic and Categories',[
 ...essayReadings('vaisesika-white-cow',[1,4,5]),...essayReadings('navya-nyaya-smoke-hill',[1,2,4,7])
]],['ramanuja-and-vedanta','Rāmānuja and Vedānta',[
 ...essayReadings('ramanuja-and-qualified-nonduality',[1,3,4,7,9])
]]);
readingThemes.push(['moral-judgement','Moral Judgement and Its History',[
 ...essayReadings('can-everyone-be-wrong',[1,3,4,5,6]),...essayReadings('kant-on-promises',[1]),...essayReadings('nietzsche-on-good-and-evil',[2,3,5])
]],['self-and-explanation','The Self and the Reasons We Give',[
 ...essayReadings('atma-and-the-soul',[1,3,6,9,10]),...essayReadings('leibniz-why-anything-at-all',[1,2,3])
]],['caste-and-conversion','Caste, Conversion and Self-Respect',[
 ...essayReadings('ambedkar-and-periyar-on-conversion',[1,3,4,5,6,7,8])
]]);
readingThemes.push(['sanskrit-texts-online','Sanskrit Texts Online',[
 ['Göttingen Register of Electronic Texts in Indian Languages','GRETIL','https://gretil.sub.uni-goettingen.de/gretil.html','Sanskrit texts typed from named printed editions, with the edition given for each file. Start here when you need to know which edition you are reading.'],
 ['Wikimedia','Sanskrit Wikisource','https://sa.wikisource.org/wiki/%E0%A4%AE%E0%A5%81%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%AA%E0%A5%83%E0%A4%B7%E0%A5%8D%E0%A4%A0%E0%A4%AE%E0%A5%8D','Thousands of works in Devanāgarī, edited by volunteers. Many pages do not say which printed edition they follow, and some are unproofread.'],
 ['Roberto de Andrade Martins (compiler)','Sanskrit Wikisource Corpus in IAST, November 2026','https://archive.org/details/sanskrit-wikisource-iast','The whole of Sanskrit Wikisource as of 16 November 2026, converted to IAST in one plain-text file per work, with a catalogue of 2,653 works. Useful for searching a phrase across many texts. It carries Wikisource’s gaps, and some files run a text and its commentaries together. CC BY-SA 4.0. A partial copy is on GitHub at github.com/R-de-A-M/sa_wikimedia.']
]]);
readingThemes.push(['atheism-and-secular-ethics','Atheism, Rationalism and Secular Ethics',[
 ['Many Beginnings','Reason, Doubt and Non-Belief','/trails/reason-doubt-and-non-belief/','A guide to Indian traditions of non-belief and moral reasoning.'],
 ...['bhagat-singh-atheism','atheism-in-india','can-we-be-good-without-god','carvaka-lokayata','early-sceptics-king','indian-rationalists'].flatMap(id=>[['Many Beginnings',A[id].title,link(id),A[id].deck],...A[id].sources.map(([label,url])=>['',label,url])])
]]);
const subjectNav='<nav aria-label="Reading subjects"><ul>'+readingThemes.map(([id,title])=>'<li><a href="#'+id+'">'+e(title)+'</a></li>').join('')+'</ul></nav>';
const readingList=readingThemes.map(([id,title,items])=>'<section class="reading-subject" id="'+id+'"><h2>'+e(title)+'</h2><ul class="bibliography">'+items.map(([author,title,url,note])=>'<li><a href="'+e(url)+'">'+e(title)+'</a>'+(author?'<span>'+e(author)+'</span>':'')+(note?'<span>'+e(note)+'</span>':'')+'</li>').join('')+'</ul></section>').join('');
save('reading',shell('Reading Room | Many Beginnings','Books, articles and primary texts arranged by subject.', '<section class="container articleLayout"><article class="prose reading-room"><h1>Reading Room</h1><p class="deck">Books, articles and primary texts behind the notebook, arranged by subject.</p><p><a href="/lexicon/">Look Up a Term in the Lexicon</a></p><div class="reading-jump">'+subjectNav+'</div>'+readingList+'</article><aside class="rail"><p class="eyebrow">On this page</p>'+subjectNav+'<p><a href="/map/">Reading map</a></p><p><a href="/timeline/">Historical timeline</a></p></aside></section>','reading'));
save('essays',shell('Essay index | Many Beginnings','Browse all essays by theme.', '<section class="container index inner"><div class="sectionTop"><h1>Essays</h1><p>Browse by subject. Each essay links to its sources and to related pieces.</p><p><a href="/traditions/">Browse by Tradition</a> · <a href="/trails/">Reading Guides</a></p></div>'+listing()+'</section>','essays'));
const lexLetters=[...new Set(lexicon.map(([,title])=>title.normalize('NFD')[0].toUpperCase()))];
const lexNav='<nav class="lexicon-nav" aria-label="Jump to a letter">'+lexLetters.map(l=>'<a href="#letter-'+l+'">'+l+'</a>').join('')+'</nav>';
const lexContent=lexLetters.map(l=>'<section class="lexicon-letter" id="letter-'+l+'"><h2>'+l+'</h2><dl>'+lexicon.filter(([,t])=>t.normalize('NFD')[0].toUpperCase()===l).map(([id,t,def,...refs])=>'<div class="lexicon-entry" id="'+e(id)+'"><dt>'+e(t)+'</dt><dd><p>'+e(def)+'</p><p class="lexicon-refs">'+refs.map(k=>'<a href="'+link(k)+'">'+e(A[k].title)+'</a>').join(' · ')+'</p></dd></div>').join('')+'</dl></section>').join('');
save('lexicon',shell('Lexicon | Many Beginnings','Short explanations of terms from the Many Beginnings essays.','<div class="container lexicon"><header><h1>Lexicon</h1><p>Look up a term you met in an essay. We give the sense in which we use it here and point you to the piece where we read it in context.</p><div class="lexicon-filter" data-lexicon-filter hidden><label for="lex-find">Filter the Lexicon</label><input id="lex-find" type="search" placeholder="Try Dragon, Karma or Langar" autocomplete="off"><p role="status" aria-live="polite"></p><button type="button" data-lexicon-search hidden>Search the Essays</button></div>'+lexNav+'</header>'+lexContent+'</div><script defer src="/lexicon-filter.js?v=2"></script>','lexicon'));
const citations=/\[(\d+(?:\s*[,–-]\s*\d+)*)\]/g;
function noteNumbers(group){
 return group.split(',').flatMap(segment=>{
   const [start,end]=segment.trim().split(/[–-]/).map(Number);
   return end&&end>=start?Array.from({length:end-start+1},(_,i)=>start+i):[start];
 });
}
function everydayExample(x){
 const f=learning[x.slug]?.example;if(!f)return '';
 return '<aside class="everyday-example" aria-labelledby="everyday-title"><p class="eyebrow">An Everyday Example</p><h2 id="everyday-title">'+e(f.title)+'</h2>'+f.body.map(t=>'<p>'+e(t)+'</p>').join('')+'</aside>';
}
function selfCheck(x){
 const q=learning[x.slug]?.check;if(!q)return '';
 if(q.options.length!==3||q.options.filter(o=>o.correct===true).length!==1)throw Error('Invalid self-check: '+x.slug);
 return '<section class="self-check" id="self-check" aria-labelledby="self-check-title"><h2 id="self-check-title">Self-Check</h2><p class="quiz-question">'+e(q.question)+'</p><p class="quiz-instruction">Choose an answer to see why.</p><ol class="quiz-choices">'+q.options.map(o=>'<li><details name="essay-check"><summary>'+e(o.label)+'</summary><p class="quiz-feedback '+(o.correct?'answer-correct':'answer-retry')+'"><strong>'+(o.correct?'Correct.':'Not quite.')+'</strong> '+e(o.feedback)+'</p></details></li>').join('')+'</ol></section>';
}
function articleBody(x){
 const seen=new Set(), headings=essayHeadingIds(x);let paragraphs=0, markIndex=0, heading=0;
 const annotations=marginNotes[x.slug]||[];
 return x.body.map((t,j)=>{
   if(t.startsWith('## ')){const h=headings[heading++];return '<h2 data-read-aloud id="'+e(h.id)+'"><a class="section-permalink" href="#'+e(h.id)+'">'+e(h.label)+'</a></h2>';}
   paragraphs++;
   return '<p data-read-aloud data-highlight-paragraph="'+paragraphs+'"'+(x.slug==='karna-debt'&&j===1?' id="the-gift"':'')+'>'+t.replace(/<mark>([\s\S]*?)<\/mark>/g,(_,words)=>{const n=annotations[markIndex++];return n?'<mark data-mm="'+e(n.note)+'" data-mm-tone="'+e(n.tone)+'">'+words+'</mark>':'<mark>'+words+'</mark>';}).replace(/\s*\[(\d+(?:\s*[,–-]\s*\d+)*)\]/g,(_,group)=>'<sup class="cite">'+noteNumbers(group).map(n=>{
     if(!x.sources[n-1])throw Error(x.slug+' missing source '+n);
     const first=!seen.has(n);seen.add(n);
     return '<a '+(first?'id="cite-'+n+'" ':'')+'href="#ref-'+n+'" aria-label="Source '+n+'">'+n+'</a>';
   }).join(', ')+'</sup>')+'</p>'+(paragraphs===(['ancestry','madurai-haplogroups'].includes(x.slug)?2:1)?boxes(x):'')+(paragraphs===2?everydayExample(x):'')+guided.afterParagraph(x,t);
 }).join('');
}
function articleDiagram(x){
 const d=x.diagram;if(!d)return '';
 if(!['sequence','compare','layers'].includes(d.kind)||!d.title||!d.caption||!Array.isArray(d.items)||d.items.length<2||d.items.some(i=>!i.label||!i.text))throw Error('Invalid diagram: '+x.slug);
 const list=d.kind==='sequence'?'ol':'ul';
 return '<figure class="essay-diagram diagram-'+d.kind+'" aria-labelledby="diagram-title"><h2 id="diagram-title">'+e(d.title)+'</h2><'+list+'>'+d.items.map((item,i)=>'<li>'+(d.kind==='sequence'?'<span class="diagram-step" aria-hidden="true">'+(i+1)+'</span>':'')+'<div><strong>'+e(item.label)+'</strong><p>'+e(item.text)+'</p></div></li>').join('')+'</'+list+'><figcaption>'+e(d.caption)+'</figcaption></figure>';
}
function articleSources(x){
 const numbers=new Set(x.body.flatMap(t=>[...t.matchAll(citations)].flatMap(m=>noteNumbers(m[1])))), list=numbers.size?'ol':'ul';
 return '<section class="refs"><h2 id="sources">'+(numbers.size?'Notes and sources':'Sources and further reading')+'</h2><'+list+'>'+x.sources.map(([label,url],i)=>'<li id="ref-'+(i+1)+'"><a href="'+e(url)+'">'+e(label)+'</a>'+(numbers.has(i+1)?' <a class="cite-return" href="#cite-'+(i+1)+'" aria-label="Return to first mention of source '+(i+1)+'">Return to text</a>':'')+'</li>').join('')+'</'+list+'></section>';
}

const X=JSON.parse(fs.readFileSync('essay-extras.json','utf8'));
const wc=x=>x.body.filter(t=>!t.startsWith('## ')).join(' ').replace(/<[^>]+>|\[\d+(?:\s*[,–-]\s*\d+)*\]/g,' ').trim().split(/\s+/).filter(Boolean).length;
const WA='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-2.9-.4-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.6.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.1 0-.3 0-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.900 11.900 0 0 0 4.600 4.100c1.700.7 2.400.8 3.200.7a2.700 2.700 0 0 0 1.800-1.300 2.200 2.200 0 0 0 .2-1.300c-.1-.1-.2-.2-.5-.3z"/></svg>';
function boxes(x){const m=X[x.slug];if(!m)return '';const url=siteOrigin+link(x.slug);const summary=summaryFor(x),txt=messageFor({essay:x,url});
return '<aside class="takeaways"><p class="eyebrow">Key takeaways</p><ul>'+m.takeaways.map(t=>'<li>'+e(t)+'</li>').join('')+'</ul></aside><aside class="inbrief"><p class="eyebrow">In brief · shareable summary</p><p class="inbrief-text">'+e(summary)+'</p><p class="share"><a class="share-wa" href="'+whatsappFor({essay:x,url})+'" rel="noopener">'+WA+'Share on WhatsApp</a><button type="button" class="copy-sum" data-copy="'+e(txt)+'">Copy summary</button></p></aside>';}
const narrationPending=new Set(["child-at-the-well", "who-covered-the-sun", "a-word-for-what-keeps-you-warm", "the-person-you-forgot-to-count", "a-father-a-son-and-a-missing-word", "what-did-the-king-give", "udaram-in-the-third-house", "the-earthworm-under-london", "when-the-witness-is-family", "what-nanak-asked-of-truth", "the-cow-who-asked-for-help", "what-an-icon-can-show"].concat(['what-stories-can-tell-us-about-the-past','nietzsche-on-good-and-evil','ambedkar-and-periyar-on-conversion','kant-on-promises','leibniz-why-anything-at-all','can-everyone-be-wrong','atma-and-the-soul','ajivika-name-in-stone','early-sceptics-king','the-elephant-that-wasnt-there','when-smoke-is-evidence','kashmir-shaiva-recognition','lingayat-vachanas','indian-rationalists','patanjali-eight-limbs','yoga-in-the-gita','the-goddess-in-the-yoga-manuscript','when-yoga-went-on-film','samkhya-dancer','mimamsa-milking-vessel','carvaka-lokayata','ambedkar-navayana','vaisesika-white-cow','navya-nyaya-smoke-hill','ramanuja-and-qualified-nonduality','traditions-of-smoking',...["herders-and-farmers", "who-did-the-work", "who-got-the-water", "who-cleaned-the-streets", "the-salt-road", "a-night-on-the-road", "confucius-family-and-public-life", "daoism-and-wu-wei", "chinese-travellers-in-india", "ramayana-around-the-world", "ramayana-in-southeast-asia", "buddhism-around-the-world", "shrines-and-temples-in-japan", "religions-of-russia"],...["worship-before-temples", "keeladi-on-the-vaigai", "cooking-pots", "people-who-worked-iron", "cow-and-working-ox", "what-horses-were-for", "what-a-king-owed", "brahmins-birth-and-work", "ani-and-asi"],'galileo-moving-earth','light-before-the-sun','leviathan-dragon-bones','the-hour-before-sunset']));
const essayDownloads=x=>{
 const pdf='notes/'+x.slug+'.pdf';
 if(!fs.existsSync('docs/'+pdf))throw Error('Missing study PDF: '+x.slug);
 const versions=[['female','Simran'],['male','Girish']].flatMap(([id,label])=>{
   const file=x.slug+'-'+id+'.mp3',local='audio/'+file,rev=audioRevisions[file];
   if(fs.existsSync('docs/'+local))return [[rev?local+'?v='+rev:local,label]];
   const hosted=hostedAudio[file];
   return hosted?[[ 'narration/'+hosted.key,label,hosted.textRevision]]:[];
 });
 const voiceSelect=versions.length<2?'':'<label>Voice <select>'+versions.map(([src,label])=>'<option value="/'+src+'">'+e(label)+'</option>').join('')+'</select></label>';
 const recordedTitle=x.recordedTitle?'<p><small>The audio opens with the earlier title, <i>'+e(x.recordedTitle)+'</i>.</small></p>':'';
 const revisionNote='This recording follows an earlier version of the essay. We’ll update it to match the text.';
 const audioNote=x.depthRevision&&versions.some(([, , revision])=>revision!==x.depthRevision)?'<details class="audio-edition"><summary data-tip="'+e(revisionNote)+'">Recording Note</summary><p>'+e(revisionNote)+'</p></details>':'';
 const audio=versions.length?'<details class="essay-listen" id="listen" data-recorded-voices><summary>Listen</summary><p>Indian English narration generated with Sarvam.'+(voiceSelect?' Choose a voice below.':' Voice: '+e(versions[0][1])+'.')+'</p>'+recordedTitle+audioNote+voiceSelect+'<audio controls preload="none" src="/'+versions[0][0]+'" aria-label="Essay narration"></audio></details>':'<span class="essay-audio-status">Audio coming soon</span>'; /* every essay without a recording says so */
 return '<div class="essay-resources" aria-label="Study options"><a class="essay-pdf" href="/'+pdf+'" download>Download Study Notes <span>PDF</span></a>'+audio+'</div>';
};
const essayEngagement=require('./essay-engagement.cjs');
const applause='<aside class="essay-applause" data-applause><button type="button" hidden aria-pressed="false"><svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12 7 8a1.2 1.2 0 0 1 2.1-1l2 3-1.6-5.6a1.2 1.2 0 0 1 2.3-.7l2 6-.2-5.1a1.2 1.2 0 0 1 2.4-.1l.6 7.7 1.1-2.5a1.2 1.2 0 0 1 2.2.9l-1.1 4.5c-.7 3-2.1 5-5.5 5-2.5 0-4.4-1.5-5.6-3.3l-2.2-3a1.2 1.2 0 0 1 1.8-1.6l2 1.7"/><path d="M3 8 2 6m20 1 1-2M5 4 4 2m16 1 1-2"/></svg><span>Applaud</span></button><p role="status"></p></aside>';
const propertyCorrection='<p class="essay-correction" id="correction-9-192"><strong>Correction, 12 December 2026:</strong> An earlier version misidentified the heirs in Manusmṛti 9.192. The verse refers to siblings born to the deceased mother, not to her brothers and sisters.</p>';
const essayTraditions=x=>{const matches=traditions.filter(t=>t.essays.includes(x.slug));return matches.length?'<h3 class="eyebrow">Read by Tradition</h3><ul>'+matches.map(t=>'<li><a href="'+traditionUrl(t.id)+'">'+e(t.name)+'</a></li>').join('')+'</ul>':'';};
for(const x of E){const i=themes.indexOf(x.tag),url=siteOrigin+link(x.slug);const backlinks=E.filter(y=>y.links.includes(x.slug)&&!x.links.includes(y.slug));save('essays/'+x.slug,shell(x.title+' | Many Beginnings',x.deck,'<header class="essay-hero g'+gof(x.slug)+'"><div class="container"><a class="back" href="/essays/#theme-'+i+'">Essay index / '+e(x.tag)+'</a><h1>'+e(x.title)+'</h1><p class="deck">'+e(x.deck)+'</p><p class="essay-stats">'+wc(x)+' words · '+Math.max(1,Math.round(wc(x)/220))+' min read · '+(x.sources||[]).length+' sources · '+(wc(x)>=1350?'Long essay':'Short reading note')+'</p>'+essayEngagement.share({essay:x,url,where:'top',e})+'<a class="essay-next-jump" href="#essay-read-next">Read Next ↓</a>'+(learning[x.slug]?'<a class="essay-check-jump" href="#self-check">Try the Self-Check</a>':'')+'</div></header><section class="container articleLayout essay-layout"><div class="essay-column">'+essayContents(x)+'<article class="prose" data-essay-reader="'+e(x.slug)+'">'+essayArt(x.slug)+essayDownloads(x) +articleBody(x)+(x.slug==='texts-in-context'?require('./hindu-texts-guide.cjs'):'')+essayEngagement.reaction({essay:x,url,e,applause})+articleDiagram(x)+selfCheck(x)+articleSources(x)+(x.slug==='womens-property'?propertyCorrection:'')+guided.next(x)+'</article></div><aside class="essay-read-next" id="essay-read-next" aria-labelledby="read-next-heading"><h2 id="read-next-heading">Read Next</h2><div class="essay-related-links"><section aria-label="Suggested essays"><ul>'+x.links.map(s=>'<li><a href="'+link(s)+'">'+e(A[s].title)+'</a></li>').join('')+'</ul></section>'+(backlinks.length?'<section><h3 class="eyebrow">Related Essays</h3><ul>'+backlinks.map(s=>'<li><a href="'+link(s.slug)+'">'+e(s.title)+'</a></li>').join('')+'</ul></section>':'')+(essayTraditions(x)?'<section>'+essayTraditions(x)+'</section>':'')+'</div><a class="under" href="/map/">See the reading map</a></aside></section><script defer src="/essay-reader.js?v=4"></script><script defer src="/essay-extras-ui.js?v=3"></script><script defer src="/essay-marginalia.js?v=1"></script><script defer src="/essay-engagement.js?v=1"></script>','essays'))}
const time=s=>s>=3600?Math.floor(s/3600)+':'+String(Math.floor(s/60)%60).padStart(2,'0')+':'+String(s%60).padStart(2,'0'):Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
save('listening',shell('Listening notes | Many Beginnings','Timestamped notes on the conversation between Devdutt Pattanaik and Shuddhabrata Sengupta.', '<section class="container articleLayout"><article class="prose"><p class="eyebrow">Source notebook</p><h1>Myth, History and Religion</h1><p class="deck">Devdutt Pattanaik in conversation with Shuddhabrata Sengupta</p><p>The Wire’s <i>Unmediated</i>, 4 December 2026, approximately 94 minutes. The conversation takes off from Pattanaik’s <i>Itihasa: A History of Hindu Mythology</i>.</p><p><a class="primary" href="https://www.youtube.com/watch?v=NbE55OYYAcs">Watch on YouTube</a></p><p>These are paraphrased listening notes drawn from the English auto-generated captions. The timings are entry points, not exact quotations. For the verbatim captions, use <strong>Show transcript</strong> under the video description on YouTube where that control is available. Auto-captions can mishear names and Sanskrit terms; check the audio before quoting.</p><ol class="timeline">'+N.map(([s,t,p,l])=>'<li><a class="time" href="https://www.youtube.com/watch?v=NbE55OYYAcs&amp;t='+s+'s">'+time(s)+'</a><div><h2>'+e(t)+'</h2><p>'+e(p)+'</p><a class="under" href="'+link(l)+'">'+e(A[l].title)+'</a></div></li>').join('')+'</ol></article><aside class="rail"><p class="eyebrow">The source</p><ul><li><a href="https://m.thewire.in/article/religion/unmediated-myth-devdutt-pattanaik-with-shuddhabrata-sengupta">The Wire’s episode page</a></li><li><a href="https://www.penguin.co.in/book/itihasa/">The book at Penguin</a></li></ul><p class="eyebrow">The distinction</p><p>An interview can suggest a line of inquiry. The essays bring other texts to it, and sometimes disagree.</p></aside></section>','listen'));
save('about',shell('About | Many Beginnings','A reading notebook from ImpactMojo.','<section class="container articleLayout"><article class="prose"><h1>About Many Beginnings</h1><p class="deck">A reading notebook from ImpactMojo.</p>'+intro+introReader+notebookContents+'<section id="why-many-beginnings"><h2>Why Many Beginnings?</h2><p>We called this notebook <i>Many Beginnings</i> because there is no single place to start telling the story of India. A <a href="/essays/vedic-evidence/">wedding hymn</a> offers one beginning. A <a href="/essays/syriac-kerala/">grant etched on copper in a port in Kerala</a> offers another. Both take us to people who made a life with words, practices and beliefs that had travelled before them and would change again after them. That is the India we recognise, and the one we wanted to write about.</p></section><section id="how-we-read"><h2>Stories, History and Belief</h2><p>We use mythology here for stories a community tells and retells about gods, ancestors or the beginnings of the world. Calling a story a myth needn’t mean calling it a lie. Culture includes the practice of telling it, as well as the language, food, songs and habits that people pass on or argue over. History asks what we can establish about the past from the traces it left.</p><p>Take the <a href="/essays/many-ramayanas/">Rāma story</a>. A Tamil telling can show how a poet understood what a husband or a king owed other people. A surviving manuscript can tell us that someone copied that telling in a particular place or period, if the manuscript gives us grounds to say so. If we want to date the events in the story, we need evidence for those events.</p><p>A belief is something a person holds to be true. That someone believes it is a fact about that person; the claim itself still has to be examined on its own grounds. We can take someone’s faith seriously and still ask how we know that a particular event happened. We try to keep both questions open when we write about religion, caste or the past.</p><p>We also ask <a href="/editorial/#decolonising">how historical periods came to be named</a>, and what the words “East”, “West”, “ancient” and “modern” assume.</p></section><p>In the Editorial Standard, we explain how we read <a href="/editorial/#caste-and-gender">rules about caste and gender</a> alongside the accounts of people who lived with them.</p><section id="reading-tools"><h2>How to Use the Site</h2><dl class="about-reader-tools"><dt>Reading View</dt><dd>Essays open in Scroll view. Choose <strong>Turn Pages</strong> to read one section at a time. Use Next and Previous, or jump to a section.</dd><dt>Click to Take Notes</dt><dd>Open the notebook from the top of an essay. Write a question, save a passage or add your own notes. They stay in this browser and don’t follow you to another device. You can download a text copy.</dd><dt>Highlights</dt><dd>After the opening, look for <strong>Key Takeaways</strong> and <strong>In Brief</strong>. The short summary has controls to copy or share it. Hover over a coloured passage, tap it, or reach it with Tab to see the handwritten note beside it.</dd><dt>Notes PDF</dt><dd>Use <strong>Download Study Notes</strong> for a printable sheet with passages, questions, space to write and links back to the sources.</dd><dt>Self-Check</dt><dd>Choose an answer at the end of an essay to see the reasoning behind it. You don’t need an account and the site doesn’t keep your answer.</dd><dt>Find a Term or Follow a Trail</dt><dd>The <a href="/lexicon/">Lexicon</a> explains terms in their essays’ context. The <a href="/map/">Reading Map</a> and <a href="/trails/">Reading Guides</a> show where to go next.</dd><dt>Listen</dt><dd>Look for <strong>Listen</strong> below the illustration. Each recorded essay has two narrators. Simran is selected first; choose Girish in the Voice menu if you prefer, then press play. The Indian English recordings are generated with Sarvam. You can try it on <a href="/essays/karna-debt/#listen">Karna’s Debt</a>. An essay that has not been recorded yet says <em>Audio coming soon</em>.</dd></dl></section><p>Each essay begins with something a reader can examine: a passage, an argument or an object. We try to name the translation we’re using, distinguish a later reading from the text itself, and say where the historical evidence runs out. We’re particularly interested in what changes when the person who sets a rule isn’t the one who has to live by it.</p><p>The <a href="/reading/">reading room</a> lists books, articles and primary texts by subject. Where we’re working from a translation, we name it. The <a href="/map/">reading map</a> links pieces that share a question. A link between two texts doesn’t mean that one influenced the other.</p></article></section>'));
const infoPage=(title,deck,body,slug)=>{
 const side='<p class="eyebrow">About the notebook</p><ul><li><a href="/about/">About Many Beginnings</a></li><li><a href="/editorial/">Editorial Standard and Sources</a></li><li><a href="/corrections/">Corrections</a></li><li><a href="/support/">Support</a></li><li><a href="/faq/">Questions and Answers</a></li></ul>';
 save(slug,shell(title+' | Many Beginnings',deck,'<section class="container articleLayout"><article class="prose"><h1>'+e(title)+'</h1><p class="deck">'+e(deck)+'</p>'+body+'</article><aside class="rail">'+side+'</aside></section>',slug));
};
infoPage('Editorial Standard and Sources','How the notebook reads texts, uses historical evidence and handles uncertainty.',
 '<h2>Start with the passage or the find</h2><p>An essay should give the reader something to examine: a verse, an inscription, an object, a historical argument. Citations identify the edition, translator or study, and give a verse, chapter or page where the source allows. In longer essays the numbered notes sit beside the claims they support. The <a href="/reading/">Reading Room</a> groups books, articles and primary texts by subject.</p>'+
 '<h2>Keep the dates straight</h2><p>A manuscript can be dated without knowing when its words were first composed. A dated inscription records what someone chose to put on stone; it may tell us less about what happened after the order was given. An ancient genome has a narrower reach still: it can tell us about ancestry in the people sampled, not the language they spoke or the religion they practised. Where those kinds of evidence disagree or cannot settle a question, the essay should say so.</p>'+
 '<section id="decolonising"><h2>Decolonising the Names We Give the Past</h2><p>Take the word “medieval”. It sounds like a date, but it puts a period in the middle of a story. Whose story, and between what and what? James Mill’s <em>History of British India</em>, first published in 1817, arranged much of India’s past under Hindu and “Mohamedan” headings before turning to British power. The religion of a ruler became a way to characterise whole societies. British rule, by contrast, was named for the people who governed. The familiar sequence of ancient, medieval and modern is a different scheme, but it can carry over some of the same assumptions if it makes British rule the moment India supposedly became modern. <a href="https://www.loc.gov/item/05002068/">Read Mill’s volumes at the Library of Congress</a>.</p><p>“East” and “West” raise a related question: east or west of where? From India, much of the region often called the Middle East is to the west. In <em>Orientalism</em> (1978), Edward Said examined how British and French scholarship, literature and imperial institutions helped make “the Orient” into something Europe could speak for. His discussion centres particularly on European representations of the Arab and Islamic worlds. It gives us a question to bring to South Asian sources: when a writer calls an idea “Eastern”, which people, languages and arguments have vanished into the label? <a href="https://sites.evergreen.edu/politicalshakespeares/wp-content/uploads/sites/33/2014/12/Said_full.pdf#page=11">Read Said’s introduction</a>.</p><p>“Old” tells us that something has been around a long time; it gives no dates. “Ancient” can help a reader find their bearings, provided we say what place and centuries we mean. “Modern” can describe when an edition was published, but it tells us nothing about whether its ideas are better. We can date Ashoka’s inscriptions to the third century BCE without assigning everyone who lived then to the same kind of society. Romila Thapar, writing about early India, asks how people kept and used accounts of their past rather than judging them against a single model of historical writing. <a href="https://academic.oup.com/book/9284/chapter-abstract/156033672">Read Thapar on historical traditions in early India</a>.</p><p>This is what decolonising the names means here. Where we can, we name the place, dates and change we are discussing: the Mature Harappan phase, the reign of a particular ruler, or the publication of a critical edition. When a broad label helps, we explain what it covers. When an older source uses a label we would not use ourselves, we keep it visible as the author’s wording. A different label still needs good evidence, and an account written in India can also leave people out. We want readers to be able to ask whose history a name makes room for.</p><p>For examples of how historians read epics, oral accounts and colonial records, see <a href="/reading/#myth-memory-and-history">Myth, Memory and Historical Evidence</a> in the Reading Room.</p></section>'+
 '<h2>Read differences in their own terms</h2><p>When comparing accounts of the same story, we say which versions we mean. A work may preserve several answers to a question about religion, caste or gender. A later commentary can be important evidence for how a passage was read without telling us what its earliest audience understood. An essay can take a position; the references should still let the reader check the evidence and see where interpretation begins.</p>'+
 "<section id=\"caste-and-gender\"><h2>Reading Rules Alongside the People They Governed</h2><p>At Mahad, Dalit organisers challenged who could draw water and who could declare a neighbour’s touch polluting. In the dice hall, Draupadi asks what gave a man the power to stake her in a game. Their questions belong alongside the rules. In a legal treatise, a rule tells us what its author wanted to happen. To learn who could enforce it or resist it, we need to follow the people who lived with it.</p><p>Read <a href=\"/essays/what-manu-made-sacred/\">Why Ambedkar and His Allies Burned the Manusmṛti</a> and <a href=\"/essays/draupadi-dice-hall/\">Draupadi’s Question to the Assembly</a>.</p></section>"+
 '<h2 id="rights">Rights and reuse</h2><p>The original site code is MIT licensed. This does not license republication of the essays, editorial copy or illustrations. Third-party material retains its own rights. Editorial illustrations, including generated images, should not be taken as photographs of specific archaeological finds.</p>'+
 '<p>See <a href="/corrections/">Corrections</a> if you find a mistake in a passage, a reference or a date.</p>', 'editorial');
infoPage('Corrections','How to flag errors in the essays, dates, translations and references.',
 '<h2 id="report">Report a correction</h2><p>Open the <a href="/feedback/">feedback form</a> and choose Correction. Include the link to the essay, the sentence or citation in question, and a source we can check. If the issue turns on a translation, give the edition and the verse or page. Please leave out personal details or unpublished material that we do not need to review the correction.</p>'+
 '<h2>How we handle corrections</h2><p>We check the passage against the cited text or record. Where sources disagree, we can add the disagreement to the essay rather than presenting one reading as settled. A change that materially affects an argument should carry a dated note on the essay explaining what changed. Ordinary spelling and link repairs do not need a notice.</p>'+
 '<p>For a display problem or a broken feature, use the <a href="/feedback/">feedback form</a>. For our approach to evidence, see <a href="/editorial/">Editorial Standard and Sources</a>.</p>', 'corrections');
infoPage('Support','Help keep Many Beginnings readable, well sourced and free to read.',
 '<h2>Help with the work</h2><p>Suggest an edition we have missed, point us to a source we could make easier to find, or tell us where a page is difficult to read. We are also interested in hearing from people who can read a passage in the original language or check a translation.</p>'+
 '<ul><li><a href="mailto:hello@impactmojo.in?subject=Many%20Beginnings%20support">Write to us</a> about helping out, collaborating or reporting an accessibility problem.</li><li>For a display problem, include the page, your browser and the device you were using.</li><li>To flag a factual error or a problem with a citation, use <a href="/corrections/">Corrections</a>.</li></ul>'+
 '<h2>Support ImpactMojo</h2><p>If you would like to support the publisher financially, see <a href="https://www.impactmojo.in/support">ImpactMojo’s support page</a>. Many Beginnings does not take payments on this site. Contributions do not influence what the notebook publishes.</p>', 'support');
const faqItems=[
 ['what','What is Many Beginnings?','<p><em>Many Beginnings</em> is a notebook of essays on philosophy, religion and history from around the world, published by <a href="https://www.impactmojo.in/">ImpactMojo</a>. It holds '+E.length+' essays under '+groups.length+' subjects. Each essay starts from something you can examine for yourself: a verse, an inscription, an object, a place or a person. <a href="/about/#whats-in-the-notebook">See what is in the notebook</a>.</p>'],
 ['india','Is it only about India?','<p>A large part of the notebook is about India’s own traditions of thought and belief. The rest is our study of philosophies and religions from elsewhere, which we read as Indians and from India. Often an essay asks where a question raised in another tradition meets one asked here. The notebook follows '+traditions.length+' traditions: '+andList(traditions.map(t=>'<a href="/traditions/'+t.id+'/">'+e(t.name)+'</a>'))+'.</p>'],
 ['background','Do I need to know the texts or philosophy already?','<p>You don’t need to have read the epics or studied philosophy. An essay might begin with a question Draupadi asks in the dice hall, or with an order Ashoka had carved into rock, and it gives you the passage so you can see what you make of it. <a href="/#start-here">Start Here</a> on the home page suggests a first few essays, and the <a href="/lexicon/">Lexicon</a> explains terms you meet on the way.</p>'],
 ['view','What point of view does the notebook take?','<p>We studied philosophy first, and it taught us to ask how we know what we think we know. We love the idea of India, and to us India is syncretism. We find communal hatred and xenophobia neither Indian nor logical, because they rest on untruths about our past and about who belongs here. An essay can take a position, and its references should still let you check the evidence and come to your own view.</p>'],
 ['myth','How do you treat myths, scripture and history?','<p>We use mythology for the stories a community tells and retells about gods, ancestors or the beginnings of the world. Calling a story a myth needn’t mean calling it a lie. History asks what we can establish about the past from the traces it left, and a story and an inscription answer different questions. <a href="/about/#how-we-read">Read how we read mythology, history and belief</a>.</p>'],
 ['sources','How do you choose and cite sources?','<p>Citations identify the edition, translator or study, and give a verse, chapter or page where the source allows. Where kinds of evidence disagree, or cannot settle a question, the essay says so. The <a href="/editorial/">Editorial Standard and Sources</a> sets out how we work, and the <a href="/reading/">Reading Room</a> groups books, articles and primary texts by subject.</p>'],
 ['listen','Can I listen to the essays?','<p>Recorded essays have a <strong>Listen</strong> panel below the illustration, with Indian English narration generated with Sarvam in two voices, Simran and Girish. An essay that has not been recorded yet says <em>Audio coming soon</em>.</p>'],
 ['pictures','Are the pictures photographs?','<p>The picture at the top of each essay is an editorial illustration, and many are generated images. They should not be taken as photographs of particular objects or archaeological finds. The diagrams inside an essay explain its argument.</p>'],
 ['mistake','I think I have found a mistake. What should I do?','<p>Open the <a href="/feedback/">feedback form</a> and choose Correction. Include the link to the essay, the sentence or citation in question, and a source we can check. <a href="/corrections/">Corrections</a> explains how we check and record changes.</p>'],
 ['reuse','Can I share, quote or reuse an essay?','<p>You can link to any page and use the sharing buttons on each essay. The MIT licence covers the site’s code only, and does not grant permission to republish the essays, editorial copy or illustrations. To ask about reusing or translating material, write to <a href="mailto:hello@impactmojo.in">hello@impactmojo.in</a>. See <a href="/terms/">Terms of Use</a> and <a href="/editorial/#rights">Rights and Reuse</a>.</p>'],
 ['suggest','Can I suggest a topic or help with the work?','<p>Yes. Use the <a href="/feedback/">feedback form</a> to suggest an essay or a feature. We would also like to hear from people who can read a passage in the original language or check a translation. <a href="/support/">Support</a> lists the ways to help.</p>'],
 ['privacy','Does the site track me?','<p>There is no account and no advertising. We count page views with Cloudflare Web Analytics. Search, self-checks, your notes and your reading settings stay in your browser. <a href="/privacy/">Privacy</a> gives the details.</p>'],
 ['free','Does it cost anything?','<p>The notebook is free to read and takes no payments. If you would like to support the publisher, see <a href="https://www.impactmojo.in/support">ImpactMojo’s support page</a>. Contributions do not influence what the notebook publishes.</p>'],
 ['access','Can I change how the pages look?','<p>The Accessibility menu offers text-size controls, a dyslexia-friendly font, underlined links and reduced motion, and you can choose light or dark mode. These choices stay on your device. <a href="/accessibility/">Accessibility</a> explains how to report something you cannot use.</p>']
];
infoPage('Questions and Answers','Common questions about the notebook, its sources and how to use it.',
 '<nav class="faq-index" aria-label="Questions"><ul>'+faqItems.map(([id,q])=>'<li><a href="#'+id+'">'+e(q)+'</a></li>').join('')+'</ul></nav>'+faqItems.map(([id,q,a])=>'<section id="'+id+'"><h2>'+e(q)+'</h2>'+a+'</section>').join(''),'faq');
save('feedback',shell('Feedback | Many Beginnings','Suggest an essay or feature, or report a problem.', '<section class="container articleLayout"><article class="prose"><h1>Send Feedback</h1><p>'+feedback.intro+'</p>'+feedback.form(true)+'</article></section>','feedback'));
save('feedback/thanks',shell('Feedback Received | Many Beginnings','Thank you for writing to Many Beginnings.', '<section class="container articleLayout"><article class="prose"><h1>Thanks for Writing</h1><p>Your feedback has been submitted.</p><p><a href="/">Back to Many Beginnings</a></p></article></section>','feedback'));
const policyLinks='<p class="policy-links"><a href="/terms/">Terms of Use</a> · <a href="/privacy/">Privacy</a> · <a href="/accessibility/">Accessibility</a></p>';
infoPage('Terms of Use','The terms for reading, sharing and reusing Many Beginnings.',
 '<p>Last updated: 11 December 2026. Many Beginnings is a free editorial notebook published by ImpactMojo.</p>'+
 '<h2>Use and Reuse</h2><p>You can read the site, link to a page and use the built-in sharing tools. The MIT licence applies to the original site code only. It does not grant permission to republish the essays, editorial copy or illustrations. Third-party works keep their own rights, and nothing on this page limits rights you already have under applicable law. See <a href="/editorial/#rights">Rights and Reuse</a> for details.</p>'+
 '<h2>Sources and Corrections</h2><p>The essays are for reading, teaching and discussion. They are not legal, medical or financial advice. An essay’s interpretation may be disputed, and linked material may change or become unavailable. Our <a href="/editorial/">Editorial Standard and Sources</a> explains how we cite evidence. Please flag errors through <a href="/corrections/">Corrections</a>.</p>'+
 '<h2>Contact</h2><p>Write to <a href="mailto:hello@impactmojo.in?subject=Many%20Beginnings%20terms">hello@impactmojo.in</a> with a question about site terms or a request to reuse material.</p>'+policyLinks,
 'terms');
infoPage('Privacy','What the site and its host receive, and what stays in your browser.',
 '<p>Last updated: 13 December 2026. This notice covers Many Beginnings, published by ImpactMojo. It does not cover separate websites you visit from here.</p>'+
 '<h2>Reading, Searching and Using Self-Checks</h2><p>The site does not require an account or a payment. Search and self-checks run in your browser. We do not receive search terms or quiz answers from these features, and the site does not add advertising tags.'+(analytics.cloudflareBeaconToken?' We use Cloudflare Web Analytics on the main domain for page views, referral and performance counts. Nothing typed into your notes or chosen in a self-check is sent to it.':' No traffic analytics are enabled.')+'</p>'+
 '<h2>Preferences on Your Device</h2><p>Theme, text size and accessibility choices are saved in your browser’s local storage. They are not sent to us. Clear site data in your browser to remove them. Quiz choices are not saved by the site. If you write Cornell notes, your browser stores them on this site and device. We do not receive them or sync them. Use Download Notes for a copy before clearing site data. To move notes from the older address, use the <a href="/move-notes/">notes transfer page</a>.</p>'+
 '<h2>Applause</h2><p>If you applaud an essay, this browser keeps a random code for that essay. Netlify receives it when you press the button. We store a scrambled form of the code so this browser can count once and can undo its applause. The public total does not show who applauded. Private notes and highlights stay in your browser. If you rate an essay, Netlify receives the rating and a separate random code for that essay. A scrambled form of the code lets this browser change or clear its rating. Other readers see only the average and count.</p>'+
 '<h2 id="feedback">Feedback</h2><p>If you use the feedback form, Netlify stores the category, your message, an optional email address and the page that opened the form. The submission is available to the editors and sent to the editorial inbox when email notifications are enabled. We use it to review suggestions and problems and to reply if you give us an email address. Please don’t include passwords or other sensitive information.</p>'+
 '<h2>Hosting and External Services</h2><p>Netlify serves the notebook at manyroots.in. GitHub Pages may serve redirects for older links. Hosting providers may log IP addresses for security and operations. Read <a href="https://www.netlify.com/privacy/">Netlify’s Privacy Policy</a>, <a href="https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages">GitHub’s hosting notice</a> and <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub’s Privacy Statement</a>. If you choose a sharing link, the service opens with the essay link or proposed message. No social sharing service is contacted by those links until you choose one. Other external sites and services have their own privacy notices.</p>'+
 '<h2>If You Write to Us</h2><p>If you email us, we receive your address and what you send. We use it to answer you, investigate a correction or deal with the issue you raised. Please avoid sending sensitive or identifying details about someone else. To ask what we hold, request a correction or deletion, or raise a privacy concern, write to <a href="mailto:hello@impactmojo.in?subject=Many%20Beginnings%20privacy">hello@impactmojo.in</a>.</p>'+policyLinks,
 'privacy');
infoPage('Accessibility','Reading features and how to report something you cannot use.',
 '<p>Last updated: 11 December 2026. We aim to make the notebook usable on phones and computers, with a keyboard or assistive technology.</p>'+
 '<h2>Reading Options</h2><p>The Accessibility menu offers text-size controls, a dyslexia-friendly font, underlined links and reduced motion. You can choose light or dark mode or follow the device setting. These choices stay on your device.</p>'+
 '<h2>Diagrams and Navigation</h2><p>Essay diagrams have text labels and captions. The Reading Map offers linked reading questions and a list of connected essays on every screen. The visual map is followed by other ways to browse the same essays. Self-checks and the optional essay page controls can be used with a keyboard. Scroll view remains available. The timeline dates are also provided as text.</p>'+
 '<h2>Report a Barrier</h2><p>We have not completed a full accessibility audit. Linked PDFs, scans and other websites may have different accessibility features. If something here is hard to access, <a href="mailto:hello@impactmojo.in?subject=Many%20Beginnings%20accessibility">email hello@impactmojo.in</a> with the page URL, what happened and, if you can, your device, browser or assistive technology. You can ask for the material in another format.</p>'+policyLinks,
 'accessibility');
const atheismReading=new Set(['bhagat-singh-atheism','atheism-in-india','can-we-be-good-without-god','carvaka-lokayata','early-sceptics-king','indian-rationalists','ambedkar-and-periyar-on-conversion']);
const lexiconKeywords=new Map();for(const [id,title,,...slugs] of lexicon)for(const slug of slugs){const prior=lexiconKeywords.get(slug)||[];lexiconKeywords.set(slug,prior.concat([id.replaceAll('-',' '),title]));}
const search=E.map(x=>({title:x.title,url:link(x.slug),description:x.deck,aliases:[x.searchTerms||'',...(lexiconKeywords.get(x.slug)||[]),atheismReading.has(x.slug)?'atheism atheist atheists secular ethics non-belief rationalism freethought':''].join(' ').trim(),terms:[x.short,x.tag,x.recordedTitle||'',x.searchTerms||'',...x.body,...x.sources.map(([label])=>label)].join(' ').replace(/<[^>]+>/g,' ')})).concat([{title:'Listening notes',url:'/listening/',description:'Devdutt Pattanaik and Shuddhabrata Sengupta, with timestamps',terms:N.map(x=>x.slice(1,3).join(' ')).join(' ')},{title:'Decolonising the Names We Give the Past',url:'/editorial/#decolonising',description:'How the notebook handles period names and the ideas of East and West.',terms:'orientalism decolonizing colonial periodisation periodization ancient medieval modern old east west James Mill Edward Said Romila Thapar'},{title:'Editorial Standard and Sources',url:'/editorial/',description:'How the notebook uses evidence and cites sources',terms:'methods sources translations dates evidence rights reuse'},{title:'Corrections',url:'/corrections/',description:'Report a factual error or citation problem',terms:'correction fact-check error wrong reference translation'},{title:'Terms of Use',url:'/terms/',description:'Rights, reuse and editorial terms',terms:'terms licence licence copyright reuse'},{title:'Privacy',url:'/privacy/',description:'Local preferences and what the site and host receive',terms:'privacy data IP contact storage'},{title:'Accessibility',url:'/accessibility/',description:'Reading controls and reporting a barrier',terms:'accessibility keyboard screen reader readable'},{title:'Support',url:'/support/',description:'Reporting site problems and other ways to help',terms:'accessibility support contact volunteering funding'},{title:'Questions and Answers',url:'/faq/',description:'Common questions about the notebook, its sources and how to use it',terms:'faq questions help about audio listen pictures reuse privacy cost world philosophy'},{title:compareTitle,url:'/timeline/comparative/',description:'A comparative timeline of arguments about evidence in Nyāya, Buddhist logic and Mīmāṃsā.',terms:'atlas comparative timeline Nyaya Buddhist Logic Mimamsa perception inference testimony'},{title:'Reading room',url:'/reading/',description:'Books, articles and primary texts by subject',terms:readingThemes.flat(3).join(' ')}],atlasModel.routes.map(q=>({title:q.title,url:'/map/#'+q.id,description:q.intro,terms:(q.topic||'')+' '+q.stops.map(s=>A[s].title).join(' ')})),groups.map(([id,title,note])=>({title:titleText(title),url:subjectLink(id),description:note,terms:subjectInfo[id].intro.join(' ')})),traditions.map(t=>({title:t.name,url:traditionUrl(t.id),description:t.intro,terms:t.essays.filter(k=>A[k]).map(k=>A[k].title).join(' ')})));
fs.writeFileSync('docs/search-index.js','window.notebookIndex='+JSON.stringify(search.concat(guided.search,[{title:'Lexicon',url:'/lexicon/',description:'Look up terms from the essays',terms:'lexicon glossary dictionary definitions' }],lexicon.map(([id,title,description])=>({title,url:'/lexicon/#'+id,description,terms:id.replaceAll('-',' ')}))))+';');

fs.writeFileSync('docs/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+siteRoutes.sort().map(url=>'  <url><loc>'+url+'</loc></url>').join('\n')+'\n</urlset>\n');
fs.writeFileSync('docs/robots.txt','User-agent: *\nAllow: /\nSitemap: https://manyroots.in/sitemap.xml\n');

