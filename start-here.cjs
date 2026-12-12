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
// Midnight Monday, 7 December 2026, India Standard Time.
const epoch=Date.UTC(2026,11,6,18,30);
const week=7*86400000;
const indexAt=(now=Date.now())=>((Math.floor((now-epoch)/week)%rounds.length)+rounds.length)%rounds.length;
module.exports={rounds,epoch,week,indexAt};
