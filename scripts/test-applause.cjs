const test=require('node:test'),assert=require('node:assert/strict');
const slugs=new Set(['a']);
const api=()=>import('../netlify/applause-core.mjs');
const token='a'.repeat(32), second='b'.repeat(32);
function request(action,session=token,origin='https://beginnings.impactmojo.in',slug='a'){
 return new Request('https://beginnings.impactmojo.in/.netlify/functions/applause',{method:'POST',headers:{origin,'Content-Type':'application/json'},body:JSON.stringify({action,token:session,slug})});
}
function memory(){
 let current=null, version=0;
 return {getWithMetadata:async()=>current,setJSON:async(_,data,condition)=>{
   if(current ? condition.onlyIfMatch !== current.etag : !condition.onlyIfNew)return {modified:false};
   current={data,etag:String(++version)};return {modified:true};
 }};
}
test('applause increments once per token, removes and preserves the shared total',async()=>{
 const {handleApplause:h}=await api(),s=memory();
 for(const [act,id,count,clapped] of [['add',token,1,true],['add',token,1,true],['add',second,2,true],['remove',token,1,false],['status',second,1,true]]){
   const response=await h(request(act,id),s,slugs);assert.equal(response.status,200);assert.deepEqual(await response.json(),{count,clapped});
 }
});
test('concurrent visitors do not overwrite one another',async()=>{
 const {handleApplause:h}=await api(),s=memory();
 const out=await Promise.all([h(request('add'),s,slugs),h(request('add',second),s,slugs)]);
 assert.ok(out.every(r=>r.status===200));assert.equal((await (await h(request('status'),s,slugs)).json()).count,2);
});
test('unrecognised essay or origin is rejected; mirror receives CORS',async()=>{
 const {handleApplause:h}=await api(),s=memory();
 assert.equal((await h(request('add',token,'https://example.org'),s,slugs)).status,403);
 assert.equal((await h(request('add',token,'https://varnasr.github.io','other'),s,slugs)).status,400);
 assert.equal((await h(request('add',token,'https://varnasr.github.io'),s,slugs)).headers.get('access-control-allow-origin'),'https://varnasr.github.io');
});
