const {guideReadings}=require('./discovery-links.cjs');
const trailArtwork=require('./trail-artwork.json');
const guides = [
  {
    "id": "women-and-power",
    "topic": 0,

    "label": "Marriage and Property",
    "title": "Women, Work and Authority",
    "intro": "A woman’s standing could change with marriage, widowhood, wealth or the work she did. Read a widow’s ornament beside a nun’s poem, a queen’s inscription, a work song, a scene in an epic and a dispute over property. They give us different answers about who could speak, give, work and be heard.",
    "stops": [
      [
        "bangle",
        "Start with a bangle. A fragment from Harappa tells us something about the craft of making it. Accounts of widowhood from much later tell us who was expected to take it off. The object alone cannot connect the two."
      ],
      [
        "beyond-the-sanskrit-epics",
        "Compare two records. A Pali poem gives Puṇṇā room to challenge a Brahmin. A royal inscription records a queen’s gifts. Ask why each woman appears in the record and whose work or speech had less chance of being preserved."
      ],
      [
        "islam-dakhani-deccan",
        "Listen for work seldom noticed in accounts of religious teaching. The songs use the movement of a mill and a spinning wheel to explain devotion to people who already know how to handle both."
      ],
      [
        "draupadi-dice-hall",
        "Read the question Draupadi asks after Yudhiṣṭhira stakes her in the dice game. Does the assembly’s willingness to hear her give her any power over what happens next?"
      ],
      [
        "womens-property",
        "End with a concrete question: what could a woman give or pass on? Read the rules for gifts beside a public record of a donation, then ask what a land survey can measure that neither can."
      ]
    ],
    "prompt": "Try asking the same questions of these readings: Who can speak in public? Who can give away resources? Who sets the rules about marriage, work or respectability? How much of the answer comes from the source itself?",
    "extra": [
      "sita-two-ordeals",
      "Compare the Sanskrit and Tamil accounts of Sita’s ordeal",
      "#sita-across-versions"
    ]
  },
  {
    "id": "ancient-evidence",
    "topic": 1,

    "label": "Inscriptions, Hymns and Objects",
    "title": "Reading the Evidence for Ancient India",
    "intro": "Start with signs we can see but cannot read with agreement. Then turn to words preserved by recitation and words cut into rock. The kind of evidence changes what we can claim about the people who left it.",
    "stops": [
      [
        "indus-signs",
        "Look at what survives: short sequences of signs and the objects that bear them. Before treating a proposed reading as fact, ask whether it can account for an inscription its author did not use to devise it."
      ],
      [
        "vedic-evidence",
        "A hymn poses the opposite problem. We can read the words, but the date of a surviving manuscript is not the date of the composition. Ask what a prayer tells us about the people who spoke it and what it cannot tell us about their neighbours."
      ],
      [
        "ashoka-after-kalinga",
        "Read the edicts from Dhauli and Jaugada alongside the famous passage about remorse. Where a king’s words were inscribed matters, especially when an expected passage is absent from the local versions."
      ]
    ],
    "prompt": "For each source, write down one claim you would be willing to make and one you would withhold. What new evidence would change your mind?",
    "extra": [
      "syriac-kerala",
      "Try the method on the Kollam copper plates",
      "#kollam-evidence"
    ]
  },
  {
    "id": "duty-and-departure",
    "topic": 0,

    "label": "Marriage and Religious Duty",
    "title": "Exile and Renunciation",
    "intro": "Sītā asks to share Rāma’s exile. Yaśodharā questions why Siddhārtha had to leave alone. The Buddhist nuns at the end of this trail ask to go forth themselves.",
    "stops": [
      [
        "who-gets-to-leave",
        "Start with the riderless horse and the journey across the Gaṅgā. The prince and the king make different choices. Ask what part Sītā and Yaśodharā were allowed to play in either decision."
      ],
      [
        "sita-two-ordeals",
        "Follow Sītā to the public assembly. Read what Rāma already knows beside the proof he still asks her to give."
      ],
      [
        "neti-neti",
        "Another departure begins with a conversation. Yājñavalkya proposes to settle the property before he leaves; Maitreyī changes the subject by asking what wealth could do for her."
      ],
      [
        "women-and-buddhahood",
        "End with the women who want to go forth. Compare the texts’ claims about women’s capacity for awakening with the conditions attached to joining a community of nuns."
      ]
    ],
    "prompt": "Compare the choices Sītā and Yaśodharā were offered with the ones the nuns had to fight for.",
    "extra": [
      "death-and-rebirth",
      "Read a Buddhist king’s question about who comes back after death",
      "#death-in-a-conversation-with-a-king"
    ]
  },
  {
    "id": "texts-on-the-move",
    "topic": 1,

    "label": "How Texts Travel",
    "title": "Songs, Retellings and Manuscripts",
    "intro": "The same hymn can be sung in more than one way. This trail goes from three melodies for an Agni verse to a Syriac book copied in Kerala and an Ethiopian manuscript in Addis Ababa.",
    "stops": [
      [
        "when-verse-became-song",
        "Begin with the invitation to Agni. Use the recordings to hear what changes when singers carry the same words in different melodies."
      ],
      [
        "many-ramayanas",
        "In one Jain telling, Lakṣmaṇa kills Rāvaṇa. Ask what that single change does to the moral lives and fates of the brothers."
      ],
      [
        "syriac-kerala",
        "Open a lectionary copied on the Malabar Coast. Its arrangement tells us how readings were used. It cannot tell us which language a person in the congregation spoke at home."
      ],
      [
        "the-books-ethiopia-kept",
        "End with Enoch and Jubilees in an Ethiopian manuscript. Read the manuscript beside fragments from Qumran and ask what survived because communities kept recopying it."
      ]
    ],
    "prompt": "Listen for what stays the same in the Agni recordings. Then look for what a poet, a scribe or a church could change in the later readings.",
    "extra": [
      "sarasvati-river",
      "Follow the name Sarasvatī from hymn to pilgrimage",
      "#where-balarama-goes-to-bathe"
    ]
  },
{
  "id": "science-and-scripture",
  "topic": 7,

  "label": "Science and Scripture",
  "title": "Science and Scripture",
  "intro": "Follow a set of marks Galileo made beside Jupiter, a reading from Apollo 8 and an argument about dragon bones. At each stop, ask what the evidence can distinguish.",
  "stops": [
    [
      "galileo-moving-earth",
      "A curved shadow, a pendulum and a shifting star answer different questions about Earth."
    ],
    [
      "light-before-the-sun",
      "Read what happens on the first and fourth days of Genesis, then see what a microwave measurement can date."
    ],
    [
      "leviathan-dragon-bones",
      "Compare the creature in Job with records of fossil bones and a test of the dinosaur-griffin hypothesis."
    ]
  ],
  "prompt": "Which claims can you check against a physical record? Which depend on how a text or story was passed on?",
  "extra": [
    "origins",
    "Read a Vedic hymn on beginnings",
    "#before-the-distinction-is-available"
  ]
}
];

