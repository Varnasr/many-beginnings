const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..', 'docs');
const essays = require('../all-essays.cjs');
const extras = require('../essay-extras.json');
const marginalia = require('../essay-marginalia.json');
const analytics = require('../web-analytics.json');
const subjects = Object.keys(require('../subject-pages.json'));
const slugs=new Set(essays.map(e=>e.slug));
const traditions=require('../traditions.json').filter(t=>t.essays.some(k=>slugs.has(k)));
const { guides } = require('../guided-trails.cjs');
console.log('Validating build revision: ' + (process.env.COMMIT_REF || process.env.GITHUB_SHA || 'local checkout'));
const entries = ['trails', ...guides.map(t => 'trails/' + t.id), '', 'about', 'essays', 'map', 'reading', 'lexicon', 'timeline', 'timeline/comparative', 'listening', 'subjects', 'traditions', ...traditions.map(t=>'traditions/'+t.id), ...subjects.map(k => 'subjects/' + k),
  'editorial', 'corrections', 'support', 'faq', 'terms', 'privacy', 'accessibility', 'feedback', 'feedback/thanks', ...essays.map(e => 'essays/' + e.slug)];
assert.equal(new Set(entries).size, entries.length, 'Duplicate route');
for (const entry of entries) {
  const file = path.join(root, entry, 'index.html');
  const html = fs.readFileSync(file, 'utf8');
  const footer = html.match(/<footer\b[\s\S]*?<\/footer>/)?.[0];
  assert.ok(footer, 'Missing footer: ' + entry);
  const primary=html.match(/<nav aria-label="Primary">([\s\S]*?)<\/nav>/)?.[1]||'';
  assert.ok(primary.includes('lexicon/'), 'Missing Lexicon in primary navigation: '+entry);
  assert.match(primary, /href="[^"]*map\/">Atlas<\/a>/, 'Missing Atlas in primary navigation: '+entry);
  assert.doesNotMatch(primary, /href="[^"]*timeline\/">/, 'Timeline repeated in primary navigation: '+entry);


  assert.doesNotMatch(footer, /github\.com/i, 'Repository link in reader footer: ' + entry);
  for (const route of ['editorial', 'corrections', 'support', 'faq', 'terms', 'privacy', 'accessibility']) {
    const local = path.relative(path.dirname(file), path.join(root, route)).split(path.sep).join('/');
    assert.ok(footer.includes('href="' + (local.startsWith('..') ? '' : './') + local + '/"')
      || footer.includes('href="' + '../'.repeat(entry ? entry.split('/').length : 0) + route + '/"'),
    'Missing footer link to ' + route + ' on ' + entry);
  }
  for (const match of html.matchAll(/href="#((?:ref|cite)-\d+)"/g)) {
    assert.ok(html.includes('id="' + match[1] + '"'), 'Missing citation target ' + match[1] + ' on ' + entry);
  }
}
const atlasRoutes=['map','timeline','timeline/comparative'];
for(const entry of atlasRoutes){
 const html=fs.readFileSync(path.join(root,entry,'index.html'),'utf8');
 const nav=html.match(/<nav class="atlas-tabs"[^>]*>(.*?)<\/nav>/)?.[1]||'';
 const links=[...nav.matchAll(/href="([^"]+)"( aria-current="page")?/g)];
 assert.deepEqual(links.map(m=>new URL(m[1],'https://manyroots.in/'+entry+'/').pathname),atlasRoutes.map(r=>'/'+r+'/'));
 assert.equal(links.filter(m=>m[2]).length,1);
 assert.ok(links[atlasRoutes.indexOf(entry)][2],'Incorrect active atlas tab: '+entry);
 assert.equal(html.includes('class="knowledge-atlas"'),entry==='timeline/comparative');
}
const ui=fs.readFileSync(path.join(root,'ui.js'),'utf8');
assert.equal(ui.includes('static.cloudflareinsights.com/beacon.min.js'),Boolean(analytics.cloudflareBeaconToken),'Unexpected analytics state');
if(analytics.cloudflareBeaconToken)assert.ok(ui.includes('location.hostname!=='+JSON.stringify(analytics.hostname))&&ui.includes('s.type="module"'),'Analytics must be scoped to the configured domain');
const search = fs.readFileSync(path.join(root, 'search-index.js'), 'utf8');
for (const route of ['editorial', 'corrections', 'support', 'faq', 'terms', 'privacy', 'accessibility']) {
  assert.ok(search.includes('"url":"/' + route + '/"'), 'Missing search entry: ' + route);
}
assert.match(fs.readFileSync(path.join(root, 'corrections', 'index.html'), 'utf8'), /id="report"/);
const lexicon=require('../lexicon.json');
const lexPage=fs.readFileSync(path.join(root,'lexicon','index.html'),'utf8');
assert.ok(search.includes('"url":"/lexicon/"'),'Lexicon missing from site search');
assert.equal(new Set(lexicon.map(([id])=>id)).size,lexicon.length,'Duplicated Lexicon entry');
for(const [id,,, ...refs] of lexicon){
 assert.ok(lexPage.includes('id="'+id+'"')&&search.includes('"url":"/lexicon/#'+id+'"'),'Missing Lexicon anchor or search result: '+id);
 assert.ok(refs.every(slug=>slugs.has(slug)),'Unknown essay for Lexicon entry: '+id);
}
const art = require('../artwork.json');
const imagesSeen = new Set();
const artURL = entry => entry[0]+(entry[0].startsWith('art/')?'?v=folio-3':'');
function checkArtwork(entry, label) {
  assert.ok(entry?.length === 4 && entry[1].trim() && entry[2] > 0 && entry[3] > 0, 'Missing artwork metadata: ' + label);
  assert.ok(!imagesSeen.has(entry[0]), 'Artwork reused: ' + label);
  imagesSeen.add(entry[0]);
  const bytes=fs.readFileSync(path.join(root,entry[0]));
  assert.equal(bytes.toString('ascii',8,12),'WEBP','Expected WebP: '+label);
  assert.ok(bytes.length <= (entry[0].startsWith('art/') ? 100000 : 600000),'Artwork exceeds size budget: '+label);
}
const home = fs.readFileSync(path.join(root,'index.html'),'utf8');
for (const id of subjects) {
  checkArtwork(art.subjects[id],id);
  assert.ok(home.includes('src="./'+artURL(art.subjects[id])+'"'), 'Missing home artwork: '+id);
  assert.ok(home.includes('href="./subjects/'+id+'/"'), 'Missing home link: '+id);
  const page = fs.readFileSync(path.join(root,'subjects',id,'index.html'),'utf8');
  assert.ok(page.includes('src="../../'+artURL(art.subjects[id])+'"'), 'Missing subject artwork: '+id);
  assert.ok(page.includes('id="connections"') && page.includes('id="essays-in-this-subject"'), 'Incomplete subject page: '+id);
  assert.ok(search.includes('"url":"/subjects/'+id+'/"'), 'Missing subject search entry: '+id);
}
const traditionIndex=fs.readFileSync(path.join(root,'traditions','index.html'),'utf8');
for(const t of traditions){
  assert.ok(traditionIndex.includes('href="../traditions/'+t.id+'/"'));
  const html=fs.readFileSync(path.join(root,'traditions',t.id,'index.html'),'utf8');
  for(const slug of t.essays.filter(k=>slugs.has(k))) assert.ok(html.includes('href="../../essays/'+slug+'/"'), t.id+': '+slug);
}
for(const e of essays){
 const html=fs.readFileSync(path.join(root,'essays',e.slug,'index.html'),'utf8');
 checkArtwork(art.essays[e.slug],e.slug);
 const lede=html.indexOf('<p data-read-aloud');
 const highlights=html.indexOf('class="takeaways"');
 assert.ok(lede>=0, 'Missing opening paragraph: '+e.slug);
 assert.ok(extras[e.slug]&&highlights>lede&&html.includes('class="inbrief"'),'The essay should open with the lede, then retain its highlights: '+e.slug);
 const marks=e.body.flatMap(p=>[...p.matchAll(/<mark>[\s\S]*?<\/mark>/g)]).length;
 assert.ok(marks>=2&&marginalia[e.slug]?.length===marks,'Missing annotations: '+e.slug);
 assert.equal((html.match(/<mark data-mm=/g)||[]).length,marks,'Missing rendered annotation: '+e.slug);
 assert.ok(html.includes('essay-marginalia.js')&&html.includes('class="essay-diagram '),'Missing essay reader feature: '+e.slug);
 const pdf='notes/'+e.slug+'.pdf';
 const pdfBytes=fs.readFileSync(path.join(root,pdf));
 assert.ok(pdfBytes.subarray(0,5).toString()==='%PDF-'&&pdfBytes.length<150000,'Missing or oversized study PDF: '+e.slug);
 assert.ok(html.includes('href="../../'+pdf+'" download'),'Missing PDF link: '+e.slug);
 assert.ok(html.includes('data-essay-reader=')&&html.includes('data-applause'),'Reader controls missing: '+e.slug);
 assert.ok(html.includes('src="../../'+artURL(art.essays[e.slug])+'"') && html.includes('class="essay-lead-art"'), 'Missing essay artwork: '+e.slug);
 assert.equal((html.match(/class="everyday-example"/g)||[]).length,1,'Example missing or duplicated: '+e.slug);
 const quiz=html.split('id="self-check"')[1]?.split('class="refs"')[0]||'';
 assert.equal((quiz.match(/name="essay-check"/g)||[]).length,3,'Quiz must have three choices: '+e.slug);
 assert.equal((quiz.match(/quiz-feedback answer-correct/g)||[]).length,1,'Quiz correct option: '+e.slug);
}
// All four share buttons must agree, even without JavaScript.
const {summaryFor,messageFor}=require('../essay-sharing.cjs');
for (const essay of require('../all-essays.cjs')) {
 const route='essays/'+essay.slug+'/';
 const html=fs.readFileSync(path.join(root,route,'index.html'),'utf8');
 const expected=messageFor({essay,url:'https://manyroots.in/'+route});
 const whatsapps=[...html.matchAll(/href="https:\/\/wa\.me\/\?text=([^"]+)"/g)];
 assert.equal(whatsapps.length,4,'Four WhatsApp entry points: '+essay.slug);
 for(const [,payload] of whatsapps)assert.equal(decodeURIComponent(payload),expected,'Wrong WhatsApp copy: '+essay.slug);
 const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
 assert.ok(html.includes('class="inbrief-text">'+escape(summaryFor(essay))+'</p>'),'Share summary disagrees with In Brief: '+essay.slug);
 assert.ok(html.includes('data-copy="'+escape(expected)+'"'),'Copy summary disagrees with WhatsApp: '+essay.slug);
}
const guideHome=fs.readFileSync(path.join(root,'trails','index.html'),'utf8');
for (const t of guides) {
 const route='trails/'+t.id;
 assert.ok(home.includes('href="./'+route+'/"'), 'Missing homepage entry: '+route);
 assert.ok(guideHome.includes('href="../'+route+'/"'), 'Missing trail index entry: '+route);
 assert.ok(search.includes('"url":"/'+route+'/"'), 'Missing trail search entry: '+route);
 const html=fs.readFileSync(path.join(root,route,'index.html'),'utf8');
 const cover=require('../trail-artwork.json')[t.id];
 checkArtwork(cover,t.id+' trail');
 assert.ok(html.includes('src="../../'+cover[0]+'"')&&guideHome.includes('src="../'+cover[0]+'"'),'Trail cover missing from page or index');
 assert.ok(html.includes('/social/trail-'+t.id+'.jpg')&&fs.existsSync(path.join(root,'social','trail-'+t.id+'.jpg')),'Trail share preview missing');
 t.stops.forEach(([slug],i)=>{
   const id='stop-'+(i+1);
   assert.ok(html.includes('id="'+id+'"')&&html.includes('href="../../essays/'+slug+'/"'));
   const essay=fs.readFileSync(path.join(root,'essays',slug,'index.html'),'utf8');
   assert.ok(essay.includes('href="../../'+route+'/#'+id+'"'), 'Missing return to trail: '+slug);
   const next=t.stops[i+1]?.[0];
   if(next)assert.ok(essay.includes('href="../../essays/'+next+'/">Next:'), 'Missing next stop: '+slug);
 });
 const [extra,,anchor]=t.extra;
 const href='../../essays/'+extra+'/'+anchor;
 assert.ok(html.includes('href="'+href+'"'), `Missing guide link ${href} (guide: ${t.id})`);
 const target=fs.readFileSync(path.join(root,'essays',extra,'index.html'),'utf8');
 assert.ok(target.includes('id="'+anchor.slice(1)+'"'), `Missing guide anchor ${anchor} in essays/${extra}/index.html (guide: ${t.id})`);
}
console.log('Checked ' + guides.length + ' reading guide anchors.');
console.log('Checked ' + entries.length + ' routes, their footers, citation targets and reader-help search entries.');

