const { questions } = require('./reading-map.cjs');
const lines = [
  ['ancestry','Ancestry',['Rakhigarhi Genome','ANI and ASI','Indus Signs'],3],
  ['evidence','Evidence',['Nyāya','The Jain Clay Pot','Reading a Vedic Hymn'],0],
  ['gender','Gender and Authority',['Sītā and Yaśodharā','Women and Buddhahood','Menstruation and Religion'],2],
  ['caste','Caste and Access',['Who Got the Water?','Mahad and the Manusmṛti','Ambedkar on Scripture'],1],
];
const order = ['what-can-a-burial-tell-us','what-counts-as-evidence','what-did-duty-ask-of-women','who-could-draw-water'];
const changes = [
  ['ancestry-evidence','ancestry','The Rakhigarhi Genome','The Ancestry line starts with the burial. Change to Evidence to ask what an inference from a single sample can support.'],
  ['evidence-gender','vedic-evidence','Reading a Vedic Hymn','A wedding hymn records wishes for a marriage. Read it alongside Sītā and Yaśodharā to ask whose account of women’s lives a text preserves.'],
  ['gender-caste','authority','Ambedkar on Scripture','Ambedkar’s argument about caste sits alongside a different dispute in the same essay: how Rammohun Roy used scripture to argue against widow burning. Both invite us to ask who has the authority to make or refuse a rule.'],
];
module.exports = function renderMetro({e,link,A}) {
 const chart = lines.map(([id,name,labels,tone],i)=>{
   const q=questions.find(q=>q.id===order[i]);
   if(!q||q.stops.length!==labels.length) throw Error('Metro line needs the same stops as its reading path: '+id);
   const stationMarkup=q.stops.map(([slug],j)=>{
     if(!A[slug]) throw Error('Unknown metro station: '+slug);
     return '<li><a class="metro-station" href="'+link(slug)+'" aria-label="'+e(A[slug].title)+'"><span aria-hidden="true" class="station-mark"></span><span>'+e(labels[j])+'</span></a></li>';
   }).join('');
   const transfer=changes[i];
   return '<section class="metro-line metro-tone-'+tone+'" aria-labelledby="line-'+id+'"><h3 id="line-'+id+'"><a href="#'+q.id+'">'+e(name)+'</a></h3><ol>'+stationMarkup+'</ol></section>'+(transfer?'<div class="metro-cross metro-cross-'+i+'"><a href="#change-'+transfer[0]+'" aria-label="Line change: '+e(transfer[2])+'"><span aria-hidden="true" class="transfer-mark"></span>Change at '+e(transfer[2])+'</a></div>':'');
 }).join('');
 const notes=changes.map(([id,slug,label,note])=>'<li id="change-'+id+'"><a href="'+link(slug)+'">'+e(label)+'</a><p>'+e(note)+'</p></li>').join('');
 return '<section class="metro-map" id="metro-map" aria-labelledby="metro-heading"><header><h2 id="metro-heading">Lines Through the Notebook</h2><p>Pick a line or open any stop. Change points suggest another way to read. They don’t imply descent or influence.</p></header><div class="metro-board">'+chart+'</div><details class="metro-transfer-guide"><summary>Where the Lines Meet</summary><ul>'+notes+'</ul></details></section>';
};