guides[1].stops.splice(1,0,
  ['keeladi-on-the-vaigai','A potsherd carries a name. A charcoal sample carries a date. Ask when the two pieces of evidence can be read together.'],
  ['ani-and-asi','Follow two names for inferred populations from modern genetics to the evidence of ancient DNA.']);
guides.push(...[{"id": "pots-tools-and-animals", "topic": 1, "label": "Work and Material Life", "title": "Pots, Tools and Animals", "intro": "Start in a kitchen and follow the work outwards to the field, the iron workshop and the stable. Each place leaves a different kind of evidence about who did the work.", "stops": [["cooking-pots", "A pot’s broken rim and traces of cooking fats tell us different things about a meal."], ["cow-and-working-ox", "Follow cattle beyond the dairy, into the field and onto the road. What would distinguish a working animal in the archaeological record?"], ["people-who-worked-iron", "A tool survives separately from the person who made it. Put both back into the story."], ["what-horses-were-for", "Look past the rider to the labour of the people who fed, trained and kept the horses."]], "prompt": "Which kinds of work survive in an object, and which do you need a record or a picture to notice?", "extra": ["harappan-city", "Follow another kind of work at Dholavira", "#walking-to-the-water"]}, {"id": "ritual-birth-and-rule", "topic": 0, "label": "Worship, Caste and Power", "title": "Ritual, Birth and Rule", "intro": "Read about changes in where people worshipped, then compare the duties attached to ritual learning and to political authority.", "stops": [["worship-before-temples", "An altar, a hymn and a temple wall each tell us something different about worship."], ["brahmins-birth-and-work", "Follow the links between inherited status, ritual work and the ownership of land."], ["what-a-king-owed", "Put a king’s duties next to what other people in the story paid for his choices."]], "prompt": "Ask who had the authority to set the rules, whose work made the rules possible, and where the sources record people who objected.", "extra": ["what-manu-made-sacred", "Read what happened when the authority of Manu was challenged at Mahad", "#back-to-the-tank"]}]);
guides.push(...[{"id": "fields-roads-and-water", "topic": 1, "label": "Land, Labour and Trade", "title": "Fields, Roads and Water", "intro": "Follow the work of growing food, moving salt and keeping wells, drains and roads usable. The sources give us stores and coins, but also people whose work rarely earned a record of its own.", "stops": [["herders-and-farmers", "Begin with households that need both fodder and fields."], ["who-did-the-work", "Ask which work appears in records of land and payment, and which work is done without a wage."], ["who-got-the-water", "Follow water from storage to the question of who had a right to draw it."], ["who-cleaned-the-streets", "Ask what a drain can reveal about maintenance, and where the record leaves the worker out."], ["the-salt-road", "Follow a necessary commodity from its source to the person paying for it."], ["a-night-on-the-road", "End with the people who made a day’s journey and a night’s rest possible."]], "prompt": "For each stop, find something held in common, someone who cared for it, and a source that might tell you who could use it.", "extra": ["harappan-city", "Read how the reservoirs at Dholavira worked", "#walking-to-the-water"]}, {"id": "early-chinese-thought", "topic": 4, "label": "Confucian and Daoist Texts", "title": "Reading Confucius, Laozi and Zhuangzi", "intro": "One conversation starts with a stolen sheep. Another begins in a kitchen. Read what these scenes ask of families, rulers and people learning a skill.", "stops": [["confucius-family-and-public-life", "Read the stolen-sheep passage beside the Analects on protest, rites and trust."], ["daoism-and-wu-wei", "Put Cook Ding’s learned attention beside the Daodejing’s questions about forcing an outcome."]], "prompt": "Which duties does each writer make visible? What might each advise someone trying to govern a city or teach a newcomer a skill?", "extra": ["pramana", "Read a different tradition’s questions about how people know", "#sources"]}, {"id": "where-rama-stories-went", "topic": 2, "label": "One Story, Many Tellings", "title": "Where Stories of Rama Went", "intro": "A story changes when it is copied, staged, taken to another country or told in a language new to it. Begin with the different tellings, then follow a manuscript and a performance.", "stops": [["many-ramayanas", "Begin with the question of what it means to call two tellings the same story."], ["ramayana-around-the-world", "Follow the work of copying and passing on the story, from a royal manuscript to performance in a diaspora."], ["ramayana-in-southeast-asia", "Read a Thai episode, a Javanese scene and a Cambodian performance in their own settings."]], "prompt": "Pick one episode. Who gets a part in it, and what changes when it moves to another language or stage?", "extra": ["sita-two-ordeals", "Compare two readings of Sītā’s ordeal", "#sita-across-versions"]}, {"id": "religion-across-borders", "topic": 6, "label": "Texts, Voyages and Places of Worship", "title": "Religious Life Across Borders", "intro": "A traveller brings back monastic texts, a printer records a gift and a community reopens a place of worship. Begin with the work that lets practices travel or survive.", "stops": [["chinese-travellers-in-india", "Read what Faxian, Xuanzang and Yijing actually looked for, and what they chose to write down."], ["buddhism-around-the-world", "Follow the people who copied, printed, taught and adapted their traditions in new places."], ["shrines-and-temples-in-japan", "Look at what a painting has to say about the relationship between a shrine and a temple."], ["religions-of-russia", "Walk between a church and a mosque in Kazan, then follow the work of rebuilding in Elista."]], "prompt": "What changed because someone crossed a border, and what changed because a government drew a new line at home?", "extra": ["listening-at-nizamuddin", "Read about listening at another place of worship", "#sources"]}]);

