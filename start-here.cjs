// Curated triples. Each week mixes subjects; keep the catalogue below unchanged.
const rounds=[
 [
  ['what-manu-made-sacred','At Mahad, a campaign for the right to draw water turned into a public challenge to Manu.'],
  ['what-is-emptiness','The king can point to the wheels and the axle. Nāgasena asks him to point to the chariot.'],
  ['the-books-ethiopia-kept','An Ethiopian manuscript preserves two books also found in fragments at Qumran.']
 ],
 [
  ['ancestry','One burial yielded DNA. It could tell us about ancestry, but not which language the person spoke.'],
  ['women-and-buddhahood','In the grove, Somā answers a challenge to a woman’s capacity for awakening.'],
  ['what-we-wear','A coat with embroidered poppies and a sari as seen on screen.']
 ],
 [
  ['carpenter-from-nazareth','In Mark, the neighbours call Jesus a carpenter. In Matthew, they call him a carpenter’s son.'],
  ['menstruation-and-religion','A temple notice gives two different reasons a woman might stop at a doorway.'],
  ['sarasvati-river','A Rigvedic river, a pilgrimage site and a channel beneath the plains.']
 ],
 [
  ['karna-debt','Duryodhana makes Karna a king. Years later, Kunti asks him to change sides.'],
  ['neti-neti','Maitreyī is offered a share of the property. She asks what it can buy.'],
  ['sugar-in-the-milk','The version with a bowl of milk is better known than the Persian poem about the landing.']
 ],
 [
  ['ashoka-after-kalinga','The edicts in Kalinga itself omit the passage about remorse.'],
  ['jain-vows','A mendicant and a householder make different promises about non-harm.'],
  ['rabbinic-disagreement','A rabbi calls a carob tree as his witness. The others refuse to take it as proof.']
 ],
 [
  ['when-verse-became-song','Listen to three ways of singing the same invitation to Agni.'],
  ['what-you-leave-in-the-field','The Torah tells a landowner to leave part of the crop for others to gather.'],
  ['cochin-copper-plates','The Cochin plates name the recipient of a royal grant and the privileges he was given.']
 ] ,
 [
  ['langar-and-caste','The hymn remembers Khivi and the kheer. The village study asks who got to sit in the row.'],
  ['galileo-moving-earth','On the first night Galileo saw three lights beside Jupiter. The next night they had moved.'],
  ['sarna-census-code','Sarna is missing from the main census table. Nearly fifty lakh people are counted by name in its appendix.']
 ]
];
rounds.splice(1,0,...[[["cooking-pots", "A pot can travel far from where it was made. The food that passed through it leaves a different trail."], ["what-a-king-owed", "Read a king’s duties alongside the questions asked by the people left to mourn."], ["keeladi-on-the-vaigai", "At Keeladi, a date from charcoal and a date for writing are different claims."]], [["worship-before-temples", "A hearth, a hymn and a temple leave different evidence about worship."], ["people-who-worked-iron", "Start with a trace of ironworking, then ask how the skill and its rewards were shared."], ["ani-and-asi", "Where the two ancestry labels came from, and what ancient DNA changed."]], [["cow-and-working-ox", "Some evidence points towards a dairy. Other clues lead towards the field and the cart."], ["brahmins-birth-and-work", "A grant shows how land and learning could be tied to status. See where the records take us beyond the grant."], ["what-horses-were-for", "Look past the rider to the stable and the work that went into keeping a horse."]]]);
rounds.splice(4,0,...[[["herders-and-farmers", "Footprints in a cattle pen, traces of fodder in teeth, and what a flock finds in a field after harvest."], ["confucius-family-and-public-life", "Confucius and a local lord disagree about a stolen sheep. Their exchange asks where obligations to family meet the duties of public office."], ["ramayana-in-southeast-asia", "Fish undo a bridge in Thailand, Sītā writes a letter in Java, and Cambodian storytellers work behind a screen."]], [["who-did-the-work", "A woman’s address on a temple wall, a deposit with weavers, and the people whose work was harder to put on record."], ["daoism-and-wu-wei", "Cook Ding slows down at the difficult part. The Daodejing asks what a ruler could learn from giving things room to take their course."], ["buddhism-around-the-world", "A sapling, a printed scroll and a congregation made by migrants show what it took to give Buddhist practice a home."]], [["who-got-the-water", "A broken dam, a tank committee and a march to the water’s edge ask different questions about who a water source was for."], ["chinese-travellers-in-india", "A ship in trouble, a monastery gate and a bundle of lessons sent home. Read Faxian, Xuanzang and Yijing side by side."], ["shrines-and-temples-in-japan", "A deer in a shrine painting, a government order and a survey tell different stories about religion in Japan."]], [["who-cleaned-the-streets", "A brick drain at Mohenjo-daro tells us where wastewater went. It takes other evidence to find out whose work made a city clean."], ["ramayana-around-the-world", "An undated Malay copy, a painted leaf from Mewar, and the Ramleela grounds at Felicity in Trinidad."], ["religions-of-russia", "A walk in Kazan, a Buddhist temple in Elista and an Orthodox account of what a human life can become."]], [["the-salt-road", "Boats loaded with paddy, a line of camels at Sambhar, and the salt Gandhi said people should be able to take from the coast."], ["a-night-on-the-road", "A ferry on the Tāpi, water on both banks, and the work that made it possible to arrive somewhere."], ["who-gets-to-leave", "Two stories of leaving, read from the side of the people asked to stay."]]]);
rounds.splice(1,0,[
 ['traditions-of-smoking','Follow a jewelled pipe to Akbar’s court, then look at who carried the hookahs and who did the work at home.'],
 ['women-and-buddhahood','In the grove, Somā answers a challenge to a woman’s capacity for awakening.'],
 ['what-you-leave-in-the-field','The Torah tells a landowner to leave part of the crop for others to gather.']
]);
rounds.splice(1,0,[
 ['what-stories-can-tell-us-about-the-past', 'A song wakes Sītā and Rāma. What can it tell us about the people who sang it?'],
 ...rounds[1].slice(1)
]);
rounds.push(
 [
  ['ptahhotep-and-maat','An old vizier asks to retire, then tells his son that wisdom can be found among the women at the grindstone.'],
  ['muziris-and-the-red-sea','A Tamil name scratched high on a wall in the Valley of the Kings.'],
  ['zera-yacob-hatata','A scholar hides in a cave by a river and asks how to choose between faiths that all claim to be right.']
 ],
 [
  ['akan-person-and-community','Two crocodiles share one stomach. Can a human being fail to be a person?'],
  ['yoruba-ori','Three friends choose their heads before birth. One kneels first.'],
  ['malik-ambar-and-the-siddis','A Mughal painting shoots arrows at the head of a general who was still alive.']
 ],
 [
  ['guardians-of-the-dead','Run past the two four-eyed dogs, a Vedic hymn tells the dead.'],
  ['the-books-ethiopia-kept','An Ethiopian manuscript preserves two books also found in fragments at Qumran.'],
  ['justice-after-death','What different traditions say happens to a wrongdoer after death.']
 ]
);
rounds.push(
 [
  ['gargi-and-women-philosophers','Gārgī rises in a king’s assembly with two questions, like a warrior with two arrows.'],
  ['pyrrho-and-the-naked-sages','In a storm at sea, a philosopher points to a pig that keeps eating.'],
  ['megasthenes-indica','A Greek envoy counts the gates of Pāṭaliputra and the kinds of people inside.']
 ],
 [
  ['plato-myth-of-metals','Plato’s myth of gold, silver and iron, and Ambedkar’s answer to it.'],
  ['heliodorus-pillar','A Greek ambassador from Taxila calls himself a devotee of Vāsudeva.'],
  ['epictetus-and-the-gita','A former slave and Kṛṣṇa on what is, and is not, up to us.']
 ],
 [
  ['socrates-and-the-buddha','A jury in Athens hears a man say the unexamined life is not worth living.'],
  ['neti-neti','Maitreyī is offered a share of the property. She asks what it can buy.'],
  ['women-and-buddhahood','In the grove, Somā answers a challenge to a woman’s capacity for awakening.']
 ]
);
rounds.push(
 [
  ['biruni-kitab-al-hind','A scholar at a conqueror’s court learns Sanskrit and promises to report Hindu ideas exactly as they are.'],
  ['ibn-sina-floating-man','Imagine you were created in midair, blind and touching nothing. Would you know you exist?'],
  ['ghazali-and-ibn-rushd-on-cause','Has anyone ever seen fire make cotton burn?']
 ],
 [
  ['akbar-house-of-worship','An emperor seats his scholars on four sides of a hall, and they fight over the seating.'],
  ['dara-shikoh-two-seas','A prince calls the Upanishads the hidden book of the Qurʾān, and is executed for apostasy.'],
  ['ibn-khaldun-muqaddimah','A historian is lowered over the walls of Damascus to meet the conqueror his theory predicted.']
 ]
);
rounds.push(
 [
  ['sangam-red-earth-and-rain','Two strangers fall in love. What could my mother be to yours?'],
  ['tirukkural-seven-words','Tolstoy quotes a Tamil couplet to a Bengali revolutionary, and Gandhi reads the letter.'],
  ['karaikkal-ammaiyar','A wife whose husband fled from her asks God to make her a ghoul.']
 ],
 [
  ['andal-worn-garland','A girl tries on the god’s garland every morning before her father offers it.'],
  ['tukaram-river-and-road','A poet is made to sink his notebooks in a river. Thirteen days later they float back up.'],
  ['nammalvar-tamil-veda','A silent boy in a tamarind tree is asked a riddle about a small thing in a dead body.']
 ]
);
rounds.push(
 [
  ['rammohun-roy-and-sati','A scholar answers the priests who defend widow-burning by quoting their own law books.'],
  ['phule-gulamgiri','A gardener’s son is thrown out of a wedding and opens a school for girls the same year.'],
  ['pandita-ramabai','A young widow tells a government commission what educated men really think of educating women.']
 ],
 [
  ['narayana-guru-mirror','A teacher from a caste barred from temples walks into a river and comes out with a god.'],
  ['tagore-and-gandhi','Two friends argue in print over whether an earthquake can be a punishment for sin.'],
  ['iqbal-reconstruction','The poet who wrote India’s favourite patriotic song asks for a new state in the north-west.']
 ]
);
rounds.push(
 [
  ['asura-and-ahura','Two pupils look at themselves in a pan of water. One decides that the body is the self.'],
  ['zarathustra-gathas','A prophet asks his god who holds up the earth and gives the stars their way.'],
  ['meluhha-ships-to-akkad','A king boasts that ships from a faraway land tie up at his quay. The land was probably India.']
 ],
 [
  ['gilgamesh-and-manus-flood','A fish in a man’s washing water warns him that a flood is coming.'],
  ['hammurabi-stele','A king promises that the strong shall not harm the weak, then sets a price on a slave’s eye.'],
  ['enheduanna-first-author','A priestess driven from her temple is handed a dagger and told it suits her.']
 ]
);
rounds.push(
 [
  ['jain-women-and-liberation','Monks argue for a thousand years over whether a woman can be freed from rebirth.'],
  ['sallekhana-and-the-law','A court calls an old Jain vow suicide. Three weeks later another court stops it.'],
  ['towers-of-silence','A painkiller given to cattle empties the sky over a Parsi burial ground.'],
  ['who-is-a-parsi','A Frenchwoman is initiated as a Zoroastrian, and a court asks whether she can be a Parsi.']
 ],
 [
  ['bhagats-in-the-granth','A Guru puts the songs of a cobbler and a Sufi into his scripture.'],
  ['gurdwara-reform-movement','Reformers walk into a shrine to take it back, and the keeper’s men open fire.'],
  ['anand-karaj-and-the-law','A couple walk four times around a book. A law has to say whether they are married.']
 ]
);
rounds.push(
 [
  ['bene-israel','Villagers on the Konkan coast keep one day of rest for centuries, and a visitor from Cochin tells them why.'],
  ['birsa-munda-ulgulan','A young Munda preacher tells his people to stop paying rent, and on Christmas Eve they rise.'],
  ['santal-hul-1855','A sal branch passes from village to village, and ten thousand people gather under two brothers.']
 ],
 [
  ['ludlul-righteous-sufferer','A Babylonian noble keeps every rite and loses everything, and asks who can know the gods.'],
  ['ennigaldi-museum','A princess in ancient Ur keeps objects that were already a thousand years old.']
 ]
);
rounds.push(
 [
  ['xunzi-human-nature','A Confucian teacher says people are born bad, and his students go on to build an empire of punishments.'],
  ['keju-and-the-ics','Men are locked in brick cells for three days, and the idea ends up deciding who governs India.'],
  ['tagore-in-china-1924','A Nobel poet lands in Shanghai to talk of friendship, and students hand out leaflets against him.'],
  ['filial-piety-xiao','A court in China orders a daughter to visit her mother every two months.']
 ]
);
rounds.push(
 [
  ['daodejing-in-sanskrit','A king in Assam asks for a Chinese book, and its translators fight over the first word.'],
  ['butterfly-dream','A philosopher wakes from a dream of being a butterfly and cannot say which he is.'],
  ['laozi-goes-west','A sage rides out of China, and centuries later his followers say he became the Buddha.']
 ],
 [
  ['bogar-and-the-elixir','A Tamil saint is said to have gone to China, and a Chinese emperor dies after taking an Indian elixir.'],
  ['vastu-and-feng-shui','A laughing Buddha by the door and a kitchen in the southeast: two sciences of the house in one flat.']
 ]
);
rounds.push(
 [
  ['sarasvati-and-benten','In a cave in Kamakura people wash their money in a spring sacred to Sarasvatī.'],
  ['bodhisena-and-the-great-buddha','A monk from Madurai climbs a scaffold in Nara and paints in the eyes of a giant Buddha.'],
  ['ise-and-puri-renewal','A shrine is rebuilt every twenty years, and a god gets a new wooden body.']
 ],
 [
  ['radhabinod-pal-and-yasukuni','A Calcutta judge refuses to convict Japan’s wartime leaders, and ends up on a stone at their shrine.'],
  ['indian-gods-in-japan','Gaṇeśa is hidden behind a curtain in Tokyo and offered radishes.']
 ]
);
rounds.push(
 [
  ['afanasy-nikitin','A Russian merchant lands in the Deccan with one horse and loses count of the days to Easter.'],
  ['jesus-prayer-and-japa','A monk on Athos and a widow in Vṛndāvana repeat one sentence thousands of times before dawn.'],
  ['cosmas-indicopleustes','A merchant who thought the world was flat wrote the first report of Kerala’s Christians.'],
  ['malankara-church-dispute','A crowd pulls on ropes tied to a cross in Cochin, and the quarrel reaches the Supreme Court.']
 ]
);
rounds.push(
 [
  ['samye-debate','A Tibetan king listens to an Indian and a Chinese monk argue over whether awakening is sudden.'],
  ['atisha-goes-to-tibet','A Bengali monk promises to come home in three years and dies in Tibet thirteen years later.'],
  ['rahul-sankrityayan-manuscripts','A man from Azamgarh walks to Lhasa to find the Sanskrit books India lost.'],
  ['bodhidharma','A monk faces a wall for nine years, and a Tamil film claims him as a Pallava prince.'],
  ['nalanda-and-borobudur','A copper plate dug up at Nālandā names a king from Java and five villages.'],
  ['dharamsala-1959','A young monk crosses the mountains in March 1959 and builds a government in a hill station.']
 ]
);
rounds.push(
 [
  ['devi-mahatmya','The gods’ anger takes the form of a goddess, and seven hundred verses tell what she did.'],
  ['kamakhya-and-ambubachi','A temple in Assam shuts its doors for three days while its goddess has her period.'],
  ['chausath-yogini-temples','Sixty-four goddesses stand in a circle under the open sky in an Odisha village.'],
  ['ramprasad-sings-to-kali','A clerk in Calcutta fills his account book with songs to Kālī and keeps his salary.'],
  ['arthur-avalon-and-tantra','A British judge writes about Tantra under a false name, and the world learns of seven chakras.'],
  ['durga-puja-in-kolkata','A city builds its goddess out of river clay every autumn and gives her back to the river.']
 ]
);
rounds.push(
 [
  ['arthashastra-rediscovered','A librarian in Mysore unwraps palm leaves and finds a manual for running a state.'],
  ['sushruta-and-the-nose','A London magazine reports a new nose made in India, and English surgeons copy it.'],
  ['jai-singh-and-jantar-mantar','A king builds a sundial the size of a building and then trusts a French table.'],
  ['kerala-school-infinite-series','Astronomers in Kerala add up endless fractions and find π two centuries before Leibniz.'],
  ['radhanath-sikdar-and-everest','A Bengali computer finds the highest mountain, and it is named after his old boss.'],
  ['todar-mal-measures-the-land','An emperor’s minister measures every field with bamboo rods and sets the tax in cash.']
 ]
);
rounds.push(
 [
  ['kalhana-rajatarangini','A Kashmiri poet in 1148 says a historian should be like a judge, and tries to be one.'],
  ['rajendra-chola-and-srivijaya','A Tamil fleet crosses the Bay of Bengal and brings home a captured Sumatran king.'],
  ['somnath-many-voices','One raid on a seaside temple in 1026 is told a dozen ways over a thousand years.'],
  ['ibn-battuta-in-delhi','A Moroccan judge serves the most unpredictable sultan in Delhi and escapes by sea.'],
  ['rudramadevi-of-warangal','A queen rules for a quarter of a century under a man’s name and dies in battle at eighty.'],
  ['vijayanagara-through-foreign-eyes','A Portuguese visitor calls a Deccan city as large as Rome; fifty years later it is a ruin.']
 ]
);
rounds.push(
 [
  ['two-zeros','A shell carved on a Maya stone and a small circle in Gwalior both mean nothing, in two worlds.'],
  ['popol-vuh','The gods try to make people from mud and from wood before they get it right with maize.'],
  ['nezahualcoyotl-flower-and-song','A king of Texcoco asks whether anything lasts on earth, and answers in flower and song.'],
  ['haudenosaunee-great-law','Five warring nations bury their weapons under a tree and agree to decide by consensus.'],
  ['why-they-were-called-indians','A captain lands in the Bahamas in 1492, sure he has reached India, and names everyone wrongly.'],
  ['thoreau-and-the-gita','An American reads the Gītā by a frozen pond, and his essay reaches Gandhi in a South African jail.'],
  ['social-contract','A Buddhist sutta and Thomas Hobbes both imagine a people choosing a ruler to end disorder.'],
  ['who-builds-the-temples','Learned men design the great temples; Dalit and Adivasi workers cut the stone.'],
  ['muslims-and-nature','A forest goddess, a Mughal bird painter and closed tanneries: Muslims and India’s environment.']
 ]
);
// Midnight Monday, 7 December 2026, India Standard Time.
const epoch=Date.UTC(2026,11,6,18,30);
const week=7*86400000;
const indexAt=(now=Date.now())=>((Math.floor((now-epoch)/week)%rounds.length)+rounds.length)%rounds.length;
module.exports={rounds,epoch,week,indexAt};