// Search crawlers and social scrapers should read useful metadata without JS.
const origin='https://manyroots.in';
const sitemap=fs.readFileSync(path.join(root,'sitemap.xml'),'utf8');
assert.deepEqual(new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1])),new Set(entries.filter(e=>e!=='feedback/thanks').map(e=>origin+'/'+(e?e+'/':''))));
assert.match(fs.readFileSync(path.join(root,'robots.txt'),'utf8'),/Sitemap: https:\/\/manyroots\.in\/sitemap\.xml/);
for(const route of entries){
 const html=fs.readFileSync(path.join(root,route,'index.html'),'utf8');
 const url=origin+'/'+(route?route+'/':'');
 assert.ok(html.includes('rel="canonical" href="'+url+'"')&&html.includes('property="og:url" content="'+url+'"'),route+' has incorrect canonical or OG URL');
 const og=html.match(/property="og:image" content="https:\/\/manyroots\.in\/(social\/[a-z0-9-]+\.jpg)"/)?.[1];
 assert.ok(og,route+' has no social JPEG');
 if(fs.existsSync(path.join(root,'social')))assert.ok(fs.statSync(path.join(root,og)).size>1000,route+' has no rendered social JPEG');
 if(!route.startsWith('essays/'))continue;
 const jsonLD=JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1]);
 assert.equal(jsonLD['@type'],'Article');
 assert.equal(jsonLD.mainEntityOfPage,url);
 const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
 assert.equal(ids.length,new Set(ids).size,'Duplicate HTML id in '+route);
 const nav=html.match(/<nav class="essay-sections"[\s\S]*?<\/nav>/)[0];
 for(const [,id] of nav.matchAll(/href="#([^"]+)"/g))assert.ok(ids.includes(id),'Broken section link '+route+'#'+id);
 assert.ok(html.includes('data-copy=')&&html.includes(url),'Essay shares are missing '+url);
}