const workTrail=guides.find(g=>g.id==='fields-roads-and-water');
workTrail.stops.splice(workTrail.stops.findIndex(([s])=>s==='the-salt-road')+1,0,
 ['traditions-of-smoking','Follow tobacco from a courtly gift to a commodity whose production could be paid by the piece at home.']);
guides.find(g=>g.id==='ritual-birth-and-rule').stops.push(
 ['mimamsa-milking-vessel','Read the argument over which vessel is required in a ritual and who is eligible to undertake it.'],
 ['ambedkar-navayana','At Nagpur, a public conversion offered a different answer to inherited authority.']);
guides.find(g=>g.id==='religion-across-borders').stops.splice(2,0,
 ['the-goddess-in-the-yoga-manuscript','Compare manuscript witnesses for an example of practices moving into different settings.'],
 ['when-yoga-went-on-film','Ask what changes when instruction can move through books and film.']);
guides.find(g=>g.id==='ritual-birth-and-rule').stops.push(
 ['ramanuja-and-qualified-nonduality','Separate what a commentary says about liberation from what it says about access to study.']);
guides.find(g=>g.id==='ancient-evidence').stops.push(
 ['vaisesika-white-cow','Ask what you are claiming when you name a thing and describe one of its qualities.'],
 ['navya-nyaya-smoke-hill','End with the difference between an absence in a register and an absence in the world.']);
