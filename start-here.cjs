// Curated triples. Each week mixes subjects; keep the catalogue below unchanged.
const rounds=[
 [
  ['what-manu-made-sacred','Why did a fight over drinking water end with a book being burned?'],
  ['what-is-emptiness','A monk asks a king to point to his chariot. The answer takes a while.'],
  ['the-books-ethiopia-kept','What can a manuscript in Addis Ababa tell us about how a Bible takes shape?']
 ],
 [
  ['ancestry','What can one burial at Rakhigarhi tell us about migration?'],
  ['women-and-buddhahood','What did Somā say when she was told that women could not awaken?'],
  ['what-we-wear','Who got to decide what women and men could wear in public?']
 ],
 [
  ['carpenter-from-nazareth','How did the people in Jesus’s hometown describe him?'],
  ['menstruation-and-religion','A temple notice gives two different reasons a woman might stop at a doorway.'],
  ['sarasvati-river','When a hymn names a river, how far can we follow it on a map?']
 ],
 [
  ['karna-debt','What did Karna owe the friend who gave him a kingdom?'],
  ['neti-neti','Maitreyī is offered a share of the property. She asks what it can buy.'],
  ['sugar-in-the-milk','What does the story of milk and sugar leave out about the Parsis at Sanjan?']
 ],
 [
  ['ashoka-after-kalinga','What does Ashoka say about remorse, and where does he say it?'],
  ['jain-vows','What changes in an ordinary day when you take a vow against harm?'],
  ['rabbinic-disagreement','A tree moves in a dispute between rabbis. Does that settle the argument?']
 ],
 [
  ['when-verse-became-song','What happens to a Vedic verse when it is sung three ways?'],
  ['what-you-leave-in-the-field','What do you owe someone who comes to gather what the harvest leaves behind?'],
  ['cochin-copper-plates','What did a ruler promise on two copper plates, and who kept them?']
 ]
];
// Midnight Monday, 7 December 2026, India Standard Time.
const epoch=Date.UTC(2026,11,6,18,30);
const week=7*86400000;
const indexAt=(now=Date.now())=>((Math.floor((now-epoch)/week)%rounds.length)+rounds.length)%rounds.length;
module.exports={rounds,epoch,week,indexAt};
