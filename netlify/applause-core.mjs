import { createHash } from 'node:crypto';

const origins = new Set(['https://manyroots.in','https://beginnings.impactmojo.in','https://varnasr.github.io']);
const tokenPattern = /^[a-f0-9]{32}$/;
const maxReaders = 24000;
const bodyLimit = 512;
export async function handleApplause(request, store, slugs) {
  const origin = request.headers.get('origin');
  const respond = (status,payload) => new Response(payload === null ? null : JSON.stringify(payload),{
    status,
    headers: {
      'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','Vary':'Origin',
      ...(origin && origins.has(origin) ? {'Access-Control-Allow-Origin':origin} : {}),
      'Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type'
    }
  });
  if (origin && !origins.has(origin)) return respond(403,{error:'Origin not allowed'});
  if (request.method==='OPTIONS') return respond(204,null);
  if (request.method!=='POST') return respond(405,{error:'Method not allowed'});
  if (!/^application\/json(?:;|$)/i.test(request.headers.get('content-type')||'')) return respond(415,{error:'Expected JSON'});
  if (Number(request.headers.get('content-length'))>bodyLimit) return respond(413,{error:'Request too large'});
  let entry;
  try {
    const raw=await request.text();
    if (raw.length>bodyLimit) return respond(413,{error:'Request too large'});
    entry=JSON.parse(raw);
  } catch { return respond(400,{error:'Invalid JSON'}); }
  if (!entry || !slugs.has(entry.slug) || typeof entry.token!=='string' || !tokenPattern.test(entry.token)
      || !['add','remove','status'].includes(entry.action)) return respond(400,{error:'Invalid clap request'});
  const id=createHash('sha256').update(entry.slug+':'+entry.token).digest('hex').slice(0,32);
  try {
    for(let attempt=0;attempt<5;attempt++){
      const existing=await store.getWithMetadata(entry.slug,{type:'json',consistency:'strong'});
      const readers=new Set(Array.isArray(existing?.data?.readers)?existing.data.readers:[]);
      const wasClapped=readers.has(id);
      if (entry.action==='status' || (entry.action==='add')===wasClapped) return respond(200,{clapped:wasClapped,count:readers.size});
      if(entry.action==='add'){
        if(readers.size>=maxReaders)return respond(503,{error:'Applause is temporarily unavailable.'});
        readers.add(id);
      } else readers.delete(id);
      const result=await store.setJSON(entry.slug,{readers:[...readers]},existing?{onlyIfMatch:existing.etag}:{onlyIfNew:true});
      if(result.modified)return respond(200,{clapped:entry.action==='add',count:readers.size});
    }
  } catch { /* Leave the previous public tally untouched on storage failure. */ }
  return respond(503,{error:'Could not save your applause. Please try again.'});
}
