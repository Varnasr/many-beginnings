'use strict';

const dateGuide='https://academic.oup.com/edited-volume/27982/chapter/211656615';
const sutra='https://gretil.sub.uni-goettingen.de/gretil/1_sanskr/6_sastra/3_phil/nyaya/gaunys_u.htm';
const jaimini='https://gretil.sub.uni-goettingen.de/gretil/corpustei/transformations/html/sa_jaimini-mImAMsAsUtra.htm';
const dharma='https://gretil.sub.uni-goettingen.de/gretil/corpustei/transformations/html/sa_dharmakIrti-nyAyabindu.htm';
const anna='https://gretil.sub.uni-goettingen.de/gretil/1_sanskr/6_sastra/3_phil/nyaya/antarkxu.htm';

const entries=[
 ['Early Texts','nyaya','Nyāyasūtra','How many ways can we know?',
  'The opening classification names perception, inference, comparison and verbal testimony as means of knowledge. The list raises a question Buddhist philosophers answer differently: when we learn from words, does this amount to a different kind of knowing?',
  [['Nyāyasūtra 1.1.3–7',sutra]],'pramana'],
 ['Early Texts','mimamsa','Mīmāṃsāsūtra','Can you see what you ought to do?',
  'Jaimini opens with an inquiry into dharma and turns to injunctions. Perception can register what is present; the question here is how a person learns a ritual obligation. Seeing a vessel does not tell you which vessel an injunction requires.',
  [['Mīmāṃsāsūtra 1.1.1–5',jaimini]],'mimamsa-milking-vessel'],
 ['Approx. 5th–7th Century CE','buddhist','Dignāga and Dharmakīrti','When is a sign good enough?',
  'In this strand of Buddhist philosophy, perception and inference are the two means of knowledge. Dharmakīrti distinguishes what you can infer for yourself from the reasons you give to someone else. A sign needs the right connection to what it is supposed to establish.',
  [['Nyāyabindu, chapters 1–3',dharma],['Approximate chronology',dateGuide]],'when-smoke-is-evidence'],
 ['Approx. 6th–8th Century CE','mimamsa','Kumārila Bhaṭṭa','What puts a claim in doubt?',
  'On the account defended by Kumārila, a cognition’s claim to validity does not wait for a second cognition to certify it; defeating evidence can expose error. This does not mean a belief is true simply because it seems convincing. The exact dates of Kumārila and the order of some debates are disputed.',
  [['John Taber’s study and translation of the perception chapter','https://www.routledge.com/A-Hindu-Critique-of-Buddhist-Epistemology-Kumarila-on-Perception-The/Taber/p/book/9780203420621'],['Seema K. Chauhan on the dating evidence','https://doi.org/10.1007/s10781-023-09533-9']],'mimamsa-milking-vessel'],
 ['Approx. 17th Century CE','nyaya','Annambhaṭṭa','Does fire always mean smoke?',
  'His teaching manual combines Nyāya and Vaiśeṣika. The familiar move from smoke to fire depends on a relation between the two: one direction can hold without the reverse. Put the example next to Dharmakīrti’s treatment of signs; comparison alone does not prove a historical borrowing.',
  [['Tarkasaṃgraha, inference section',anna],['Approximate chronology',dateGuide]],'navya-nyaya-smoke-hill']
];
const tracks={nyaya:'Nyāya',buddhist:'Buddhist Logic',mimamsa:'Mīmāṃsā'};
const connections=[
 ['Shared problem','Nyāya and Buddhist logic count the means of knowledge differently. Compare the lists before trying to decide whether testimony is independent of inference.','Nyāyasūtra 1.1.3–7',sutra,'Nyāyabindu 1–2',dharma],
 ['Documented debate','Kumārila’s debate with Dignāga belongs to a history of philosophical criticism. The relative order of surviving arguments is better supported than exact lifetimes.','Oxford Handbook: The Age of Dialogue','https://academic.oup.com/edited-volume/27982/chapter/211656615','Chauhan on the chronology','https://doi.org/10.1007/s10781-023-09533-9'],
 ['Editorial comparison','Jaimini’s vessel and Annambhaṭṭa’s smoke help separate two problems. Seeing something may help us infer an unseen cause. It does not by itself tell us how to read an injunction.','Mīmāṃsāsūtra 1.1.2–5',jaimini,'Tarkasaṃgraha',anna]
];
function render({e,link,E}) {
 const live=new Set(E.map(a=>a.slug));
 const sources=arr=>arr.map(([label,href])=>'<a href="'+e(href)+'">'+e(label)+'</a>').join(' <span aria-hidden="true">·</span> ');
 return '<section class="knowledge-atlas" id="how-we-know" aria-labelledby="knowledge-atlas-title">'+
  '<header class="sectionTop"><h1 id="knowledge-atlas-title">How Do We Know Something?</h1>'+
  '<p>Compare arguments about perception, inference and authority across three traditions. Dates are approximate, and the early texts are shown as a group rather than put into a disputed order. Read from top to bottom, or select one line of inquiry.</p></header>'+
  '<fieldset class="knowledge-filters"><legend>Show</legend><div class="knowledge-options">'+[['all','All Three'],...Object.entries(tracks)].map(([id,name])=>'<label><input type="radio" name="knowledge-track" value="'+id+'"'+(id==='all'?' checked':'')+'> '+e(name)+'</label>').join('')+'</div></fieldset>'+
  '<ol class="knowledge-chronology">'+entries.map(([period,track,name,title,body,refs,essay])=>'<li data-knowledge-track="'+track+'"><p class="knowledge-date">'+e(period)+'</p><details><summary><span class="knowledge-school">'+e(tracks[track])+'</span><strong>'+e(title)+'</strong><span class="knowledge-name">'+e(name)+'</span></summary><div><p>'+e(body)+'</p><p class="knowledge-source">'+sources(refs)+'</p>'+(live.has(essay)?'<p><a href="'+link(essay)+'">Read the related essay <span aria-hidden="true">→</span></a></p>':'')+'</div></details></li>').join('')+'</ol>'+
  '<details class="knowledge-connections"><summary>Compare the Arguments</summary><ul>'+connections.map(([kind,note,a,u,b,v])=>'<li><h2>'+e(kind)+'</h2><p>'+e(note)+'</p><p class="knowledge-source">'+sources([[a,u],[b,v]])+'</p></li>').join('')+'</ul></details>'+
  (live.has('a-word-for-what-keeps-you-warm')?'<p class="knowledge-source"><a href="'+link('a-word-for-what-keeps-you-warm')+'">Read next: A Word for What Keeps You Warm</a>. On Dignāga, Dharmakīrti and what a word leaves out.</p>':'')+
  '</section>';
}
module.exports={render};
