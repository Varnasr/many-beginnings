const test=require('node:test'),assert=require('node:assert/strict');
const slugs=new Set(['first-essay','second-essay']);
const A='a'.repeat(32),B='b'.repeat(32),origin='https://manyroots.in';
const api=()=>import('../netlify/essay-rating-core.mjs');

function req(payload,options={}){
 const method=options.method||'POST';
 const headers={'content-type':options.type??'application/json',origin:options.origin??origin,...options.headers};
 const init={method,headers};
 if(method==='POST'){
  init.body=options.raw??JSON.stringify({slug:'first-essay',token:A,...payload});
  if(typeof init.body!=='string')init.duplex='half';
 }
 return new Request(origin+'/.netlify/functions/essay-rating',init);
}
function memory(){
 const records=new Map();
 let version=0,writes=0;
 return {records,get writes(){return writes;},
  async getWithMetadata(key,options){assert.equal(options.consistency,'strong');return records.get(key)??null;},
  async setJSON(key,data,condition){
   const old=records.get(key);
   if(old ? condition.onlyIfMatch!==old.etag : !condition.onlyIfNew)return {modified:false};
   writes++;
   records.set(key,{data,etag:String(++version)});return {modified:true};
  },
 };
}
async function check(handle,s,reqBody,expected){
 const res=await handle(req(reqBody),s,slugs);
 assert.equal(res.status,200);
 assert.deepEqual(await res.json(),expected);
}
test('ratings are private per token; replacements and removals maintain the public average',async()=>{
 const {handleRating:h}=await api(),s=memory();
 await check(h,s,{action:'status'},{rating:null,average:null,count:0});
 assert.equal(s.writes,0,'status never writes');
 await check(h,s,{action:'rate',rating:2},{rating:2,average:2,count:1});
 await check(h,s,{action:'rate',rating:2},{rating:2,average:2,count:1});
 assert.equal(s.writes,1,'idempotent update never writes');
 await check(h,s,{action:'rate',rating:5,token:B},{rating:5,average:3.5,count:2});
 await check(h,s,{action:'rate',rating:4},{rating:4,average:4.5,count:2});
 await check(h,s,{action:'status',token:B},{rating:5,average:4.5,count:2});
 await check(h,s,{action:'status',slug:'second-essay'},{rating:null,average:null,count:0});
 await check(h,s,{action:'rate',rating:3,slug:'second-essay'},{rating:3,average:3,count:1});
 const stored1=s.records.get('first-essay').data, stored2=s.records.get('second-essay').data;
 assert.doesNotMatch(JSON.stringify(stored1),new RegExp(A+'|'+B));
 assert.ok(stored1.readers.every(([digest])=>/^[a-f0-9]{64}$/.test(digest)));
 assert.ok(!stored1.readers.some(([digest])=>digest===stored2.readers[0][0]),'anonymous identifier is essay-scoped');
 await check(h,s,{action:'remove'},{rating:null,average:5,count:1});
 await check(h,s,{action:'remove',token:B},{rating:null,average:null,count:0});
});
test('conditional writes preserve independent simultaneous ratings',async()=>{
 const {handleRating:h}=await api(),s=memory();
 const results=await Promise.all([h(req({action:'rate',rating:1}),s,slugs),h(req({action:'rate',rating:5,token:B}),s,slugs)]);
 assert.ok(results.every(reply=>reply.status===200));
 await check(h,s,{action:'status'},{rating:1,average:3,count:2});
 await check(h,s,{action:'status',token:B},{rating:5,average:3,count:2});
});
test('reject invalid origin, method, media type, payload, unknown essays and oversized streams',async()=>{
 const {handleRating:h}=await api(),s=memory();
 const cases=[
  [req({action:'status'},{origin:'https://other.example'}),403],
  [req({},{method:'GET'}),405],
  [req({action:'status'},{type:'text/plain'}),415],
  [req({},{raw:'{'}),400],
  [req({action:'status',slug:'not-published'}),400],
  [req({action:'status',token:'short'}),400],
  [req({action:'rate',rating:'5'}),400],
  [req({action:'rate',rating:0}),400],
  [req({action:'rate',rating:2.2}),400],
  [req({action:'rate',rating:6}),400],
  [req({action:'remove',rating:3}),400],
  [req({action:'rate',rating:3,email:'not stored'}),400],
  [req({},{raw:' '.repeat(513)}),413],
  [req({},{raw:'"'+('é'.repeat(260))+'"'}),413],
  [req({},{raw:new ReadableStream({start(c){c.enqueue(new Uint8Array(513));c.close();}})}),413]
 ];
 for(const [request,status] of cases)assert.equal((await h(request,s,slugs)).status,status);
 assert.equal(s.writes,0);
 const preflight=await h(req({},{method:'OPTIONS',origin:'https://varnasr.github.io'}),s,slugs);
 assert.equal(preflight.status,204);
 assert.equal(preflight.headers.get('access-control-allow-origin'),'https://varnasr.github.io');
 assert.equal(preflight.headers.get('cache-control'),'no-store');
 assert.equal(preflight.headers.get('vary'),'Origin');
});
test('store failures, conflicts and corrupt tallies are not reported as successful saves',async()=>{
 const {handleRating:h}=await api();
 for(const s of [
  {getWithMetadata:async()=>{throw Error('down');}},
  {getWithMetadata:async()=>null,setJSON:async()=>({modified:false})},
  {getWithMetadata:async()=>({data:{version:1,readers:[[A,6]]},etag:'bad'})},
 ]){
  assert.equal((await h(req({action:'rate',rating:4}),s,slugs)).status,503);
 }
});
test('reader capacity bounds new entries but still permits viewing and removing ratings',async()=>{
 const {handleRating:h}=await api(),s=memory();
 const {createHash}=require('node:crypto');
 const own=createHash('sha256').update('essay-rating:first-essay:'+A).digest('hex');
 const seed=Array.from({length:23999},(_,i)=>[i.toString(16).padStart(64,'0'),3]);
 s.records.set('first-essay',{data:{version:1,readers:[...seed,[own,3]]},etag:'seed'});
 assert.equal((await h(req({action:'rate',rating:4,token:B}),s,slugs)).status,503);
 await check(h,s,{action:'status'},{rating:3,average:3,count:24000});
 await check(h,s,{action:'remove'},{rating:null,average:3,count:23999});
});
