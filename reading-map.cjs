const questions = [
  {
    id: 'what-counts-as-evidence', label: 'What Counts as Evidence?', topic: 'Evidence',
    intro: 'Suppose someone tells you a custom is thousands of years old. What did they see? What did they infer? Whose account are we missing?',
    stops: [
      ["what-stories-can-tell-us-about-the-past", "Distinguish the story from the event", "A Telugu song preserves a telling. An independent source is needed to establish a particular event in the story.", "Velcheru Narayana Rao on Telugu women’s Rāmāyaṇa songs", "https://publishing.cdlib.org/ucpressebooks/public/book/many-ramayanas-the-diversity-of-a-narrative-tradition-in-south-asia.html#d0e7108"],
      ['pramana', 'Test the claim', 'The Nyāya Sūtra names four means of knowledge: perception, inference, comparison and testimony.', 'Nyāya Sūtra 1.1.3', 'https://www.wisdomlib.org/hinduism/book/nyaya-sutras-of-gautama-with-commentaries/d/doc1907017.html'],
      ['jain-many-sidedness', 'Name the standpoint', 'The Tattvārtha Sūtra names both means of knowledge and particular standpoints. Ask which aspect of a thing a statement describes.', 'Tattvārtha Sūtra 1.6', 'https://jainqq.org/pagetext/Tattvartha_Sutra/006796/187'],
      ['vedic-evidence', 'Read for what is missing', 'A wedding hymn can tell us what someone wished for at a wedding. What else would we need to know how a woman lived after it?', 'Ṛgveda 10.85', 'https://en.wikisource.org/wiki/The_Hymns_of_the_Rigveda/Book_10/Hymn_85'],
    ],
  },
  {
    id: 'who-could-draw-water', label: 'Who Could Draw Water?', topic: 'Caste and Access',
    intro: 'When a well is called public, who can actually use it? A rule, a water source and an account of a protest each tell us something different.',
    stops: [
      ['who-got-the-water', 'Read the inscription', 'The Junagadh inscription records a ruler’s account of repairing a reservoir. The inscription alone cannot tell us who could draw water there.', 'Rudradāman’s Junagadh inscription', 'https://indike.org/pramana/inp.epigraphy.west.western-ksatrapa.junagadh-rock-inscription-of-rudradaman-the-year-72'],
      ['what-manu-made-sacred', 'Follow the people who challenged the rule', 'At Mahad in 1927, Dalit campaigners asserted their right to draw water from the Chavdar Tank. This is a history of people organising against exclusion.', 'Supreme Court archive: Mahad Satyagraha', 'https://www.sci.gov.in/centenary-of-dr-b-r-ambedkars-enrolment-as-an-advocate/'],
      ['authority', 'Ask where a rule gets its force', 'Read Ambedkar’s argument about how the authority accorded to scriptures helped sustain caste hierarchy.', 'Annihilation of Caste, §20', 'https://ccnmtl.columbia.edu/projects/mmt/ambedkar/web/section_20.html'],
    ],
  },
  {
    id: 'what-did-duty-ask-of-women', label: 'What Did Duty Ask of Women?', topic: 'Gender and Authority',
    intro: 'When a story praises a man for leaving home, listen to the woman who has to live with his decision. When a text puts a limit on women, look for who speaks back.',
    stops: [
      ['who-gets-to-leave', 'Hear who was left behind', 'In Aśvaghoṣa’s Buddhacarita, Yaśodharā speaks after Siddhārtha leaves. Read her grievance alongside Sītā’s own words in the Rāmāyaṇa.', 'Buddhacarita, Book VIII', 'https://ancient-buddhist-texts.net/Texts-and-Translations/Buddhacarita/08-Book-VIII.htm'],
      ['women-and-buddhahood', 'Read the reply', 'In the Somā Sutta, it is Māra who says a woman cannot attain what the seers attain. The nun Somā rejects the premise. Read who says what before drawing a conclusion about the text.', 'Somā Sutta, SN 5.2', 'https://www.dhammatalks.org/suttas/SN/SN5_2.html'],
      ['menstruation-and-religion', 'Distinguish a text from a rule in use', 'Leviticus describes rules of ritual impurity. The essay asks where restrictions come from, how they differ across communities and what they mean for who may participate.', 'Leviticus 15:19–30', 'https://bible.usccb.org/bible/leviticus/15'],
    ],
  },
  {
    id: 'what-can-a-burial-tell-us', label: 'What Can a Burial Tell Us?', topic: 'Ancestry and Identity',
    intro: 'A burial can yield a genome. A seal can preserve signs. Neither can tell us by itself what language someone spoke or whom they would have called their own people.',
    stops: [
      ['ancestry', 'Start with one burial', 'The Rakhigarhi study obtained genome-wide data from one individual buried at the site. That individual cannot stand in for everyone who lived in the Indus cities.', 'Shinde and colleagues, Cell (2019)', 'https://reich.hms.harvard.edu/sites/reich.hms.harvard.edu/files/inline-files/2019_Cell_ShindeNarasimhan_Rakhigarhi_1.pdf'],
      ['ani-and-asi', 'Read the population model', 'ANI and ASI refer to inferred ancestral populations. They are not names for castes, languages or communities living today.', 'Narasimhan and colleagues, Science (2019)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6822619/'],
      ['indus-signs', 'Leave the undeciphered open', 'The Met’s Indus seal preserves a short row of signs. We can examine the object without assuming its signs tell us the language of its maker.', 'Indus stamp seal, Met 49.40.1', 'https://www.metmuseum.org/art/collection/search/324062'],
    ],
  },
];

function render({e, link, A}) {
  const options = questions.map((q,i)=>'<a href="#'+q.id+'" data-map-choice="'+q.id+'"><span class="question-index" aria-hidden="true">'+String(i+1).padStart(2,'0')+'</span><span class="question-topic">'+e(q.topic)+'</span><strong>'+e(q.label)+'</strong></a>').join('');
  const panels = questions.map((q,i)=>'<section class="question-thread question-colour-'+i+'" id="'+q.id+'" data-map-thread aria-labelledby="'+q.id+'-heading"><header><p class="question-topic">'+e(q.topic)+'</p><h3 id="'+q.id+'-heading" tabindex="-1">'+e(q.label)+'</h3><p>'+e(q.intro)+'</p></header><ol>'+q.stops.map(([slug, label, why, source, url],j)=>{
    if (!A[slug]) throw Error('Reading Map links to unknown essay: '+slug);
    return '<li><span class="thread-number" aria-hidden="true">'+(j+1)+'</span><div><h4>'+e(label)+'</h4><p>'+e(why)+'</p><a class="thread-essay" href="'+link(slug)+'">'+e(A[slug].title)+' <span aria-hidden="true">↗</span></a><p class="thread-source">Source: <a href="'+e(url)+'">'+e(source)+'</a></p></div></li>';
  }).join('')+'</ol></section>').join('');
  return '<section class="question-map" id="start-with-a-question" aria-labelledby="question-map-title"><h2 id="question-map-title">Start With a Question</h2><p>Choose a question to find essays and the sources that connect them.</p><nav class="question-options" aria-label="Reading questions">'+options+'</nav>'+panels+'</section>';
}
module.exports={questions,render};
