const fs=require('node:fs'), path=require('node:path');
const E=require('./essays.json'), N=require('./listening-notes.json');
const A=Object.fromEntries(E.map(x=>[x.slug,x]));
const themes=['Reading the past','Gender, caste & power','History & myth','Buddhism & practice','Ways of knowing','Origins','Religion and public life','Death and liberation'];
const desc=['Archaeology, ancient DNA and ways of reading historical sources.','Marriage, kinship, work and the authority to make rules.','Epics and the people who tell them.','Chanting and reading the Lotus Sutra.','Perception, inference and testimony.','Creation in the Ṛgveda and the Dao De Jing.','Readings on religious kinship, communalism and political identity.','Rebirth, liberation and what different traditions mean by a self.'];
const e=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const link=(slug)=>'/essays/'+slug+'/';
const mark='<img class="notebook-mark" src="/favicon-32.png" width="32" height="32" alt="">';
const shell=(title,description,body,active='')=>'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="'+e(description)+'"><title>'+e(title)+'</title><script>try{const t=localStorage.getItem("mb-theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch{}</script><link rel="icon" href="/favicon-32.png" sizes="32x32"><link rel="apple-touch-icon" href="/touch-icon.png" sizes="180x180"><link rel="stylesheet" href="/style.css?v=pro-1"><script defer src="/ui.js"></script></head><body class="page-'+active+'"><a class="skip" href="#main">Skip to content</a><header class="header"><div class="container head"><a class="brand" href="/" aria-label="Many Beginnings home">'+mark+'<span>Many Beginnings</span></a><nav aria-label="Primary"><a '+(active==='essays'?'aria-current="page" ':'')+'href="/essays/">Essays</a><a href="/map/">Reading map</a><a '+(active==='listen'?'aria-current="page" ':'')+'href="/reading/">Reading room</a></nav><div class="tools"><button class="searchOpen" type="button" aria-haspopup="dialog">Search <kbd>⌘ K</kbd></button><label class="themeLabel"><span class="sr">Colour theme</span><select id="theme" aria-label="Colour theme"><option value="device">Device</option><option value="light">Light</option><option value="dark">Dark</option></select></label></div></div></header><main id="main">'+body+'</main><footer class="footer"><div class="container foot-grid"><div class="foot-brand"><span>'+mark+' Many Beginnings</span><p>A notebook on history, religion and philosophy, published by <a href="https://www.impactmojo.in/">ImpactMojo</a>.</p></div><nav class="foot-col" aria-label="Read"><h2>Read</h2><a href="/essays/">Essays</a><a href="/map/">Reading map</a><a href="/timeline/">Timeline</a><a href="/reading/">Reading room</a></nav><nav class="foot-col" aria-label="About"><h2>About</h2><a href="/about/">About the notebook</a><a href="https://github.com/Varnasr/many-beginnings/blob/main/SUPPORT.md">Corrections and support</a><a href="https://github.com/Varnasr/many-beginnings/blob/main/CONTRIBUTING.md">Editorial standard</a><a href="https://github.com/Varnasr/many-beginnings">Source on GitHub</a></nav><div class="foot-col foot-also"><h2>Also from ImpactMojo</h2><a href="https://offtheroll.in/">Off the Roll <small>Electors removed from the rolls, state by state</small></a><a href="https://delimit.in/">House of the People <small>Who gets India\u2019s seats in Parliament</small></a><a href="https://www.impactmojo.in/">ImpactMojo <small>Free learning for social and development-sector workers</small></a></div></div><div class="container foot-legal"><p>Site code under the MIT licence. Essays, editorial copy and imagery are not licensed for republication; quoted works keep their own rights. See <a href="https://github.com/Varnasr/many-beginnings/blob/main/CONTENT-RIGHTS.md">content rights</a>.</p><p>Found an error? <a href="https://github.com/Varnasr/many-beginnings/issues/new/choose">Report a correction</a>.</p></div></footer><dialog id="searchDialog"><form method="dialog"><button aria-label="Close search">Close</button></form><label for="q">Search essays and sources</label><input id="q" type="search" placeholder="Try Karna, Dholavira or Hume"><div id="results" aria-live="polite"></div></dialog></body></html>';
const entry=(x)=>'<li><a href="'+link(x.slug)+'"><span>'+e(x.title)+'</span><small>'+e(x.deck)+'</small></a></li>';
const listing=()=>themes.map((t,i)=>'<section class="shelf band'+i+'" id="theme-'+i+'"><header><h2>'+e(t)+'</h2><p>'+desc[i]+'</p></header><ul>'+E.filter(x=>x.tag===t).map(entry).join('')+'</ul></section>').join('');
function save(dir,html){
 const p=path.join('docs',dir), base=dir ? '../'.repeat(dir.split('/').length) : './';
 fs.mkdirSync(p,{recursive:true});
 fs.writeFileSync(path.join(p,'index.html'),html.replace(/((?:href|src)=")\/(?=[^/"]|")/g,'$1'+base));
}

const groups=[
 ['customs','Objects and customs','A bangle, a meal and the authority behind a household rule.',['bangle','food-boundaries','caste-and-cosmic-body','authority']],
 ['past','Evidence of the past','A city, a burial and the problem of reading an old text as historical evidence.',['harappan-city','ancestry','indus-signs','harappans-and-indo-aryans','vedic-evidence','historian-frame','texts-in-context','beyond-the-sanskrit-epics','ashoka-after-kalinga']],
 ['epics','Epics and origins','A promise in the Mahābhārata, different tellings of the Rāma story and accounts of how a world begins.',['karna-debt','draupadi-dice-hall','many-ramayanas','sita-two-ordeals','itihasa','origins']],
 ['thought','Practice and knowledge','From chanting the Lotus Sutra to asking what can count as evidence.',['nichiren','pramana','self']],
 ['religion','Religion and public life','Read across religions and ask how a tradition is made into a test of belonging.',['mary-in-two-scriptures','sanatan-dharma','the-name-hinduism','justice-after-death','what-you-leave-in-the-field']],
 ['liberation','Death and liberation','Rebirth, nirvāṇa, mokṣa and the aims of a life.',['death-and-rebirth','nirvana-and-emptiness','brahman-and-vedanta','four-aims']]
];
const intro='<p>Philosophy was my first degree. It taught me how to think.</p><p>I love the idea of India, and to me India is syncretism. I find communal hatred and xenophobia neither Indian nor logical. They rest on untruths about our past and about who belongs here.</p><p>I started Many Beginnings because I believe one way back to the India we know and love is to engage honestly with scripture, history and philosophy, including what they have to tell us about caste and religion.</p>';
const cover='<section class="notebook-entrance" aria-labelledby="site-title"><figure class="notebook-still"><img src="/leaf-manuscript.webp" alt="A stack of long palm leaves bound with cotton cord." width="1440" height="960" fetchpriority="high"></figure><div class="notebook-intro"><p class="notebook-eyebrow">A notebook on history, religion and philosophy</p><h1 id="site-title">Many<br> Beginnings</h1>'+intro+'<nav class="notebook-actions" aria-label="Start reading"><a href="#notebook">Browse all '+E.length+' essays</a><a href="/map/">Reading map</a></nav></div></section>';
const fgroup=s=>{for(const g of groups)if(g[3].includes(s))return g[1];return ''};
const fdata=groups.flatMap(g=>g[3]).map(s=>({u:link(s),t:A[s].title,d:A[s].deck||'',g:fgroup(s)}));
const fday=Math.floor((Date.now()+19800000)/864e5)%fdata.length, f0=fdata[fday];
const featured='<section class="featured container" aria-labelledby="featured-label" data-featured><div class="featured-head"><h2 id="featured-label">Essay of the day</h2><div class="featured-ctl"><button type="button" data-f="-1" aria-label="Previous essay">\u2190</button><button type="button" data-f="1" aria-label="Next essay">\u2192</button></div></div><a class="featured-card" href="'+f0.u+'"><span class="featured-tag">'+e(f0.g)+'</span><strong>'+e(f0.t)+'</strong><span class="featured-deck">'+e(f0.d)+'</span><span class="featured-go">Read the essay \u2192</span></a><script>window.featuredEssays='+JSON.stringify(fdata).replace(/</g,'\\u003c')+';window.featuredStart='+fday+';</script></section>';
const inlinePlate={
 customs:['leaf-traces.webp','A fragment of pottery, a broken bangle and grains of rice laid on blue cloth.'],
 liberation:['leaf-thought.webp','A trace of smoke from a clay lamp next to a bowl of water.']
};
const index='<section class="notebook-index container" id="notebook"><header><h2>In the Notebook</h2><nav aria-label="Notebook subjects">'+groups.map(([id,title])=>'<a href="#'+id+'">'+e(title)+'</a>').join('')+'</nav></header>'+groups.map(([id,title,note,items])=>{const plate=inlinePlate[id];return '<section class="notebook-section'+(plate?' has-plate':'')+'" id="'+id+'" aria-labelledby="'+id+'-title"><header><h3 id="'+id+'-title">'+e(title)+'</h3><p>'+e(note)+'</p>'+(plate?'<figure class="notebook-plate"><img src="/'+plate[0]+'" alt="'+e(plate[1])+'" loading="lazy" width="1440" height="960"></figure>':'')+'</header><ul>'+items.map(s=>'<li><a href="'+link(s)+'"><strong>'+e(A[s].title)+'</strong><small>'+e(A[s].deck)+'</small></a></li>').join('')+'</ul></section>'}).join('')+'</section>';
const more='<section class="notebook-more"><div class="container"><div><h2>Keep Reading</h2><p>The map links essays that take up the same question. The reading room lists the texts and books behind them.</p></div><a href="/map/">See the reading map</a><a href="/timeline/">Explore the timeline</a><a href="/reading/">Visit the reading room</a></div></section>';
save('',shell('Many Beginnings | History, Religion and Philosophy','A notebook by ImpactMojo on Indian history, religion, philosophy, caste and gender, with essays and a reading map.',cover+featured+index+more,'home'));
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
 ['Harappans, migration and language','Read the Indus signs alongside archaeology, the Rakhigarhi genome and Indo-Aryan linguistic history.',['indus-signs','harappans-and-indo-aryans','ancestry','harappan-city']],
 ['Outside the epics','From a Buddhist nun and a Tamil poem to Ashoka’s edicts and the history of a religious name.',['beyond-the-sanskrit-epics','ashoka-after-kalinga','the-name-hinduism','sanatan-dharma']]
];
save('map',shell('Reading map | Many Beginnings','Eight routes through the essays, from Hindu texts to questions about death and justice across religions.','<section class="container index inner"><header class="sectionTop"><h1>Reading map</h1><p>Eleven routes through the essays. Pick a subject or start with a single piece.</p></header><div class="trails">'+trails.map(t=>trail(...t)).join('')+'</div></section>'));
const dates=[
 ['c. 2600–1900 BCE','Archaeology','The Mature Harappan phase','This dates a phase of urban settlement and material remains. It does not identify the language of the signs or the ancestry of every resident.',link('indus-signs'),'Read about the signs'],
 ['Second millennium BCE','Estimated oral composition','The older layers of the Ṛgveda','Dating rests on language, comparison and the world described in the hymns. The range is approximate and does not date a surviving written copy.','https://academic.oup.com/book/33632','Jamison and Brereton’s introduction'],
 ['Third century BCE','Dated inscriptions','Ashoka’s edicts','Royal orders and statements on stone give us a historical anchor. What the king recorded still needs to be distinguished from what officials and subjects did.',link('ashoka-after-kalinga'),'Read the Kalinga edicts'],
 ['Late first millennium BCE into the early centuries CE','Estimated textual growth','The Sanskrit epics','Scholars assign different dates to different layers. An estimate for composition or redaction does not date the war in the Mahābhārata or the events in the Rāmāyaṇa.',link('draupadi-dice-hall'),'Read the Mahābhārata case'],
 ['First millennium CE and later','Multiple textual histories','The Purāṇas','Materials accumulated and changed at different times. Give the work, passage and edition before assigning a date; there is no single date for the Purāṇas.','https://wellcomecollection.org/works/xxpyb8ed','Rocher’s study of the Purāṇas'],
 ['1966 CE','Modern editorial publication','The Mahābhārata Critical Edition','The Bhandarkar Oriental Research Institute completed an edition assembled from many manuscript witnesses. This securely dated editorial act is a different event from composition or transmission.','https://bori.ac.in/department/mahabharata/','BORI’s project record']
];
const chron='<section class="container index inner"><div class="sectionTop"><h1>Dates and the Evidence for Them</h1><p>A city layer, the composition of a hymn, a surviving copy and the year a critical edition came out are different kinds of dates. This timeline keeps them apart.</p></div><ol class="chronology">'+dates.map(([d,k,t,n,url,l])=>'<li><header><p>'+e(k)+'</p><strong>'+e(d)+'</strong></header><div><h2>'+e(t)+'</h2><p>'+e(n)+'</p><a href="'+url+'">'+e(l)+'</a></div></li>').join('')+'</ol><div class="sectionTop"><h2>Put the dates to work</h2><p><a href="'+link('harappans-and-indo-aryans')+'">Harappans, languages and ancestry</a> · <a href="'+link('sita-two-ordeals')+'">Sita’s two ordeals</a> · <a href="'+link('beyond-the-sanskrit-epics')+'">Evidence beyond the epics</a></p></div></section>';
save('timeline',shell('Dates and the Evidence for Them | Many Beginnings','A chronology distinguishing archaeology, estimates for textual layers, inscriptions and scholarly editions.',chron));
const [peopling,indus,migration,vedic]=require('./reading-sources.json').map(x=>x[1]);
const bib=(author,title,url)=>[author,title,url];
const broad=peopling[4];
const oldIndia=bib('Upinder Singh','A History of Ancient and Early Medieval India','https://www.pearsoned.co.in/prc/book/upinder-singh-a-history-ancient-medieval-india-from-stone-age-12th-century-1e-1/9788131716779');
const readingThemes=[
 ['early-india','Early India and the Deccan',[
  [broad[0],'Early India: From the Origins to AD 1300, pp. 69–88 and 98–136',broad[2]],oldIndia,
  bib('Nayanjot Lahiri','Ashoka in Ancient India','https://www.jstor.org/stable/j.ctvjk2w8j'),
  bib('Romila Thapar','A translation of the edicts of Aśoka','https://projects.mcah.columbia.edu/indianart/pdf/asoka_thapar.pdf'),
  bib('Manu S. Pillai','The Ivory Throne; Rebel Sultans; Gods, Guns & Missionaries (editions and discussion)',link('historian-frame')),
  [indus[2][0],'Ancient India, pp. 20–27 and 33–78',indus[2][2]],
  [indus[3][0],'India’s Ancient Past, pp. 74–93 and the early and later Vedic chapters',indus[3][2]],
  indus[4]
 ]],
 ['indus','The Indus Cities and Their Signs',[indus[0],...indus.slice(7),...A['indus-signs'].sources.filter(([label])=>label.includes('Rao')||label.includes('Farmer')).map(([label,url])=>['',label,url])]],
 ['ancestry','Migration, Language and Ancient DNA',[
  migration[3],migration[2],migration[1],migration[0],migration[5],peopling[3],peopling[5],peopling[6],...peopling.slice(0,3),
  bib('Stephanie W. Jamison and Joel P. Brereton','The Rigveda: historical context','https://academic.oup.com/book/33632/chapter-abstract/288152818')
 ]],
 ['scripture','Vedic and Hindu Texts',[
  bib('Stephanie W. Jamison and Joel P. Brereton','The Rigveda: The Earliest Religious Poetry of India','https://academic.oup.com/book/33632'),
  vedic[1],
  bib('Bhagavad Gītā, the Ṛgveda and the Bhāgavata Purāṇa','Selected passages and editions',link('texts-in-context')),
  bib('Central Hindu College','Sanâtana Dharma (Benares, 1903)','https://books.google.com/books/about/San%C3%A2tana_Dharma.html?id=iDBMAAAAIAAJ'),
  bib('Vātsyāyana','Kāmasūtra 1.2: dharma, artha and kāma',link('four-aims'))
 ]],
 ['gender-caste','Caste, Gender and the Household',[
  vedic[0],bib('Kumkum Roy (ed.)','Women in Early Indian Societies','https://wellcomecollection.org/works/nss67rq6'),
  ...indus.slice(5,7),
  bib('B. R. Ambedkar','Annihilation of Caste and Castes in India: editions and passages',link('authority')),
  bib('Devdutt Pattanaik','Shikhandi and Pashu','https://devdutt.com/category/content/books/')
 ]],
 ['epics','Epics, Myth and Retellings',[
  bib('Paula Richman (ed.)','Many Ramayanas: The Diversity of a Narrative Tradition in South Asia','https://www.ucpress.edu/books/many-ramayanas/epub-pdf'),
  bib('Bhandarkar Oriental Research Institute','The Mahābhārata Critical Edition: an account of the edition','https://bori.ac.in/department/mahabharata/'),
  bib('Devdutt Pattanaik','Jaya; Sita; My Gita; Olympus','https://www.penguin.co.in/book_author/devdutt-patnaik/'),
  bib('Devdutt Pattanaik','Myth = Mithya','https://www.penguin.co.in/book/myth-mithya/'),
  bib('Amruta Patil and Devdutt Pattanaik','Aranyaka: Book of the Forest','https://www.penguin.co.in/book_author/devdutt-patnaik/')
 ]],
 ['practice','Buddhist, Jain and Vedānta Traditions',[
  bib('Nichiren and the Lotus Sutra','On Attaining Buddhahood and chapters 2 and 16 of the Lotus Sutra',link('nichiren')),
  bib('Pūjyapāda (commentary)','Tattvārtha Sūtra, chapter 10 on liberation','https://www.wisdomlib.org/jainism/book/tattvartha-sutra-with-commentary/d/doc1084940.html'),
  bib('Nāgārjuna','Mūlamadhyamakakārikā, chapter 24, translated by Jay Garfield','https://academic.oup.com/book/50348/chapter-abstract/422714085'),
  bib('The Chāndogya Upaniṣad, Śaṅkara and Madhva','Text and commentaries on the self and brahman',link('brahman-and-vedanta'))
 ]],
 ['comparative','Scriptures in Conversation',[
  bib('The Qur’an and the Gospel of Luke','The accounts of Mary, with passage references',link('mary-in-two-scriptures')),
  bib('The Torah, the Qur’an and the Guru Granth Sahib','Passages on harvest, earning and giving',link('what-you-leave-in-the-field')),
  bib('The Hadhokht Nask and the Bundahišn','Zoroastrian texts on the soul after death and the renovation of the world',link('justice-after-death')),
  bib('Devdutt Pattanaik','Eden','https://www.penguin.co.in/book/eden/')
 ]]
];
const subjectNav='<nav aria-label="Reading subjects"><ul>'+readingThemes.map(([id,title])=>'<li><a href="#'+id+'">'+e(title)+'</a></li>').join('')+'</ul></nav>';
const readingList=readingThemes.map(([id,title,items])=>'<section class="reading-subject" id="'+id+'"><h2>'+e(title)+'</h2><ul class="bibliography">'+items.map(([author,title,url])=>'<li><a href="'+e(url)+'">'+e(title)+'</a>'+(author?'<span>'+e(author)+'</span>':'')+'</li>').join('')+'</ul></section>').join('');
save('reading',shell('Reading Room | Many Beginnings','Books, articles and primary texts arranged by subject.', '<section class="container articleLayout"><article class="prose reading-room"><h1>Reading Room</h1><p class="deck">Books, articles and primary texts behind the notebook, arranged by subject.</p><div class="reading-jump">'+subjectNav+'</div>'+readingList+'</article><aside class="rail"><p class="eyebrow">On this page</p>'+subjectNav+'<p><a href="/map/">Reading map</a></p><p><a href="/timeline/">Historical timeline</a></p></aside></section>','reading'));
save('essays',shell('Essay index | Many Beginnings','Browse all essays by theme.', '<section class="container index inner"><div class="sectionTop"><h1>Essays</h1><p>Browse by subject. Each essay links to its sources and to related pieces.</p></div>'+listing()+'</section>','essays'));
const citations=/\[(\d+(?:\s*[,–-]\s*\d+)*)\]/g;
function noteNumbers(group){
 return group.split(',').flatMap(segment=>{
   const [start,end]=segment.trim().split(/[–-]/).map(Number);
   return end&&end>=start?Array.from({length:end-start+1},(_,i)=>start+i):[start];
 });
}
function articleBody(x){
 const seen=new Set();
 return x.body.map((t,j)=>{
   if(t.startsWith('## '))return '<h2>'+e(t.slice(3))+'</h2>';
   return '<p'+(x.slug==='karna-debt'&&j===1?' id="the-gift"':'')+'>'+t.replace(/\s*\[(\d+(?:\s*[,–-]\s*\d+)*)\]/g,(_,group)=>'<sup class="cite">'+noteNumbers(group).map(n=>{
     if(!x.sources[n-1])throw Error(x.slug+' missing source '+n);
     const first=!seen.has(n);seen.add(n);
     return '<a '+(first?'id="cite-'+n+'" ':'')+'href="#ref-'+n+'" aria-label="Source '+n+'">'+n+'</a>';
   }).join(', ')+'</sup>')+'</p>';
 }).join('');
}
function articleSources(x){
 const numbers=new Set(x.body.flatMap(t=>[...t.matchAll(citations)].flatMap(m=>noteNumbers(m[1])))), list=numbers.size?'ol':'ul';
 return '<section class="refs"><h2>'+(numbers.size?'Notes and sources':'Sources and further reading')+'</h2><'+list+'>'+x.sources.map(([label,url],i)=>'<li id="ref-'+(i+1)+'"><a href="'+e(url)+'">'+e(label)+'</a>'+(numbers.has(i+1)?' <a class="cite-return" href="#cite-'+(i+1)+'" aria-label="Return to first mention of source '+(i+1)+'">Return to text</a>':'')+'</li>').join('')+'</'+list+'></section>';
}
for(const x of E){const i=themes.indexOf(x.tag);const backlinks=E.filter(y=>y.links.includes(x.slug)&&!x.links.includes(y.slug));save('essays/'+x.slug,shell(x.title+' | Many Beginnings',x.deck,'<section class="container articleLayout"><article class="prose"><a class="back" href="/essays/#theme-'+i+'">Essay index / '+e(x.tag)+'</a><h1>'+e(x.title)+'</h1><p class="deck">'+e(x.deck)+'</p><p class="essay-length">'+(x.body.join(' ').replace(/<[^>]+>/g,'').split(/\s+/).length>=1350?'Long essay':'Short reading note')+'</p>'+articleBody(x)+articleSources(x)+'</article><aside class="rail"><p class="eyebrow">Read next</p><ul>'+x.links.map(s=>'<li><a href="'+link(s)+'">'+e(A[s].title)+'</a></li>').join('')+'</ul>'+(backlinks.length?'<p class="eyebrow">Related essays</p><ul>'+backlinks.map(s=>'<li><a href="'+link(s.slug)+'">'+e(s.title)+'</a></li>').join('')+'</ul>':'')+'<a class="under" href="/map/">See the reading map</a></aside></section>','essays'))}
const time=s=>s>=3600?Math.floor(s/3600)+':'+String(Math.floor(s/60)%60).padStart(2,'0')+':'+String(s%60).padStart(2,'0'):Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
save('listening',shell('Listening notes | Many Beginnings','Timestamped notes on the conversation between Devdutt Pattanaik and Shuddhabrata Sengupta.', '<section class="container articleLayout"><article class="prose"><p class="eyebrow">Source notebook</p><h1>Myth, History and Religion</h1><p class="deck">Devdutt Pattanaik in conversation with Shuddhabrata Sengupta</p><p>The Wire’s <i>Unmediated</i>, 4 December 2026, approximately 94 minutes. The conversation takes off from Pattanaik’s <i>Itihasa: A History of Hindu Mythology</i>.</p><p><a class="primary" href="https://www.youtube.com/watch?v=NbE55OYYAcs">Watch on YouTube</a></p><p>These are paraphrased listening notes drawn from the English auto-generated captions. The timings are entry points, not exact quotations. For the verbatim captions, use <strong>Show transcript</strong> under the video description on YouTube where that control is available. Auto-captions can mishear names and Sanskrit terms; check the audio before quoting.</p><ol class="timeline">'+N.map(([s,t,p,l])=>'<li><a class="time" href="https://www.youtube.com/watch?v=NbE55OYYAcs&amp;t='+s+'s">'+time(s)+'</a><div><h2>'+e(t)+'</h2><p>'+e(p)+'</p><a class="under" href="'+link(l)+'">'+e(A[l].title)+'</a></div></li>').join('')+'</ol></article><aside class="rail"><p class="eyebrow">The source</p><ul><li><a href="https://m.thewire.in/article/religion/unmediated-myth-devdutt-pattanaik-with-shuddhabrata-sengupta">The Wire’s episode page</a></li><li><a href="https://www.penguin.co.in/book/itihasa/">The book at Penguin</a></li></ul><p class="eyebrow">The distinction</p><p>An interview can suggest a line of inquiry. The essays bring other texts to it, and sometimes disagree.</p></aside></section>','listen'));
save('about',shell('About | Many Beginnings','A reading notebook by Varna Sri Raman.','<section class="container articleLayout"><article class="prose"><h1>About Many Beginnings</h1><p class="deck">A reading notebook by Varna Sri Raman.</p>'+intro+'<p>Each essay begins with something a reader can examine: a passage, an argument or an object. I try to name the translation I’m using, distinguish a later reading from the text itself, and say where the historical evidence runs out. I’m particularly interested in what changes when the person who sets a rule isn’t the one who has to live by it.</p><p>The <a href="/reading/">reading room</a> lists books and lectures that have shaped the essays. Where I’m working from a translation, I name it. The <a href="/map/">reading map</a> links pieces that share a question. A link between two texts doesn’t mean that one influenced the other.</p></article></section>'));
const search=E.map(x=>({title:x.title,url:link(x.slug),description:x.deck,terms:[x.short,x.tag,...x.body].join(' ').replace(/<[^>]+>/g,' ')})).concat([{title:'Listening notes',url:'/listening/',description:'Devdutt Pattanaik and Shuddhabrata Sengupta, with timestamps',terms:N.map(x=>x.slice(1,3).join(' ')).join(' ')},{title:'Reading room',url:'/reading/',description:'Books, articles and primary texts by subject',terms:readingThemes.flat(3).join(' ')}]);
fs.writeFileSync('docs/search-index.js','window.notebookIndex='+JSON.stringify(search)+';');