// The homepage gallery is an additional way in, not a second essay catalogue.
const galleryHome = fs.readFileSync(path.join(root,'index.html'),'utf8');
const galleryMeta = galleryHome.match(/<script type="application\/json">([^<]+)<\/script>/);
assert.ok(galleryMeta, 'Missing homepage Object Gallery');
const galleryEntries = JSON.parse(galleryMeta[1]);
assert.equal(galleryEntries.length, 7, 'Unexpected Object Gallery selection');
for (const entry of galleryEntries) {
  const slug = entry.url.match(/^\/essays\/([^/]+)\/$/)?.[1];
  assert.ok(slugs.has(slug), 'Gallery link does not lead to a published essay: ' + entry.url);
  assert.equal(entry.title, essays.find(essay => essay.slug === slug).title);
  assert.ok(entry.art[1] && fs.existsSync(path.join(root,entry.art[0])), 'Missing gallery art or alt text: ' + slug);
}
for (const marker of ['id="start-here"', 'id="notebook"', 'id="about-the-notebook"', 'data-featured', 'id="searchDialog"', 'guided-home', 'traditions-strip']) {
  assert.ok(galleryHome.includes(marker), 'Homepage lost entry point: ' + marker);
}

const timeline = fs.readFileSync(path.join(root,'timeline','index.html'),'utf8');
for (const id of ['tl-0','tl-1','tl-2','tl-3','tl-4','tl-5']) assert.ok(timeline.includes('id="'+id+'"'), 'Existing timeline anchor was dropped: '+id);
for (const [,,, , , , source, , slug] of require('../timeline-additions.cjs')) {
  assert.ok(slugs.has(slug), 'Unknown essay linked from timeline: '+slug);
  assert.match(source, /^https:\/\//, 'Timeline source needs a public HTTPS URL');
}
assert.ok(timeline.includes('aria-label="Reading Guides">Guides'), 'Reading Guides missing from primary navigation');

for (const essay of essays.filter(x=>x.depthRevision)) {
  const page = fs.readFileSync(path.join(root,'essays',essay.slug,'index.html'),'utf8');
  const hosted = require('../narration-assets/hosted.json');
  const oldVoice = ['female','male'].some(voice=>{
    const file=essay.slug+'-'+voice+'.mp3';
    return fs.existsSync(path.join(root,'audio',file)) || (hosted[file] && hosted[file].textRevision!==essay.depthRevision);
  });
  assert.equal(page.includes('class="audio-edition"'), oldVoice, 'Recording note must only accompany a playable earlier recording: '+essay.slug);
}

const feedbackPage = fs.readFileSync(path.join(root,'feedback','index.html'),'utf8');
assert.match(feedbackPage, /name="notebook-feedback" method="POST"[^>]+data-netlify="true" netlify-honeypot="website"/);
assert.match(home, /href=".\/feedback\/" data-feedback-open/);
assert.ok(!home.includes('data-netlify="true"'), 'Keep exactly one build-time registration for feedback');

const waHref=(html)=>html.match(/class="feedback-tab whatsapp-tab" href="([^"]+)"/)?.[1];
const homepageShare=new URL(waHref(home));
assert.equal(homepageShare.origin,'https://wa.me');
assert.match(homepageShare.searchParams.get('text'),/^What did Rama eat in the forest\?.*Many Beginnings.*\n\nhttps:\/\/manyroots\.in\/$/);
for(const essay of essays){
 const page=fs.readFileSync(path.join(root,'essays',essay.slug,'index.html'),'utf8');
 const share=new URL(waHref(page));
 const message=share.searchParams.get('text');
 assert.equal(share.origin,'https://wa.me');
 assert.equal(message,messageFor({essay,url:'https://manyroots.in/essays/'+essay.slug+'/'}),'Floating WhatsApp message differs from the essay summary: '+essay.slug);
 assert.ok(message.endsWith('\n\nhttps://manyroots.in/essays/'+essay.slug+'/'),'WhatsApp message URL does not point to the essay: '+essay.slug);
}
assert.ok(!waHref(feedbackPage),'No floating sharing controls on feedback page');
for(const term of ['dragon','leviathan','griffin','wheel-of-time','x-chromosome','y-chromosome','zoroastrianism'])assert.ok(lexPage.includes('id="'+term+'"'),'Lexicon lookup missing: '+term);

