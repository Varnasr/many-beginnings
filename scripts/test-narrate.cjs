const test=require('node:test'), assert=require('node:assert/strict');
const {spoken,chunks,voices}=require('./narrate.cjs');
const essays=require('../all-essays.cjs');
test('all essays split on sentence boundaries and exclude markup and references',()=>{
 for(const e of essays){
   const parts=chunks(e);
   assert.ok(parts.length>=2 && parts.every(p=>p.length<=2300),e.slug);
   assert.ok(parts[0].startsWith(spoken(e.title)));
   assert.ok(!parts.join(' ').match(/<\/?[a-z][^>]*>|\[\d+\]/i),e.slug);
 }
});

test('native-script pronunciations do not alter surrounding English or the printed essay',()=>{
 assert.equal(spoken('Karna’s answer in the Mahābhārata. [1]'),'car-nah’s answer in the महाभारत.');
 assert.equal(spoken('Kampaṉ and Kollam.'),'கம்பன் and കൊല്ലം.');
 assert.equal(spoken('Karna challenges Arjuna. Kripa asks his name.'),'car-nah challenges अर्जुन. कृप asks his name.');
 assert.equal(spoken('An agnificent example.'),'An agnificent example.');
 assert.deepEqual(Object.keys(voices),['male','female']);
 const e=essays.find(e=>e.slug==='karna-debt');
 assert.ok(chunks(e,2300,true).join(' ').length<chunks(e).join(' ').length);
});
