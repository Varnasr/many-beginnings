'use strict';
// A second shelf on each short guide. These are optional readings, not extra steps.
const guideReadings={
 'reason-doubt-and-non-belief':['can-everyone-be-wrong','kant-on-promises','nietzsche-on-good-and-evil','samkhya-dancer','pramana','authority'],
 'where-rama-stories-went':['the-flag-in-ramas-army'],
 'land-work-and-pay':['who-builds-the-temples','muslims-and-nature','todar-mal-measures-the-land','birsa-munda-ulgulan','santal-hul-1855','phule-gulamgiri','herders-and-farmers','harappan-city','langar-and-caste','caste-and-cosmic-body'],
 'women-and-power':['haudenosaunee-great-law','rudramadevi-of-warangal','devi-mahatmya','ramprasad-sings-to-kali','jain-women-and-liberation','who-is-a-parsi','enheduanna-first-author','pandita-ramabai','rammohun-roy-and-sati','karaikkal-ammaiyar','andal-worn-garland','gargi-and-women-philosophers','plato-myth-of-metals','can-everyone-be-wrong','menstruation-and-religion','what-we-wear','mary-in-two-scriptures'],
 'ancient-evidence':['the-flag-in-ramas-army','kalhana-rajatarangini','arthashastra-rediscovered','chausath-yogini-temples','nalanda-and-borobudur','ennigaldi-museum','meluhha-ships-to-akkad','hammurabi-stele','ibn-khaldun-muqaddimah','megasthenes-indica','heliodorus-pillar','ptahhotep-and-maat','what-stories-can-tell-us-about-the-past','ancestry','harappans-and-indo-aryans','madurai-haplogroups','historian-frame','ajivika-name-in-stone'],
 'duty-and-departure':['social-contract','nezahualcoyotl-flower-and-song','radhabinod-pal-and-yasukuni','filial-piety-xiao','ludlul-righteous-sufferer','sallekhana-and-the-law','epictetus-and-the-gita','guardians-of-the-dead','akan-person-and-community','the-person-you-forgot-to-count','a-father-a-son-and-a-missing-word','nietzsche-on-good-and-evil','kant-on-promises','atma-and-the-soul','brahman-and-vedanta','self','what-is-emptiness','nirvana-and-emptiness','justice-after-death','four-aims','jain-vows','patanjali-eight-limbs','samkhya-dancer','yoga-in-the-gita','kashmir-shaiva-recognition'],
 'texts-on-the-move':['why-they-were-called-indians','thoreau-and-the-gita','ibn-battuta-in-delhi','vijayanagara-through-foreign-eyes','rajendra-chola-and-srivijaya','arthur-avalon-and-tantra','atisha-goes-to-tibet','rahul-sankrityayan-manuscripts','bodhidharma','afanasy-nikitin','cosmas-indicopleustes','daodejing-in-sanskrit','laozi-goes-west','tagore-in-china-1924','gilgamesh-and-manus-flood','sangam-red-earth-and-rain','tirukkural-seven-words','nammalvar-tamil-veda','biruni-kitab-al-hind','itihasa','texts-in-context','nichiren','singing-kabir','lingayat-vachanas'],
 'science-and-scripture':['bhagat-singh-atheism','atheism-in-india','two-zeros','sushruta-and-the-nose','jai-singh-and-jantar-mantar','kerala-school-infinite-series','radhanath-sikdar-and-everest','bogar-and-the-elixir','butterfly-dream','tagore-and-gandhi','ghazali-and-ibn-rushd-on-cause','ibn-sina-floating-man','pyrrho-and-the-naked-sages','socrates-and-the-buddha','zera-yacob-hatata','yoruba-ori','a-word-for-what-keeps-you-warm','leibniz-why-anything-at-all','carvaka-lokayata','early-sceptics-king','the-elephant-that-wasnt-there','when-smoke-is-evidence','indian-rationalists'],
 'ritual-birth-and-rule':['atheism-in-india','kamakhya-and-ambubachi','durga-puja-in-kolkata','ise-and-puri-renewal','xunzi-human-nature','keju-and-the-ics','anand-karaj-and-the-law','gurdwara-reform-movement','narayana-guru-mirror','tukaram-river-and-road','ambedkar-and-periyar-on-conversion','authority','karna-debt','food-boundaries','sanatan-dharma','caste-and-cosmic-body','the-name-hinduism','jain-many-sidedness','langar-and-caste','what-rama-ate','the-hour-before-sunset','when-the-season-changes','what-the-smoke-left-behind','what-did-they-mean-by-bhang','what-was-in-the-soma-cup','what-is-in-the-cup'],
 'fields-roads-and-water':['vastu-and-feng-shui','what-you-leave-in-the-field'],
 'religion-across-borders':['popol-vuh','somnath-many-voices','samye-debate','dharamsala-1959','jesus-prayer-and-japa','malankara-church-dispute','sarasvati-and-benten','bodhisena-and-the-great-buddha','indian-gods-in-japan','bene-israel','towers-of-silence','bhagats-in-the-granth','asura-and-ahura','zarathustra-gathas','iqbal-reconstruction','akbar-house-of-worship','dara-shikoh-two-seas','muziris-and-the-red-sea','malik-ambar-and-the-siddis','what-an-icon-can-show','the-cow-who-asked-for-help','the-earthworm-under-london','sarna-sacred-grove','santal-jaher-than','cochin-copper-plates','naga-baptist-christianity','islamic-legal-reasoning','rabbinic-disagreement','carpenter-from-nazareth','sarna-census-code','sugar-in-the-milk'],
};
const termRefs={
 'navayana':['ambedkar-and-periyar-on-conversion'],
 'atman':['atma-and-the-soul'],
 'oral-tradition':['what-stories-can-tell-us-about-the-past','vedic-evidence','beyond-the-sanskrit-epics'],
 'renunciation':['who-gets-to-leave'],
 'caste':['authority'],
 'common-ancestor':['harappans-and-indo-aryans','ani-and-asi'],
 'shunyata':['what-is-emptiness'],
 'sruti':['worship-before-temples'],
 'critical-edition':['historian-frame','draupadi-dice-hall'],
 'purana':['origins'],
 'canon':['mary-in-two-scriptures','carpenter-from-nazareth'],
 'dharma':['karna-debt','what-a-king-owed'],
 'ritual-purity':['food-boundaries','what-we-wear'],
 'brahmin':['brahmins-birth-and-work'],
 'archaeological-context':['cooking-pots','people-who-worked-iron','what-horses-were-for','keeladi-on-the-vaigai'],
 'bidi':['what-the-smoke-left-behind'],
 'pramana':['early-sceptics-king','when-smoke-is-evidence'],
};
const additions=[
 ['corroboration', 'Corroboration', 'Independent evidence that supports a particular claim. Two copies of one text can help establish its wording but do not count as two independent accounts of the event.', 'what-stories-can-tell-us-about-the-past'],
 ['ressentiment','Ressentiment','In Nietzsche’s genealogy, a sustained, reactive resentment in which an enemy is judged evil before the self is called good. Its presence does not by itself show that a grievance is unjustified.','nietzsche-on-good-and-evil'],
 ['self-respect-movement','Self-Respect Movement','An anti-caste movement associated with Periyar in the Tamil region. Participants challenged inherited authority and changed practices in marriage and other parts of daily life.','ambedkar-and-periyar-on-conversion','indian-rationalists'],

 ['categorical-imperative','Categorical Imperative','Kant’s term for a moral requirement that does not apply only if a person wants a particular result. The Groundwork gives several formulations, including universal law and treating humanity as an end.','kant-on-promises','can-we-be-good-without-god'],
 ['sufficient-reason','Principle of Sufficient Reason','A principle associated with Leibniz: there must be a reason a fact is so rather than otherwise, even if we cannot discover it.','leibniz-why-anything-at-all'],
 ['monad','Monad','In Leibniz’s metaphysics, a simple substance without parts. A monad represents the universe from its own point of view; it is not a minute material particle.','leibniz-why-anything-at-all'],

 ['metaethics','Metaethics','Inquiry into what moral judgments mean, what might make them true, and how we could know whether they are true. It is distinct from deciding what to do in a particular case.','can-everyone-be-wrong','can-we-be-good-without-god'],

 ['naga-baptist','Naga Baptist Christianity','Baptist congregations took root among diverse Naga communities. Local pastors, translators and congregations shaped these churches; the history is not simply that of foreign missions.','naga-baptist-christianity'],
 ['asanas','Āsana','A posture or seat. A stable seat in one text and an extensive repertoire of postures in a modern school need not play the same part in yoga.','when-yoga-went-on-film','patanjali-eight-limbs'],
 ['bhang','Bhang','A preparation made from cannabis. Its history includes ritual, medicine and everyday use. The presence of one use does not establish another.','what-did-they-mean-by-bhang'],
 ['ajivika','Ājīvika','An ascetic community named in Mauryan inscriptions and in Buddhist and Jain texts. The inscriptions attest to patronage more directly than they tell us about doctrine.','ajivika-name-in-stone'],
 ['jayarasi','Jayarāśi Bhaṭṭa','Author of a Sanskrit treatise that puts proposed definitions of reliable knowledge under pressure. His relationship to Cārvāka is debated.','early-sceptics-king'],
 ['yogacara','Yogācāra','A family of Buddhist teachings about practice and experience. Its texts ask how what appears to us is shaped by the processes of cognition.','the-elephant-that-wasnt-there'],
 ['triple-character','Triple Character of a Reason','In Buddhist logic, a proposed reason must be present in the case at issue, be found in relevant similar cases, and be absent where the conclusion does not apply.','when-smoke-is-evidence'],
 ['pratyabhijna','Pratyabhijñā','Recognition. In a Kashmir Śaiva tradition associated with Utpaladeva, liberation is understood through recognition of one’s identity with Śiva.','kashmir-shaiva-recognition'],
 ['vacana','Vachana (Vacana)','A short Kannada devotional utterance. Poems attributed to Basavaṇṇa, Mahādēvi and others circulated through communities and manuscript collections.','lingayat-vachanas'],
 ['scientific-temper','Scientific Temper','A disposition to test claims and revise judgments in light of evidence. Article 51A(h) of the Indian Constitution names it alongside humanism and the spirit of inquiry and reform.','indian-rationalists'],
];
function extendLexicon(terms, A) {
 const rows=terms.map(([id,...rest])=>[id,...rest,...(termRefs[id]||[]).filter(s=>A[s]&&!rest.slice(2).includes(s))]);
 const known=new Set(rows.map(x=>x[0]));
 for(const [id,name,definition,...refs] of additions){
  const live=refs.filter(r=>A[r]);if(live.length&&!known.has(id))rows.push([id,name,definition,...live]);
 }
 return rows;
}
module.exports={guideReadings,extendLexicon};