guides.push({
  "id": "land-work-and-pay",
  "topic": 1,
  "label": "Land, Wages and Rights",
  "title": "Who Owns the Land and Who Does the Work?",
  "intro": "A field can belong to one person, be worked by another and support a household whose names appear nowhere in the record. Read the evidence for each of those claims separately.",
  "stops": [
    [
      "who-did-the-work",
      "Begin with the difference between work and pay. What becomes visible when a source names a wage, and what work still disappears from the account?"
    ],
    [
      "womens-property",
      "Compare what women could receive with what they could actually sell, give away, inherit or defend. A rule about gifts and a record of a woman’s donation answer different questions."
    ],
    [
      "brahmins-birth-and-work",
      "Look at why a grant names its recipient. Does that tell you who sowed and harvested, or who could claim a share of the crop?"
    ],
    [
      "who-got-the-water",
      "Follow a resource no title deed can provide by itself. A household can have access to a field and still depend on who sets the turns at the well or controls the channel."
    ],
    [
      "what-you-leave-in-the-field",
      "Read prescriptions about what landholders ought to leave for others. Ask what a person could count on receiving and what depended on someone keeping the rule."
    ]
  ],
  "prompt": "Take one record and make four columns: Who did the work? Who got paid? Who could decide what to do with the asset? Who could refuse or challenge the arrangement? Leave a column blank if the source cannot answer it.",
  "extra": [
    "who-cleaned-the-streets",
    "Compare another kind of work that often goes unnamed",
    "#sources"
  ]
});

