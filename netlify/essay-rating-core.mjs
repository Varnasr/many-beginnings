import {createHash} from 'node:crypto';

const origins = new Set(['https://manyroots.in','https://beginnings.impactmojo.in','https://varnasr.github.io']);
const tokenPattern = /^[a-f0-9]{32}$/;
const digestPattern = /^[a-f0-9]{64}$/;
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const actions = new Set(['status','rate','remove']);
const bodyLimit = 512;
const maxReaders = 24000;
const attempts = 5;

const isRating = rating => Number.isInteger(rating) && rating >= 1 && rating <= 5;
const hashToken = (slug, token) => createHash('sha256').update('essay-rating:'+slug+':'+token).digest('hex');
const currentResult = (readers,digest) => {
  let total=0;
  for(const value of readers.values())total+=value;
  return {rating:readers.get(digest)??null,average:readers.size?total/readers.size:null,count:readers.size};
};
function readStoredValue(existing){
  if(!existing)return new Map();
  if(typeof existing.etag!=='string'||!existing.etag||existing.data?.version!==1||
    !Array.isArray(existing.data.readers)||existing.data.readers.length>maxReaders)
    throw new Error('Invalid rating store payload');
  const readers = new Map();
  for(const row of existing.data.readers){
    if(!Array.isArray(row)||row.length!==2||typeof row[0]!=='string'||
      !digestPattern.test(row[0])||!isRating(row[1])||readers.has(row[0]))
      throw new Error('Invalid rating store entry');
    readers.set(row[0],row[1]);
  }
  return readers;
}

async function parseBody(request){
  if(Number(request.headers.get('content-length'))>bodyLimit)return {status:413};
  if(!request.body)return {status:400};
  const reader=request.body.getReader();
  const decoder=new TextDecoder('utf-8',{fatal:true});
  let bytes=0,raw='';
  try{
    for(;;){
      const {value,done}=await reader.read();
      if(done)break;
      bytes+=value.byteLength;
      if(bytes>bodyLimit){
        void reader.cancel().catch(()=>{});
        return {status:413};
      }
      raw+=decoder.decode(value,{stream:true});
    }
    raw+=decoder.decode();
    return {entry:JSON.parse(raw)};
  }catch{return {status:400};}
  finally{reader.releaseLock();}
}

export async function handleRating(request,store,slugs){
  const origin=request.headers.get('origin');
  const respond=(status,payload)=>new Response(payload===null?null:JSON.stringify(payload),{
    status,
    headers:{
      'Content-Type':'application/json; charset=utf-8',
      'Cache-Control':'no-store',
      'X-Content-Type-Options':'nosniff',
      'Allow':'POST, OPTIONS',
      'Vary':'Origin',
      ...(origin&&origins.has(origin)?{'Access-Control-Allow-Origin':origin}:{}),
      'Access-Control-Allow-Methods':'POST, OPTIONS',
      'Access-Control-Allow-Headers':'Content-Type',
    },
  });
  if(origin&&!origins.has(origin))return respond(403,{error:'Origin not allowed'});
  if(request.method==='OPTIONS')return respond(204,null);
  if(request.method!=='POST')return respond(405,{error:'Method not allowed'});
  if(!/^application\/json\s*(?:;|$)/i.test(request.headers.get('content-type')||''))
    return respond(415,{error:'Expected JSON'});
  const {entry,status}=await parseBody(request);
  if(status)return respond(status,{error:status===413?'Request too large':'Invalid JSON'});
  if(!entry||typeof entry!=='object'||Array.isArray(entry)||
    typeof entry.slug!=='string'||entry.slug.length>127||!slugPattern.test(entry.slug)||!slugs.has(entry.slug)||
    typeof entry.token!=='string'||!tokenPattern.test(entry.token)||!actions.has(entry.action)||
    (entry.action==='rate'?!isRating(entry.rating):Object.hasOwn(entry,'rating'))||
    Object.keys(entry).some(key=>!['slug','token','action','rating'].includes(key)))
    return respond(400,{error:'Invalid rating request'});

  const {slug,token,action,rating}=entry;
  const digest=hashToken(slug,token);
  try{
    for(let attempt=0;attempt<attempts;attempt++){
      const existing=await store.getWithMetadata(slug,{type:'json',consistency:'strong'});
      const readers=readStoredValue(existing);
      const previous=readers.get(digest);
      if(action==='status'||(action==='rate'&&previous===rating)||(action==='remove'&&previous===undefined))
        return respond(200,currentResult(readers,digest));
      if(action==='rate'){
        if(previous===undefined&&readers.size>=maxReaders)return respond(503,{error:'Ratings are temporarily unavailable.'});
        readers.set(digest,rating);
      }else readers.delete(digest);
      const committed=await store.setJSON(slug,{version:1,readers:[...readers]},existing?{onlyIfMatch:existing.etag}:{onlyIfNew:true});
      if(committed.modified)return respond(200,currentResult(readers,digest));
    }
  }catch{/* Do not report a new tally if storage was unavailable or invalid. */}
  return respond(503,{error:'Could not load or save the rating. Please try again.'});
}
