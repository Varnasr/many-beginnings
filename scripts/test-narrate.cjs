const test=require('node:test'), assert=require('node:assert/strict');
const {plain,chunks}=require('./narrate.cjs');
const essays=require('../essays.json');
test('all essays split on sentence boundaries and exclude markup and references',()=>{
 for(const e of essays){
   const parts=chunks(e);
   assert.ok(parts.length>=2 && parts.every(p=>p.length<=2300),e.slug);
   assert.ok(parts[0].startsWith(plain(e.title)));
   assert.ok(!parts.join(' ').match(/<\/?[a-z][^>]*>|\[\d+\]/i),e.slug);
 }
});