guides.push(...[{"id": "grants-walls-and-songs", "topic": 1, "label": "Records After Ashoka", "title": "What a Grant Can Give", "intro": "Follow a village grant, a temple roster and a song made for work at home. Their makers had different reasons for keeping a record.", "stops": [["what-did-the-king-give", "Begin with the village named in the Lohaner plates. What power could a written grant lend its holder?"], ["syriac-kerala", "Compare the parties named in the Kollam plates. What can a recorded privilege tell us about a community’s place in trade?"], ["udaram-in-the-third-house", "Read the Tamil temple roster for its succession rule. Ask who could hold an allowance without carrying out the work."], ["islam-dakhani-deccan", "Listen to a different record of work. Ask how a song sung at a mill can tell us about the people using it."]], "prompt": "Whose name appears in each record? What can you find out about the people who were not named and the work that did not go into writing?", "extra": ["what-stories-can-tell-us-about-the-past", "Compare what a text, a song and a dated object can each establish", "#sources"]}, {"id": "how-we-learn-to-be-fair", "topic": 4, "label": "Ethics and Moral Learning", "title": "How Do We Learn To Be Fair?", "intro": "An alarm at a well, a dispute about a wage and a hymn about a forced gift give us three different places to begin.", "stops": [["child-at-the-well", "Separate an impulse to help from the skill and conditions that let a person act."], ["when-the-witness-is-family", "Ask what happens when a witness knows the facts but a relative stands to lose."], ["what-nanak-asked-of-truth", "Read what it costs to call something taken under threat a gift."], ["can-everyone-be-wrong", "Ask what makes a moral judgment defensible when a whole group agrees."]], "prompt": "Choose an example. What would the person need to notice? What would make it safe or possible for them to do what they think is fair?", "extra": ["kant-on-promises", "Read Kant on a promise made without the intention to keep it", "#sources"]}]);

guides.find(g=>g.id==='science-and-scripture').stops.push(['who-covered-the-sun','Compare a Vedic poem and an epic account with Sanskrit astronomers’ explanations of a shadow.']);
guides.find(g=>g.id==='early-chinese-thought').stops.push(['child-at-the-well','Read Mencius beside Xunzi: where does a good act begin, and what needs practice?']);
guides.find(g=>g.id==='land-work-and-pay').stops.splice(3,0,['udaram-in-the-third-house','Notice the succession rule that lets one person receive the grain while another does the work.']);

guides.push({
  "id": "reason-doubt-and-non-belief",
  "topic": 4,
  "label": "Atheism and Secular Ethics",
  "title": "Reason, Doubt and Non-Belief",
  "intro": "Read an argument against an afterlife, a prisoner’s account of how he stopped believing in God, and the work of people who tried to live without inherited religious authority. Then ask on what grounds we can hold one another to account.",
  "stops": [
    [
      "carvaka-lokayata",
      "Read the materialists through the surviving fragments, remembering that many were preserved by their opponents."
    ],
    [
      "early-sceptics-king",
      "Distinguish rejecting a claim from withholding judgement."
    ],
    [
      "bhagat-singh-atheism",
      "Read Bhagat Singh in his own words. Why did he find the prospect of divine reward irrelevant to his responsibilities?"
    ],
    [
      "atheism-in-india",
      "Compare older Indian philosophical positions with organised twentieth-century atheism."
    ],
    [
      "indian-rationalists",
      "Ask what freedom to test a claim means when social power determines who may speak."
    ],
    [
      "can-we-be-good-without-god",
      "Consider what makes an ethical obligation defensible, whether or not someone believes in God."
    ]
  ],
  "prompt": "For each essay, separate the kind of claim being made, the evidence for it, and the moral reason for accepting or rejecting it. Who bears the cost when a belief becomes a rule for everyone?",
  "extra": [
    "ambedkar-and-periyar-on-conversion",
    "Compare two responses to inherited religious authority",
    "#sources"
  ]
});

