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
 // Words of three or more syllables end in a long aa for the voice (7c1a0ba), so Mahābhārata is spoken as महाभारता.
 assert.equal(spoken('Karna’s answer in the Mahābhārata. [1]'),'करना’s answer in the महाभारता.');
 assert.equal(spoken('Kampaṉ and Kollam.'),'கம்பன் and കൊല്ലം.');
 assert.equal(spoken('Karna challenges Arjuna. Kripa asks his name.'),'करना challenges अर्जुना. कृपा asks his name.');
 assert.equal(spoken('An agnificent example.'),'An agnificent example.');
 assert.deepEqual(Object.keys(voices),['female','male']);
 const e=essays.find(e=>e.slug==='karna-debt');
 assert.ok(chunks(e,2300,true).join(' ').length<chunks(e).join(' ').length);
});

test('spoken references expand Roman chapters and Arabic verse numbers without changing the essay',()=>{
 assert.equal(spoken('Manu IX.172 and IX.173 (IX.158–160). [10]'),
   'मनु chapter nine, verse one hundred and seventy-two and chapter nine, verse one hundred and seventy-three (chapter nine, verses one hundred and fifty-eight to one hundred and sixty).');
 assert.equal(spoken('section CXLVI and Book IV. I will read.'),'section one hundred and forty-six and Book four. I will read.');
 assert.equal(spoken('Adhiratha and Krishna.'),'अधिरथा and कृष्णा.');
 const e=essays.find(e=>e.slug==='karna-debt');
 assert.ok(e.body.some(p=>p.includes('IX.172')));
 assert.ok(!chunks(e).some(p=>/\bIX\.\d/.test(p)));
});

test('new recordings pause after titles and section headings',()=>{
 const essay={slug:'test',title:'A Short Title',body:['An opening sentence.','## A New Section','Another sentence.']};
 assert.equal(chunks(essay).join(' '),'A Short Title.\n\nAn opening sentence.\n\nA New Section.\n\nAnother sentence.');
});

test('missing and outdated runs never regenerate a matching hosted track',()=>{
 const {needsTrack}=require('./narrate.cjs');
 const e={depthRevision:'current-text'}, installed=new Set(['local.mp3']);
 const hosted={'current.mp3':{textRevision:'current-text'},'earlier.mp3':{textRevision:'old-text'}};
 assert.equal(needsTrack(e,'current.mp3',installed,hosted,{missing:true}),false);
 assert.equal(needsTrack(e,'earlier.mp3',installed,hosted,{missing:true}),false);
 assert.equal(needsTrack(e,'local.mp3',installed,hosted,{missing:true}),false);
 assert.equal(needsTrack(e,'missing.mp3',installed,hosted,{missing:true}),true);
 assert.equal(needsTrack(e,'current.mp3',installed,hosted,{outdated:true}),false);
 assert.equal(needsTrack(e,'earlier.mp3',installed,hosted,{outdated:true}),true);
 assert.equal(needsTrack(e,'missing.mp3',installed,hosted,{outdated:true}),false);
});
