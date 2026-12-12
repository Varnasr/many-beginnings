const test=require('node:test'), assert=require('node:assert/strict');
const mp3=new Uint8Array([1,2,3,4,5]).buffer;
const key='story-female-aabb112233445566.mp3';
const recordings=new Map([[key,{bytes:5,sha256:'sha'}]]);
const store={get:async name=>{assert.equal(name,key);return mp3;}};
async function check(part=key,opts={},fakeStore=store){
 const {serveNarration}=await import('../netlify/narration-core.mjs');
 return serveNarration(new Request('https://manyroots.in/narration/'+part,opts),fakeStore,recordings);
}
test('approved narration supports full, partial, suffix and HEAD reads',async()=>{
 const full=await check();assert.equal(full.status,200);
 assert.equal(full.headers.get('content-type'),'audio/mpeg');
 assert.deepEqual(new Uint8Array(await full.arrayBuffer()),new Uint8Array(mp3));
 for(const [range,expected,contentRange] of [['bytes=1-2',[2,3],'bytes 1-2/5'],['bytes=2-',[3,4,5],'bytes 2-4/5'],['bytes=-2',[4,5],'bytes 3-4/5']]){
  const res=await check(key,{headers:{range}});
  assert.equal(res.status,206);assert.equal(res.headers.get('content-range'),contentRange);
  assert.deepEqual([...new Uint8Array(await res.arrayBuffer())],expected);
 }
 assert.equal((await check(key,{method:'HEAD'})).headers.get('content-length'),'5');
 assert.equal((await check(key,{headers:{'if-none-match':'"sha"'}})).status,304);
});
test('unlisted recordings, writes, and invalid ranges cannot read the store',async()=>{
 const uncalled={get:async()=>assert.fail('Unexpected blob access')};
 assert.equal((await check('not-published.mp3',{},uncalled)).status,404);
 assert.equal((await check(key,{method:'POST'},uncalled)).status,405);
 for(const range of ['bytes=5-','bytes=-0','bytes=4-3','bytes=0-1,3-4']){
  const response=await check(key,{headers:{range}},uncalled);
  assert.equal(response.status,416);assert.equal(response.headers.get('content-range'),'bytes */5');
 }
 const res=await check(key,{}, {get:async()=>null});assert.equal(res.status,503);
 assert.equal(res.headers.get('cache-control'),'no-store');
});