function render({ e, link, A, save, shell, titleText }) {
  const url = id => '/trails/' + id + '/';
  const name = 'Reading Guides';
  const desc = 'Short lists of essays to read together, organised by subject.';
  const heading = g => titleText(g.title);
  const related = g => (guideReadings[g.id]||[]).filter(slug=>A[slug]&&!g.stops.some(([s])=>s===slug)&&g.extra[0]!==slug);
  const trailImage = g => {
    const image=trailArtwork[g.id];
    if(!image)throw Error('Missing trail artwork: '+g.id);
    const [file,alt,width,height]=image;
    return '<img src="/'+e(file)+'" width="'+width+'" height="'+height+'" decoding="async" alt="'+e(alt)+'">';
  };
  const trailLink = g => '<a href="' + url(g.id) + '">' + e(heading(g)) + '</a>';
  const home = '<section class="container guided-home" aria-labelledby="guided-title"><div class="guided-home-head"><div><h2 id="guided-title">Reading Guides</h2><p>From ancient inscriptions to the stories people kept retelling.</p></div><a class="under" href="/trails/">All Reading Guides</a></div><ol>' + guides.map(g => '<li class="topic-' + g.topic + '"><a href="' + url(g.id) + '"><span>' + e(g.label) + '</span><strong>' + e(heading(g)) + '</strong><small>' + g.stops.length + ' essays <span aria-hidden="true">→</span></small></a></li>').join('') + '</ol></section>';
  function savePages() {
    const cards = guides.map(g => '<li class="topic-' + g.topic + '"><a href="' + url(g.id) + '">' + trailImage(g) + '<div><p class="eyebrow">' + e(g.label) + ' · ' + g.stops.length + ' essays</p><h2>' + e(g.title) + '</h2><p>' + e(g.intro) + '</p><span class="under">Open Guide <span aria-hidden="true">→</span></span></div></a></li>').join('');
    save('trails', shell(name + ' | Many Beginnings', desc, '<section class="container subject-index"><h1>Reading Guides</h1><p class="subject-deck">' + e(desc) + '</p><ul class="guided-index">' + cards + '</ul></section>', 'trails'));
    for (const g of guides) {
      if (g.stops.some(([slug]) => !A[slug]) || new Set(g.stops.map(([slug]) => slug)).size !== g.stops.length) throw Error('Invalid essays in trail: ' + g.id);
      const cards = g.stops.map(([slug, why], i) => '<li id="stop-' + (i+1) + '"><div><h3><a href="' + link(slug) + '">' + e(A[slug].title) + '</a></h3><p>' + e(why) + '</p></div></li>').join('');
      const trailTop = '<section class="subject-hero trail-hero topic-' + g.topic + '"><div class="container guided-hero"><div><nav class="subject-breadcrumb" aria-label="Breadcrumb"><a href="/trails/">All Reading Guides</a></nav><p class="eyebrow">' + e(g.label) + ' · ' + g.stops.length + ' essays</p><h1>' + e(g.title) + '</h1><p class="subject-deck">' + e(g.intro) + '</p></div>' + trailImage(g) + '</div></section>';
      const extra = '<p><a href="' + link(g.extra[0]) + g.extra[2] + '">' + e(g.extra[1]) + '</a></p>';
      const more=related(g);
      const further=more.length?'<details><summary>More Essays on This Subject</summary><ul>'+more.map(slug=>'<li><a href="'+link(slug)+'">'+e(A[slug].title)+'</a></li>').join('')+'</ul></details>':'';
      save('trails/' + g.id, shell(heading(g) + ' | Many Beginnings', g.intro, trailTop + '<div class="container subject-layout trail-layout"><article class="prose subject-copy"><section><h2>Read in This Order</h2><ol class="guided-steps">' + cards + '</ol></section><section><h2>Questions to Keep in Mind</h2><p>' + e(g.prompt) + '</p></section><section><h2>One More Reading</h2>' + extra + further + '</section></article><aside class="rail"><h2 class="eyebrow">Another Reading Guide</h2><p>' + trailLink(guides.find(t => t.id !== g.id)) + '</p></aside></div>', 'trails'));
    }
  }
  function afterParagraph(x, raw) {
    // Highlights wrap sentences in <mark>, so match on the words alone.
    const text = raw.replace(/<\/?mark>/g, '');
    if (x.slug === 'syriac-kerala' && text.startsWith('The copper plates of Kollam')) {
      return '<aside class="source-panel" id="kollam-evidence" aria-labelledby="kollam-evidence-title"><h2 id="kollam-evidence-title">What the Kollam Plates Can Tell Us</h2><dl><dt>The record</dt><dd>A grant dated to 849 CE records land and privileges for a church and names a Christian merchant at Kollam.</dd><dt>The limit</dt><dd>The grant shows that a Christian institution was there by the ninth century. It does not record Thomas’s arrival or give us a date for the first Christian community in Kerala.</dd></dl><p><a href="#ref-4">Read the study and its discussion of the plates</a></p></aside>';
    }
    if (x.slug === 'sita-two-ordeals' && text.startsWith('Sita asks Lakshmana to prepare a pyre.')) {
      return '<section class="source-panel version-panel" id="sita-across-versions" aria-labelledby="sita-across-versions-title"><h2 id="sita-across-versions-title">Sita’s Ordeal in Two Versions</h2><p>Two scenes from the war books, paraphrased below. In both, the fire god brings Sita out alive. Pay attention to what happens to the fire god himself.</p><div class="version-pair"><section><h3>Vālmīki’s Sanskrit Rāmāyaṇa</h3><p>Agni rises from the pyre carrying Sita. Her clothes, flowers and ornaments are intact. He gives her back to Rama and vouches for her conduct.</p><p><a href="#ref-3">Yuddha Kāṇḍa 6.118.1–10, with English translation</a></p></section><section><h3>Kampaṉ’s Tamil Irāmāvatāram</h3><p>When Sita leaps, her fidelity burns the fire as easily as cotton. Agni carries her out with his own body burning and complains to Rama.</p><p><a href="https://www.projectmadurai.org/pm_etexts/utf8/pmuni0561_02.html">Mīṭcip Paṭalam 6.37.83–88, Tamil text at Project Madurai</a></p></section></div><p>The Sanskrit passage gives us Agni as a witness. The Tamil poem also makes him suffer from the test he was meant to administer. That reversal gives the god grounds to question Rama himself.</p></section>';
    }
    return '';
  }
  function next(x) {
    return guides.flatMap(g => {
      const i = g.stops.findIndex(([slug]) => slug === x.slug);
      if (i < 0) return [];
      const n = g.stops[i+1]?.[0], back = url(g.id) + '#stop-' + (i+1);
      return ['<nav class="source-panel guided-next" aria-label="Continue this reading guide"><h2>Continue the Reading Guide</h2><p><a href="' + back + '">' + e(heading(g)) + '</a> · ' + (i+1) + ' of ' + g.stops.length + '</p>' + (n ? '<p><a href="' + link(n) + '">Next: ' + e(A[n].title) + '</a></p>' : '') + '</nav>'];
    }).join('');
  }
  const affected = dir => dir === '' || dir === 'essays' || dir === 'map' || dir === 'trails' || dir.startsWith('trails/') || (dir.startsWith('essays/') && (guides.some(g=>g.stops.some(([s])=>s===dir.slice(7))) || ['essays/sita-two-ordeals','essays/syriac-kerala'].includes(dir)));
  const search = [{title:name,url:'/trails/',description:desc,terms:'start here reading guides'}].concat(guides.map(g => ({title:heading(g),url:url(g.id),description:g.intro,terms:[g.label,...g.stops.map(([s])=>A[s].title),...related(g).map(s=>A[s].title)].join(' ')})));
  return { home, savePages, afterParagraph, next, affected, search };
}
module.exports = { guides, render };
