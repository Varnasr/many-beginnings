'use strict';
const {questions}=require('./reading-map.cjs');

// Attach reviewed published essays to these lines. A missing optional essay is
// not rendered or counted; any other missing route target is a build error.
const schools=[
 ['modern-european','Modern European Philosophy','Read particular arguments about explanation and obligation. These authors do not form a single school.',[]],
 ['rationalism','Indian Rationalism','Read arguments about public reason through the institutions and people that put them to work.',[],['indian-rationalists','tagore-and-gandhi']],
 ['nyaya','Nyāya','What allows a person to claim that something is known?',['pramana'],['navya-nyaya-smoke-hill']],
 ['upanishads','Upaniṣadic Inquiry','Read individual dialogues, then follow their interpreters.',['neti-neti','texts-in-context','vedic-evidence']],
 ['advaita','Advaita Vedānta','Śaṅkara argues that liberation comes from recognising a mistake about the self. Compare his claim with Madhva’s account of real differences.',['brahman-and-vedanta','neti-neti']],
 ['dvaita','Dvaita Vedānta','Madhva reads the Upaniṣads as teaching real differences and the dependence of souls and material things on Viṣṇu.',['brahman-and-vedanta']],
 ['pardhan-gond','Pardhan Gond Story and Art','Read what named artists carried from Patangarh into books made for new readers.',['the-earthworm-under-london']],
 ['zoroastrian','Zoroastrian Thought','Read the question a cow puts to her protectors in Yasna 29, then read the story of Parsi settlement.',['the-cow-who-asked-for-help','sugar-in-the-milk','towers-of-silence','who-is-a-parsi'],['zarathustra-gathas','asura-and-ahura']],
 ['orthodox','Eastern Orthodox Thought','Read how an icon differs from what it depicts, then see how Russian religious life changes with the institutions that sustain it.',['what-an-icon-can-show','religions-of-russia','afanasy-nikitin','jesus-prayer-and-japa','cosmas-indicopleustes','malankara-church-dispute']],
 ['early-buddhist','Early Buddhist Texts','Read specific texts on non-self, liberation and eligibility. This is a reading line, not a claim that one present school owns the early record.',['self','death-and-rebirth','women-and-buddhahood','who-gets-to-leave','what-is-emptiness']],
 ['madhyamaka','Madhyamaka','Read Nāgārjuna on emptiness and compare the question with other Buddhist arguments.',['nirvana-and-emptiness','what-is-emptiness']],
 ['lotus','Lotus Sūtra and Nichiren','Cross from the Lotus Sūtra’s account of Buddhahood to Nichiren’s practice of chanting.',['nichiren','women-and-buddhahood']],
 ['buddhism-abroad','Buddhism Beyond India','Follow Indian monks, texts and patrons to Tibet, China and Java, and the exiles who brought Tibetan learning back to India in 1959.',['samye-debate','atisha-goes-to-tibet','rahul-sankrityayan-manuscripts','bodhidharma','nalanda-and-borobudur','dharamsala-1959']],
 ['shakta','Goddess and Tantra','Read the Devī Māhātmya, then follow the Goddess to Kāmākhyā, the yoginī temples, Bengal’s songs and festivals, and a judge who wrote about Tantra.',['devi-mahatmya','kamakhya-and-ambubachi','chausath-yogini-temples','ramprasad-sings-to-kali','arthur-avalon-and-tantra','durga-puja-in-kolkata']],
 ['science-statecraft','Science and Statecraft','Read a handbook of government, a surgeon’s text, an observatory, a school of mathematicians, a survey and a revenue minister, each in its own setting.',['arthashastra-rediscovered','sushruta-and-the-nose','jai-singh-and-jantar-mantar','kerala-school-infinite-series','radhanath-sikdar-and-everest','todar-mal-measures-the-land']],
 ['jain','Jain Philosophy','Ways of knowing, non-harm and the different obligations of householders and mendicants.',['jain-many-sidedness','jain-vows','death-and-rebirth','menstruation-and-religion','jain-women-and-liberation','sallekhana-and-the-law']],
 ['anti-caste','Anti-Caste Thought','Ambedkar’s writing alongside organised challenges to caste exclusion.',['authority','what-manu-made-sacred','who-got-the-water','brahmins-birth-and-work','langar-and-caste'],['ambedkar-navayana','phule-gulamgiri','narayana-guru-mirror']],
 ['gurmat','Sikh Thought','Read the Guru Granth Sahib, practices of sharing, and the claims people make on those practices.',['langar-and-caste','what-you-leave-in-the-field','singing-kabir','bhagats-in-the-granth','gurdwara-reform-movement','anand-karaj-and-the-law']],
 ['islamic-reasoning','Islamic Legal and Devotional Thought','A jurist’s analogy, vernacular songs and the life of a shrine are different kinds of evidence.',['islamic-legal-reasoning','islam-dakhani-deccan','listening-at-nizamuddin','mary-in-two-scriptures','akbar-house-of-worship','dara-shikoh-two-seas']],
 ['egypt-africa','Egyptian and African Thought','Read a Middle Kingdom instruction, a disputed Ethiopian treatise and two twentieth-century debates about the person in their own sources.',['ptahhotep-and-maat','zera-yacob-hatata','akan-person-and-community','yoruba-ori']],
 ['greek-roman','Greek and Roman Philosophy','Read particular Greek and Roman arguments beside Indian ones. A shared question does not show that one tradition borrowed from the other.',['pyrrho-and-the-naked-sages','plato-myth-of-metals','epictetus-and-the-gita','socrates-and-the-buddha']],
 ['islamic-philosophy','Islamic Philosophy','Read Ibn Sīnā, al-Ghazālī, Ibn Rushd, al-Bīrūnī and Ibn Khaldūn on the self, causes, other religions and the rise of states, each in his own argument.',['ibn-sina-floating-man','ghazali-and-ibn-rushd-on-cause','biruni-kitab-al-hind','ibn-khaldun-muqaddimah']],
 ['classical-tamil','Classical Tamil Poetry and Ethics','Read the Sangam love poems and the Kural in their own forms before reading later devotional poetry back into them.',['sangam-red-earth-and-rain','tirukkural-seven-words']],
 ['bhakti-poets','Bhakti Poets','Read named poets of devotion in Tamil, Marathi, Kannada and Hindi. The legends about them were written later and need to be read separately from their verses.',['karaikkal-ammaiyar','andal-worn-garland','nammalvar-tamil-veda','tukaram-river-and-road','lingayat-vachanas','singing-kabir']],
 ['modern-reformers','Modern Indian Reformers and Critics','Read reformers and critics of the nineteenth and twentieth centuries who argued about scripture, caste, women, reason and the nation, each on their own terms.',['rammohun-roy-and-sati','phule-gulamgiri','pandita-ramabai','narayana-guru-mirror','tagore-and-gandhi','iqbal-reconstruction']],
 ['mesopotamia','Mesopotamian Thought','Read Mesopotamian texts and objects where they touch India: trade with Meluhha, a flood story, a stone of judgements and a priestess poet. Shared themes do not show borrowing.',['meluhha-ships-to-akkad','gilgamesh-and-manus-flood','hammurabi-stele','enheduanna-first-author','ludlul-righteous-sufferer','ennigaldi-museum']],
 ['adivasi','Adivasi Worlds','Read the sacred groves, the census claim and two risings against landholders in eastern India, in the words and records that survive.',['sarna-sacred-grove','santal-jaher-than','sarna-census-code','santal-hul-1855','birsa-munda-ulgulan']],
 ['confucian','Confucian Ethics','Obligations to family, teachers and public office.',['confucius-family-and-public-life','xunzi-human-nature','keju-and-the-ics','tagore-in-china-1924','filial-piety-xiao']],
 ['daoist','Daoist Philosophy','Read the Daodejing and Zhuangzi on action and restraint, then follow Daoist ideas to India and back.',['daoism-and-wu-wei','origins','daodejing-in-sanskrit','butterfly-dream','laozi-goes-west','bogar-and-the-elixir','vastu-and-feng-shui']],
 ['shinto','Kami and Buddhas','Read how Japan’s kami met Buddhism and the Indian gods it carried, from Nara to Ise and Yasukuni.',['shrines-and-temples-in-japan','bodhisena-and-the-great-buddha','sarasvati-and-benten','indian-gods-in-japan','ise-and-puri-renewal','radhabinod-pal-and-yasukuni']],
 ['rabbinic','Rabbinic Reasoning','A dispute about an oven and a separate question about the obligations of landowners.',['rabbinic-disagreement','what-you-leave-in-the-field']],
 // Hidden until one or more reviewed essays with these slugs are published.
 ['yoga','Yoga Traditions','Read distinct accounts of practice in their own settings. This line is not a sequence from ancient to modern. ',[],['patanjali-yoga-sutras','gita-paths-of-yoga','the-goddess-in-the-yoga-manuscript','buddhist-roots-of-hatha-yoga','when-yoga-went-on-film','modern-postural-yoga']],
 ['samkhya','Sāṃkhya','A separate account of consciousness and nature. Read alongside Yoga where the texts warrant it.',[],['samkhya-consciousness-and-nature']],
 ['materialism','Cārvāka and Lokāyata','What can we recover when many surviving accounts come from opponents?',[],['carvaka-lokayata']],
 ['mimamsa','Mīmāṃsā','Read accounts of ritual and the authority of language through the texts that make these arguments.',[],['mimamsa-and-interpretation']],
 ['vaisesika','Vaiśeṣika','How should we sort the kinds of things that exist?',[]],
 ['navya-nyaya','Navya-Nyāya','Follow later developments in the language of inference and relations.',[]],
 ['visistadvaita','Viśiṣṭādvaita','Read Rāmānuja on the self, the world and Brahman in his own arguments.',[]],
 ['ajivika','Ājīvika','Distinguish surviving records from later accounts of what Ājīvikas taught.',[]],
 ['skeptics','Early Scepticism','Read separately the reports of people who declined to give certain kinds of answer.',[],['early-sceptics-king','pyrrho-and-the-naked-sages']],
 ['yogacara','Yogācāra','Read individual Buddhist arguments about experience and its objects.',[]],
 ['buddhist-logic','Buddhist Logic','Read Dignāga and Dharmakīrti on how a claim is established.',[]],
 ['kashmir-saiva','Kashmir Śaiva Traditions','Read named traditions and texts in their own settings.',[]],
 ['lingayat','Vīraśaiva and Liṅgāyat Traditions','Read the points of overlap and disagreement without collapsing the names.',[]],
 ['navayana','Navayāna','Read Ambedkar’s Buddhist writings with the history of movements against caste.',[]],
];
const questionByGroup={
 customs:['how-are-rules-enforced','How Are Rules Enforced?'],
 past:['what-can-the-past-leave-behind','What Can the Past Leave Behind?'],
 epics:['what-changes-in-the-retelling','What Changes in the Retelling?'],
 thought:['how-do-we-come-to-know','How Do We Come to Know?'],
 religion:['what-does-it-mean-to-belong','What Does It Mean to Belong?'],
 liberation:['what-does-liberation-mean','What Does Liberation Mean?'],
 ritual:['what-does-a-ritual-ask-of-us','What Does a Ritual Ask of Us?'],
 science:['where-do-science-and-scripture-meet','Where Do Science and Scripture Meet?'],
};
const relationTypes={
 documented:['Documented connection','A cited text, object or record supports this connection.'],
 open:['Unresolved identification','Evidence can be compared, but does not settle the proposed identification.'],
 editorial:['Reading comparison','We suggest reading these together; the connection does not imply descent or influence.'],
};
const connections=[
 ["two-vedanta-teachers", "the-person-you-forgot-to-count", "a-father-a-son-and-a-missing-word", "editorial", "Both essays ask what a teacher can show about the self. Their authors disagree about whether the self is ultimately distinct from what sustains it.", "Chāndogya Upaniṣad 6.8.7", "https://www.wisdomlib.org/hinduism/book/chandogya-upanishad-english/d/doc239302.html"],
 ["two-buddhist-arguments", "a-word-for-what-keeps-you-warm", "when-smoke-is-evidence", "editorial", "One reading asks what a word leaves out. The other asks why a sign licenses an inference. Compare how Dharmakīrti works with particular things in both arguments.", "Dharmakīrti, Pramāṇavārttikasvavṛtti", "https://gretil.sub.uni-goettingen.de/gretil/corpustei/transformations/html/sa_dharmakIrti-pramANavArttisvavRtti.htm"],
 ["work-and-grain", "udaram-in-the-third-house", "who-did-the-work", "editorial", "An inscription distinguishes the worker from the person holding the allowance. Use the distinction to read other records of work and payment.", "South Indian Inscriptions II, 3, no. 66", "https://dharmalekha.info/south-indian-inscriptions/02-3"],
 ["two-views-of-the-sky", "who-covered-the-sun", "galileo-moving-earth", "editorial", "Compare how accounts of the sky answer for differences in what observers can see. This suggests a reading, not a claim of influence.", "NASA, eclipse geometry", "https://science.nasa.gov/eclipses/geometry/"],
 ['anti-caste-and-conversion','ambedkar-and-periyar-on-conversion','ambedkar-navayana','documented','Ambedkar’s speech of 15 October explains the significance he attached to the Nagpur conversion and the work ahead. The comparison with Periyar uses that same record alongside Periyar’s public account of Buddhism.','Ambedkar, Nagpur speech, 15 October 1956','https://www.baiae.org/babasaheb-ambedkars-speech-on-conversion-to-buddhism/'],
 ['moral-judgment-and-promises','can-everyone-be-wrong','kant-on-promises','editorial','The morality essay asks what would make a judgment true. Kant’s promise case asks which principle can guide the act. Read them together without treating the questions as interchangeable.','Kant, Groundwork of the Metaphysics of Morals, 4:421–422','https://web.stanford.edu/~jsabol/certainty/readings/kant_groundwork.pdf'],
 ['ajivika-records','ajivika-name-in-stone','early-sceptics-king','documented','The same Buddhist discourse attributes distinct answers to Makkhali Gosāla, Ajita Kesakambala and Sañjaya. Its account is not a transcript from their communities.','Sāmaññaphala Sutta, DN 2','https://www.dhammatalks.org/suttas/DN/DN02.html'],
 ['two-arguments-from-smoke','when-smoke-is-evidence','navya-nyaya-smoke-hill','editorial','Both readings use smoke to ask what connects a sign to a conclusion. This comparison does not claim that Annambhaṭṭa borrowed a particular argument from Dharmakīrti.','Dharmakīrti, Nyāyabindu, chapter 2','https://gretil.sub.uni-goettingen.de/gretil/corpustei/transformations/html/sa_dharmakIrti-nyAyabindu.htm'],
 ['mirror-and-elephant','kashmir-shaiva-recognition','the-elephant-that-wasnt-there','editorial','One image distinguishes a reflected city from its mirror; the other asks what it means for an elephant to appear without being there. Read the texts before treating their accounts of consciousness as equivalent.','Kṣemarāja, Pratyabhijñāhṛdaya 2 and commentary','https://gretil.sub.uni-goettingen.de/gretil/corpustei/transformations/html/sa_kSemarAja-pratyabhijJAhRdaya.htm'],
 ['nyaya-categories','vaisesika-white-cow','navya-nyaya-smoke-hill','documented','Annambhaṭṭa’s primer treats Vaiśeṣika categories and Nyāya inference within the same work. It is evidence of later joint study, not a claim that the two traditions started together.','Annambhaṭṭa, Tarkasaṃgraha, opening categories and section on inference','https://gretil.sub.uni-goettingen.de/gretil/1_sanskr/6_sastra/3_phil/nyaya/antarkau.htm'],
 ['vedanta-salt','ramanuja-and-qualified-nonduality','brahman-and-vedanta','documented','Rāmānuja’s Śrībhāṣya argues against reading “you are that” as a declaration that Brahman lacks all real distinctions.','Rāmānuja, Śrībhāṣya on Brahma Sūtra 1.1.1, trans. George Thibaut','https://www.ibiblio.org/sripedia/ebooks/sbe48/sbe48031.htm'],
 ['rakhigarhi-evidence','ancestry','pramana','editorial','The genome is evidence about one person. The Nyāya essay offers a vocabulary for asking what an inference from that evidence can support.','Shinde and colleagues, Cell (2019)','https://reich.hms.harvard.edu/sites/reich.hms.harvard.edu/files/inline-files/2019_Cell_ShindeNarasimhan_Rakhigarhi_1.pdf'],
 ['vedic-women','vedic-evidence','who-gets-to-leave','editorial','A wedding hymn makes wishes for a marriage. Read it alongside the words given to Sītā and Yaśodharā, asking what these genres can and cannot tell us about women’s lives.','Ṛgveda 10.85','https://en.wikisource.org/wiki/The_Hymns_of_the_Rigveda/Book_10/Hymn_85'],
 ['gender-caste','menstruation-and-religion','authority','editorial','What does a written rule authorise, and who can refuse it? Different forms of exclusion need not have the same history to raise that question.','Ambedkar, Annihilation of Caste, §20','https://ccnmtl.columbia.edu/projects/mmt/ambedkar/web/section_20.html'],
 ['ramakien','ramayana-around-the-world','ramayana-in-southeast-asia','documented','Thai Ramakien retellings rework an episode about the causeway to Lanka. The Thai text names a mermaid who does not appear in Vālmīki’s account of the causeway. This is a documented retelling, not proof of a single route of transmission.','Introduction to the Ramakien excerpts','https://poets.org/text/introduction-extracts-ramakien'],
 ['sarasvati','sarasvati-river','harappans-and-indo-aryans','open','River sediments can constrain reconstructions of channels in the north-west. They cannot, on their own, settle the identification of a river named in a particular hymn.','Singh and colleagues, Nature Communications (2017)','https://pmc.ncbi.nlm.nih.gov/articles/PMC5705636/'],
 ['sceptics-two-ends','pyrrho-and-the-naked-sages','early-sceptics-king','editorial','Pyrrho and Sañjaya are both reported as refusing to say whether things are so. Read the two reports side by side; neither shows that one borrowed from the other.','Diogenes Laertius, Lives 9.61–62','https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Diogenes_Laertius/Lives_of_the_Eminent_Philosophers/9/Pyrrho*.html'],
 ['greek-envoys','megasthenes-indica','heliodorus-pillar','documented','Both men were Greek envoys to Indian courts, about two centuries apart. Megasthenes survives only in later quotation; Heliodorus left his own inscription.','Heliodorus pillar inscription','https://en.wikipedia.org/wiki/Heliodorus_pillar'],
 ['weighing-the-heart','ptahhotep-and-maat','guardians-of-the-dead','documented','The weighing of the heart measures a life against Maat, the order that Ptahhotep’s advice teaches a man to keep.','Papyrus of Ani, Book of the Dead','https://artsandculture.google.com/asset/papyrus-from-the-book-of-the-dead-of-ani/UgHfZBaRoZAhvg'],
 ['what-is-up-to-us','epictetus-and-the-gita','yoga-in-the-gita','editorial','Epictetus separates what is up to us from what is not; Krishna tells Arjuna to act without a claim on the fruits. Compare the two without treating them as one doctrine.','Epictetus, Enchiridion 1','https://classics.mit.edu/Epictetus/epicench.html'],
 ['two-accounts-of-the-person','akan-person-and-community','yoruba-ori','editorial','Both essays ask which parts make up a person and what is settled before birth. The Akan and Yoruba answers differ, and so do the philosophers who interpret them.','Wingo, Akan Philosophy of the Person','https://plato.stanford.edu/entries/akan-person/'],
 ['women-who-asked','gargi-and-women-philosophers','women-and-buddhahood','editorial','Gārgī questions Yājñavalkya in public, and Buddhist texts debate whether a woman can become a Buddha. Ask what each kind of text lets women say, and who recorded it.','Bṛhadāraṇyaka Upaniṣad 3.6','https://sacred-texts.com/hin/sbe15/sbe15069.htm'],
 ['habit-and-inference','ghazali-and-ibn-rushd-on-cause','when-smoke-is-evidence','editorial','Al-Ghazālī asks whether fire must burn cotton; Dharmakīrti asks what licenses inferring fire from smoke. Compare the arguments without assuming contact between them.','Griffel, the seventeenth discussion','https://bpb-us-w2.wpmucdn.com/voices.uchicago.edu/dist/8/1597/files/2019/07/Griffel_Ch6_TheSeventeenthDiscussionofTheIncoherenceofthePhilosophers_fromAl-GhazalisPhilsophicalTheology.pdf'],
 ['patanjali-in-arabic','biruni-kitab-al-hind','patanjali-eight-limbs','documented','Al-Bīrūnī translated the Yoga Sūtras into Arabic as the Kitāb Pātanjal, recasting them as questions and answers.','Lawrence, Encyclopaedia Iranica','https://www.iranicaonline.org/articles/biruni-abu-rayhan-viii'],
 ['upanishads-in-persian-link','dara-shikoh-two-seas','brahman-and-vedanta','editorial','Dārā’s Persian Upanishads read the texts close to Advaita, through a Sufi belief in the unity of being. Read his claim beside the Vedānta essay’s account of the schools.','Schimmel, Encyclopaedia Iranica','https://iranicaonline.org/articles/dara-sokoh'],
 ['mughal-court-and-faith','akbar-house-of-worship','dara-shikoh-two-seas','documented','Akbar’s policy of peace with all and his great-grandson Dārā’s reading of the Upanishads belong to the same Mughal argument about faith and rule.','S. M. Ikram, Religion at Akbar’s Court','https://franpritchett.com/00islamlinks/ikram/part2_12.html'],
 ['self-without-body','ibn-sina-floating-man','atma-and-the-soul','editorial','The floating man looks for a self that remains when the body is set aside; Indian debates about ātman ask a related question. The comparison claims no contact.','Alwishah, Floating Man Arguments','https://pzacad.pitzer.edu/aalwisha/pdfs/Ibn_Sina_on_Floating_Man_Arguments.pdf'],
 ['two-alvars','andal-worn-garland','nammalvar-tamil-veda','documented','Both poets’ hymns stand in the Nālāyira Divya Prabandham, and both use the voice of a girl in love with Viṣṇu: Āṇṭāḷ in her own name, Nammāḻvār by borrowing it.','Nammāḻvār and the Divya Prabandham','https://en.wikipedia.org/wiki/Nammalvar'],
 ['akam-to-bhakti','sangam-red-earth-and-rain','andal-worn-garland','documented','Āṇṭāḷ’s Nācciyār Tirumoḻi draws on the akam conventions of the Sangam love poems: the pining heroine, the messenger birds, the worried mother.','Āṇṭāḷ’s works','https://en.wikipedia.org/wiki/Andal'],
 ['poets-against-priests','tukaram-river-and-road','singing-kabir','editorial','Tukārām and Kabīr both mock ritual and caste pride in songs that crowds still sing. Read their verses separately; the comparison claims no contact.','Tukārām’s critiques of caste','https://en.wikipedia.org/wiki/Tukaram'],
 ['dancing-among-the-dead','karaikkal-ammaiyar','guardians-of-the-dead','editorial','Kāraikkāl Ammaiyār places Śiva’s dance in the cremation ground among ghouls. Compare her with the guardians of the dead in other traditions.','Periya Purāṇam account','https://shaivam.org/devotees/the-history-of-karaikkal-ammaiyar-peyaar'],
 ['three-aims-in-tamil','tirukkural-seven-words','four-aims','editorial','The Kural’s three books, on virtue, wealth and love, follow three of the four aims of life. Its silence on the fourth, liberation, has been read in more than one way.','The Kural’s structure','https://en.wikipedia.org/wiki/Kural'],
 ['phule-to-ambedkar','phule-gulamgiri','ambedkar-navayana','documented','Ambedkar named Phule as one of his three teachers and dedicated Who Were the Shudras? to his memory.','Phule’s legacy','https://en.wikipedia.org/wiki/Jyotirao_Phule'],
 ['vaikom-and-periyar','narayana-guru-mirror','ambedkar-and-periyar-on-conversion','documented','Periyār went to Vaikom, was jailed there twice and was later called the hero of Vaikom.','The Vaikom Satyāgraha','https://en.wikipedia.org/wiki/Vaikom_Satyagraha'],
 ['reading-or-leaving-scripture','rammohun-roy-and-sati','phule-gulamgiri','editorial','Roy argued from the law books against satī; Phule treated the scriptures as tools of domination and left them. Two strategies against the same authorities.','Rammohun Roy’s writings','https://en.wikipedia.org/wiki/Ram_Mohan_Roy'],
 ['widows-and-reform','rammohun-roy-and-sati','pandita-ramabai','editorial','The satī debate rarely heard widows; Ramabai, herself a widow, built a home and school for them sixty years later.','Pandita Ramabai’s life','https://en.wikipedia.org/wiki/Pandita_Ramabai'],
 ['calamity-and-cause','tagore-and-gandhi','ghazali-and-ibn-rushd-on-cause','editorial','Tagore’s physical causes against Gandhi’s divine chastisement echo an older argument about whether nature has causes of its own. The comparison claims no influence.','Tagore’s letters of 1934','https://www.themarginalian.org/2013/01/30/tagore-gandhi-letters/'],
 ['indian-muslims-on-hindu-thought','iqbal-reconstruction','dara-shikoh-two-seas','editorial','Dara Shikoh read the Upaniṣads as a hidden book of one God; Iqbal praised Rama and met a Hindu sage in Javid Nama. Read each in his own century.','Javid Nama in Encyclopaedia Iranica','https://www.iranicaonline.org/articles/javid-nama'],
 ['ships-to-the-indus','meluhha-ships-to-akkad','harappan-city','documented','Indus carnelian beads at Ur and Indus seals in Mesopotamia tie the Harappan cities to the Meluhha of the cuneiform texts.','Indus–Mesopotamia relations','https://en.wikipedia.org/wiki/Indus-Mesopotamia_relations'],
 ['a-lost-language','meluhha-ships-to-akkad','indus-signs','editorial','A seal names an interpreter of Meluhhan; the Indus script that may record that language is still unread.','Indus–Mesopotamia relations','https://en.wikipedia.org/wiki/Indus-Mesopotamia_relations'],
 ['rta-and-asha','zarathustra-gathas','asura-and-ahura','documented','Avestan aša and ahura are the same words as Vedic ṛta and asura, used with different gods.','Kuiper on ahura','https://iranicaonline.org/articles/ahura-1-type-of-deity'],
 ['body-as-self','asura-and-ahura','brahman-and-vedanta','editorial','In the Chāndogya, the asura Virocana stops at the body as the self while Indra goes on asking. Read beside the Upaniṣadic search for the self.','Chāndogya Upaniṣad 8.8.5','https://www.wisdomlib.org/hinduism/book/chandogya-upanishad-english/d/doc239463.html'],
 ['ranked-justice','hammurabi-stele','what-manu-made-sacred','editorial','Hammurabi’s laws and the Manusmṛti both set penalties by rank. The two systems are unrelated in origin.','Hammurabi’s laws 196 to 199','https://avalon.law.yale.edu/ancient/hamcode.asp'],
 ['women-who-wrote-and-asked','enheduanna-first-author','gargi-and-women-philosophers','editorial','Enheduanna signs her hymns; Gārgī questions Yājñavalkya. Both survive in texts compiled long after them.','Enheduanna in National Geographic','https://www.nationalgeographic.com/history/article/enheduanna-princess-first-author'],
 ['flood-and-death','gilgamesh-and-manus-flood','guardians-of-the-dead','editorial','Gilgamesh hears the flood story while trying to escape death. Read beside other traditions’ guardians of the dead.','Śatapatha Brāhmaṇa I.8.1','https://sacred-texts.com/hin/sbr/sbe12/sbe1234.htm'],
 ['who-may-be-freed','jain-women-and-liberation','gargi-and-women-philosophers','editorial','Jain monks argued whether women can be liberated; Gārgī questioned the sages herself. Both are recorded by men.','Jaini’s translations','https://publishing.cdlib.org/ucpressebooks/public/book/gender-and-salvation-jaina-debates-on-the-spiritual-liberation-of-women.html'],
 ['the-last-vow','sallekhana-and-the-law','jain-vows','documented','Sallekhanā is the supplementary vow that closes the householder’s and mendicant’s vows.','Sallekhanā','https://en.wikipedia.org/wiki/Sallekhana'],
 ['birds-and-the-dead','towers-of-silence','guardians-of-the-dead','editorial','The dakhma leaves the dead to birds and sun; other traditions guard the dead with dogs, gods and bridges.','Towers of silence','https://en.wikipedia.org/wiki/Tower_of_Silence'],
 ['parsi-arrival-and-belonging','who-is-a-parsi','sugar-in-the-milk','editorial','The story of settlement at Sanjan is often read as a promise not to convert others, which bears on the rule against converts.','Sharafi on the Parsi Panchayat case','https://safarmer.com/Indo-Eurasian/Sharafi.2007.pdf'],
 ['kabir-in-two-places','bhagats-in-the-granth','singing-kabir','documented','Kabīr’s songs survive in the Guru Granth Sahib and in the folk singing of Malwa.','The bhagats','https://en.wikipedia.org/wiki/Bhagat'],
 ['kitchen-at-guru-ka-bagh','gurdwara-reform-movement','langar-and-caste','documented','The Akālīs were arrested at Guru kā Bāgh for cutting wood for the community kitchen.','The Gurdwara Reform Movement','https://en.wikipedia.org/wiki/Gurdwara_Reform_Movement'],
 ['two-minority-marriage-laws','anand-karaj-and-the-law','who-is-a-parsi','editorial','Sikh and Parsi marriage laws both show how a minority’s rite becomes a legal category.','Anand Marriage Act','https://en.wikipedia.org/wiki/Anand_Marriage_Act'],
 ['cochin-teacher','bene-israel','cochin-copper-plates','documented','A Cochin Jew, David Rahabi, is remembered as the teacher who brought the Bene Israel rabbinic practice.','The Bene Israel','https://en.wikipedia.org/wiki/Bene_Israel'],
 ['two-small-communities','bene-israel','who-is-a-parsi','editorial','Both communities had their membership tested by an outside authority, a rabbinate and a court.','The Bene Israel','https://en.wikipedia.org/wiki/Bene_Israel'],
 ['hul-to-ulgulan','santal-hul-1855','birsa-munda-ulgulan','editorial','Two risings against moneylenders and landholders, forty-four years apart, each followed by a tenancy law.','The Santal rebellion','https://en.wikipedia.org/wiki/Santal_rebellion'],
 ['birsa-and-the-census','birsa-munda-ulgulan','sarna-census-code','editorial','Birsa’s reform of Munda religion is one of the histories behind the demand for a Sarna census code.','Birsa Munda','https://en.wikipedia.org/wiki/Birsa_Munda'],
 ['babylonian-job','ludlul-righteous-sufferer','justice-after-death','editorial','Both ask why the righteous suffer, one answering with recovery in this life, the other with judgement after it.','Ludlul','https://en.wikipedia.org/wiki/Ludlul_b%C4%93l_n%C4%93meqi'],
 ['two-priestesses-of-ur','ennigaldi-museum','enheduanna-first-author','documented','Nabonidus revived the office of high priestess of Nanna that Enheduanna had held, and installed his daughter in it.','Ennigaldi-Nanna’s museum','https://en.wikipedia.org/wiki/Ennigaldi-Nanna%27s_museum'],
 ['nature-good-or-bad','xunzi-human-nature','child-at-the-well','documented','Xunzi wrote his chapter on human nature as a direct reply to Mencius.','Xunzi','https://en.wikipedia.org/wiki/Xunzi_(philosopher)'],
 ['tests-for-office','keju-and-the-ics','what-a-king-owed','editorial','China tested officials on texts; Indian treatises tested ministers on loyalty.','Imperial examination','https://en.wikipedia.org/wiki/Imperial_examination'],
 ['poet-and-pilgrims','tagore-in-china-1924','chinese-travellers-in-india','editorial','Tagore invoked the Buddhist pilgrims who walked between China and India as the precedent for his visit.','Das on Tagore in China','https://ignca.gov.in/?p=31612'],
 ['family-and-office','filial-piety-xiao','confucius-family-and-public-life','documented','Han rulers recommended men for office as filial, joining family duty to public service.','Filial piety','https://en.wikipedia.org/wiki/Filial_piety'],
 ['wu-wei-and-the-gita','daodejing-in-sanskrit','yoga-in-the-gita','editorial','A Kāmarūpa reader of the Sanskrit Daodejing would have had the Gītā’s action without attachment to set beside wu wei.','Cheng Xuanying and the translation','https://en.wikipedia.org/wiki/Cheng_Xuanying'],
 ['dreams-and-the-self','butterfly-dream','brahman-and-vedanta','editorial','Gauḍapāda’s dream argument leads to the one self; Zhuangzi’s leads to no final self at all.','Zhuangzi','https://plato.stanford.edu/entries/zhuangzi/'],
 ['xuanzang-and-the-daoists','daodejing-in-sanskrit','laozi-goes-west','documented','The same rivalry between Buddhists and Daoists shaped both the translation of 647 and the debates over the Conversion of the Barbarians.','The Huahujing','https://en.wikipedia.org/wiki/Huahujing'],
 ['envoys-and-elixirs','bogar-and-the-elixir','chinese-travellers-in-india','documented','Wang Xuance travelled the same routes as the pilgrims and brought an elixir maker back to Chang’an.','Wang Xuance','https://en.wikipedia.org/wiki/Wang_Xuance'],
 ['sacred-geometry','vastu-and-feng-shui','shrines-and-temples-in-japan','editorial','Shrines in Japan and temples in India both fit buildings to a reading of sacred space and direction.','Vāstu śāstra','https://en.wikipedia.org/wiki/Vastu_shastra'],
 ['river-goddess-abroad','sarasvati-and-benten','sarasvati-river','documented','The Vedic river goddess became Benzaiten after travelling through the Golden Light Sutra.','Benzaiten','https://en.wikipedia.org/wiki/Benzaiten'],
 ['kami-guard-the-buddha','bodhisena-and-the-great-buddha','shrines-and-temples-in-japan','documented','The kami Hachiman’s support for the Great Buddha began the long combination of kami and buddhas that Meiji broke apart.','Tōdai-ji','https://en.wikipedia.org/wiki/T%C5%8Ddai-ji'],
 ['forest-gods-renewed','ise-and-puri-renewal','sarna-sacred-grove','editorial','Jagannātha’s neem trees, found near anthills by forest signs, recall the sacred groves of Adivasi worship.','Nabakalebara','https://en.wikipedia.org/wiki/Nabakalebara'],
 ['judges-of-the-dead','radhabinod-pal-and-yasukuni','justice-after-death','editorial','A shrine that honours the war dead as kami and a judge who refused the victors’ verdict raise the question of who judges the dead.','Yasukuni Shrine','https://en.wikipedia.org/wiki/Yasukuni_Shrine'],
 ['yama-to-enma','indian-gods-in-japan','guardians-of-the-dead','documented','Yama entered Japanese Buddhism as Enma, judge of the dead, in the same mandalas that carried Gaṇeśa and Mahākāla.','Daikokuten','https://en.wikipedia.org/wiki/Daikokuten'],
 ['merchant-witnesses','afanasy-nikitin','biruni-kitab-al-hind','editorial','Two outsiders described India within a few centuries: a Persian scholar who learned Sanskrit and a Russian trader who learned to pray in borrowed words.','Afanasy Nikitin','https://en.wikipedia.org/wiki/Afanasy_Nikitin'],
 ['the-name-repeated','jesus-prayer-and-japa','singing-kabir','editorial','Kabīr praised the inner repetition of the name and mocked beads turned without attention.','Jesus Prayer','https://en.wikipedia.org/wiki/Jesus_Prayer'],
 ['pepper-and-churches','cosmas-indicopleustes','muziris-and-the-red-sea','documented','Cosmas wrote about the same pepper coast that Roman ships had reached from the Red Sea.','Cosmas Indicopleustes','https://en.wikipedia.org/wiki/Cosmas_Indicopleustes'],
 ['from-persia-to-antioch','cosmas-indicopleustes','malankara-church-dispute','documented','The church Cosmas found with Persian bishops later turned to Antioch after the oath of 1653.','The Coonan Cross Oath','https://en.wikipedia.org/wiki/Coonan_Cross_Oath'],
 ['two-sister-churches','malankara-church-dispute','the-books-ethiopia-kept','documented','The Malankara and Ethiopian churches both belong to the Oriental Orthodox communion.','Malankara Orthodox Syrian Church','https://en.wikipedia.org/wiki/Malankara_Orthodox_Syrian_Church'],
 ['sudden-school','samye-debate','bodhidharma','documented','Moheyan taught the sudden awakening of the Chan school, which names Bodhidharma as its first patriarch.','Samye Debate','https://en.wikipedia.org/wiki/Samye_Debate'],
 ['stages-of-the-path','samye-debate','atisha-goes-to-tibet','editorial','Kamalaśīla’s gradual path at Samye and Atiśa’s Lamp for the Path both set out stages of practice for Tibetans.','Atiśa','https://en.wikipedia.org/wiki/Atisa'],
 ['logic-recovered','rahul-sankrityayan-manuscripts','when-smoke-is-evidence','documented','Sāṅkṛtyāyan recovered Dharmakīrti’s Pramāṇavārttika in Sanskrit, the central work of Buddhist reasoning about inference.','Rahul Sankrityayan','https://en.wikipedia.org/wiki/Rahul_Sankrityayan'],
 ['the-sea-road','nalanda-and-borobudur','atisha-goes-to-tibet','editorial','The Javanese king’s monastery at Nālandā and Atiśa’s twelve years in Sumatra follow the same sea route between Bengal and Suvarṇadvīpa.','Atiśa','https://en.wikipedia.org/wiki/Atisa'],
 ['nalanda-in-exile','dharamsala-1959','nalanda-and-borobudur','editorial','The Dalai Lama calls Tibetan Buddhism the Nālandā tradition; the copper plate shows Nālandā drawing patrons from overseas a thousand years earlier.','14th Dalai Lama','https://en.wikipedia.org/wiki/14th_Dalai_Lama'],
 ['books-come-home','dharamsala-1959','rahul-sankrityayan-manuscripts','editorial','The Sarnath institute set out to put Buddhist texts kept in Tibetan back into Indian languages, the work Sāṅkṛtyāyan began with manuscripts.','Central University of Tibetan Studies','https://en.wikipedia.org/wiki/Central_University_of_Tibetan_Studies'],
 ['image-from-the-text','devi-mahatmya','durga-puja-in-kolkata','documented','The Kolkata images show the Devī Māhātmya’s central scene, the killing of Mahiṣāsura.','Devi Mahatmya','https://en.wikipedia.org/wiki/Devi_Mahatmya'],
 ['mothers-to-yoginis','devi-mahatmya','chausath-yogini-temples','documented','The sixty-four yoginīs are said to derive from the Mothers who fight beside the Goddess in the Devī Māhātmya.','Yogini','https://en.wikipedia.org/wiki/Yogini'],
 ['bleeding-goddess','kamakhya-and-ambubachi','menstruation-and-religion','editorial','Ambubachi celebrates a goddess’s menstruation while many temples bar menstruating women.','Ambubachi Mela','https://en.wikipedia.org/wiki/Ambubachi_Mela'],
 ['umas-homecoming','ramprasad-sings-to-kali','durga-puja-in-kolkata','documented','Rāmprasād is counted the first great poet of the Āgamanī songs that welcome Umā home at Durgā Pūjā.','Ramprasad Sen','https://en.wikipedia.org/wiki/Ramprasad_Sen'],
 ['chakras-on-film','arthur-avalon-and-tantra','when-yoga-went-on-film','editorial','Both essays follow how yoga was presented to new audiences in the early twentieth century.','Chakra','https://en.wikipedia.org/wiki/Chakra'],
 ['mahishasura-remembered','devi-mahatmya','santal-jaher-than','documented','Santal and Asur communities mourn Mahiṣāsura as an ancestor during Durgā Pūjā.','Mahishasura','https://en.wikipedia.org/wiki/Mahishasura'],
 ['state-manuals','arthashastra-rediscovered','what-a-king-owed','editorial','The epic’s questions about a king’s duty meet the Arthaśāstra’s practical rules for running a kingdom.','Arthashastra','https://en.wikipedia.org/wiki/Arthashastra'],
 ['measuring-the-state','arthashastra-rediscovered','todar-mal-measures-the-land','editorial','Both texts imagine a state that measures, records and taxes every source of revenue.','Todar Mal','https://en.wikipedia.org/wiki/Todar_Mal'],
 ['tables-and-sky','jai-singh-and-jantar-mantar','who-covered-the-sun','editorial','Jai Singh tried to correct the eclipse predictions that Indian astronomers had computed since Āryabhaṭa.','Jantar Mantar, Jaipur','https://en.wikipedia.org/wiki/Jantar_Mantar,_Jaipur'],
 ['astronomers-who-computed','kerala-school-infinite-series','jai-singh-and-jantar-mantar','editorial','Kerala’s mathematicians and Jai Singh’s court both worked to make astronomical positions more accurate.','Kerala school','https://en.wikipedia.org/wiki/Kerala_school_of_astronomy_and_mathematics'],
 ['young-bengal','radhanath-sikdar-and-everest','rammohun-roy-and-sati','editorial','Sikdar’s Young Bengal circle grew up in the Calcutta of Rammohun Roy’s reforms.','Radhanath Sikdar','https://en.wikipedia.org/wiki/Radhanath_Sikdar'],
 ['medicine-travels','sushruta-and-the-nose','biruni-kitab-al-hind','documented','Suśruta’s text reached Baghdad in Arabic, part of the movement of Indian learning into the Islamic world that al-Bīrūnī later described.','Sushruta Samhita','https://en.wikipedia.org/wiki/Sushruta_Samhita'],
 ['non-self','self','what-is-emptiness','editorial','Read Hume’s account of perception beside the chariot argument in the Questions of King Milinda. This is a comparison between arguments, not a claim that Hume read the Buddhist text.','Hume, A Treatise of Human Nature, 1.4.6','https://davidhume.org/texts/t/1/4/6'],
];
const legacy={
 'change-ancestry-evidence':'rakhigarhi-evidence',
 'change-evidence-gender':'vedic-women',
 'change-gender-caste':'gender-caste',
};
const safeId=/^[a-z0-9]+(?:-[a-z0-9]+)*$/;
function model({E,groups}) {
 const articles=new Map(E.map(x=>[x.slug,x]));
 const known=slug=>{if(!articles.has(slug))throw Error('Map points to an unpublished essay: '+slug);return slug;};
 const allowedSchools=new Set(schools.map(s=>s[0]));
 for(const x of E)if(x.schoolMap!==undefined&&(!Array.isArray(x.schoolMap)||x.schoolMap.some(s=>!allowedSchools.has(s))))throw Error('Unknown schoolMap entry: '+x.slug);
 const routes=[];
 const annotations=new Map();
 for(const [id,title,intro,required,optional=[]] of schools){
   const stops=[...new Set([...required.map(known),...optional.filter(s=>articles.has(s)),...E.filter(x=>x.schoolMap?.includes(id)).map(x=>x.slug)])];
   if(stops.length)routes.push({id:'school-'+id,view:'school',title,intro,stops});
 }
 for(const {id,label,topic,intro,stops} of questions){
   routes.push({id,view:'question',title:label,topic,intro,stops:stops.map(([s])=>known(s))});
   for(const [slug,label,note,source,href] of stops){
     const list=annotations.get(slug)||[];
     list.push({route:id,label,note,source,href});annotations.set(slug,list);
   }
 }
 const catalogueCovered=new Set();
 for(const [groupId,title,intro,slugs] of groups){
   const [id,label]=questionByGroup[groupId]||['subject-'+groupId,title];
   const stops=[...new Set(slugs.map(known))];stops.forEach(s=>catalogueCovered.add(s));
   if(stops.length)routes.push({id,view:'question',title:label,topic:title,intro,stops});
 }
 const ungrouped=E.map(x=>x.slug).filter(s=>!catalogueCovered.has(s));
 if(ungrouped.length)routes.push({id:'further-essays',view:'question',title:'Further Essays',intro:'More questions from the notebook.',stops:ungrouped});
 const connectionIds=new Set();
 for(const [id,a,b,type,note,source,url] of connections){
   if(!safeId.test(id)||connectionIds.has(id)||a===b||!relationTypes[type]||!note||!source||!url.startsWith('https://'))throw Error('Invalid map connection: '+id);
   connectionIds.add(id);known(a);known(b);
 }
 const routeIds=new Set();
 for(const row of routes){
   if(!safeId.test(row.id)||routeIds.has(row.id))throw Error('Invalid or duplicate map line: '+row.id);
   routeIds.add(row.id);
 }
 return {articles,routes,annotations,connections,relationTypes,legacy};
}
module.exports={model,schools};