const {questions}=require('../reading-map.cjs');
const mapPage=fs.readFileSync(path.join(root,'map','index.html'),'utf8');
const searchJs=fs.readFileSync(path.join(root,'search-index.js'),'utf8');
assert.ok(home.includes('href="./map/#start-with-a-question"'),'Homepage must retain the question entry');
assert.equal((mapPage.match(/class="atlas" id="essay-network"/g)||[]).length,1,'One visual map with legacy anchor');
assert.doesNotMatch(mapPage,/class="net-nodes"|Open the Full Essay Network|class="metro-map"/,'Do not publish competing maps');
assert.match(mapPage,/data-line="school-nyaya" data-view="school"/);
assert.match(mapPage,/id="reading-routes"/);
assert.match(mapPage,/href="\.\.\/trails\/"/);
assert.ok(searchJs.includes('/map/#school-nyaya'),'School lens must appear in site search');
const directoryIds=[...mapPage.matchAll(/ data-stop-record="([^"]+)"/g)].map(m=>m[1]);
assert.equal(directoryIds.length,essays.length,'One canonical stop per essay');
assert.equal(new Set(directoryIds).size,essays.length,'No duplicate canonical stops');
for(const essay of essays){
 assert.ok(directoryIds.includes(essay.slug),'Lost essay stop: '+essay.slug);
 assert.ok(mapPage.includes('href="#stop-'+essay.slug+'"'),'Essay unreachable from the map: '+essay.slug);
 assert.ok(mapPage.includes('href="../essays/'+essay.slug+'/"'),'Invalid essay link: '+essay.slug);
}
for(const {id,stops} of questions){
 assert.ok(mapPage.includes('data-line="'+id+'" data-view="question"'),'Missing question line: '+id);
 assert.ok(searchJs.includes('/map/#'+id),'Reading question absent from search: '+id);
 for(const [slug,,comment,label,source] of stops){
  const stop=mapPage.match(new RegExp('<details id="stop-'+slug+'"[\\s\\S]*?</details>'))?.[0];
  assert.ok(slugs.has(slug)&&stop&&stop.includes('href="../essays/'+slug+'/"'),'Invalid question essay: '+slug);
  assert.ok(comment&&label&&new URL(source).protocol==='https:','Missing editorial source: '+slug);
  assert.ok(stop.includes('href="'+source.replaceAll('&','&amp;')+'"'),'Source markup missing: '+slug);
 }
}
for(const key of ['documented','open','editorial'])assert.ok(mapPage.includes('data-kind="'+key+'"'),'Unreadable connection type: '+key);
for(const [from,to] of Object.entries(require('../unified-map-data.cjs').model({E:essays,groups:[]}).legacy)){
 assert.ok(mapPage.includes('id="'+from+'" data-jump-to="connection-'+to+'"')&&mapPage.includes('id="connection-'+to+'"'),'Lost prior interchange link: '+from);
}
