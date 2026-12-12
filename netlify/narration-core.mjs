// Reads approved public recordings only. The bucket itself is not public.
export async function serveNarration(req, store, recordings) {
  const noStore = { 'Cache-Control': 'no-store' };
  if (!['GET', 'HEAD'].includes(req.method)) {
    return new Response(null, {status:405,headers:{...noStore,Allow:'GET, HEAD'}});
  }
  const url = new URL(req.url);
  const key = url.pathname.match(/^\/narration\/([a-z0-9-]+\.mp3)$/)?.[1];
  const asset = key && recordings.get(key);
  if (!asset) return new Response(null, {status:404,headers:noStore});

  const { bytes, sha256 } = asset;
  const headers = {
    'Content-Type': 'audio/mpeg',
    'Cache-Control': 'public, max-age=31536000, immutable',
    'Accept-Ranges': 'bytes',
    'X-Content-Type-Options': 'nosniff',
    ETag: '"' + sha256 + '"'
  };
  if (req.headers.get('if-none-match') === headers.ETag) {
    return new Response(null,{status:304,headers});
  }

  let start=0,end=bytes-1,partial=false;
  const range=req.method==='GET' ? req.headers.get('range') : null;
  const ifRange=req.headers.get('if-range');
  if(range&&(!ifRange||ifRange===headers.ETag)){
    const m=range.match(/^bytes=(\d*)-(\d*)$/);
    if(m&&(m[1]||m[2])){
      if(m[1]){
        start=Number(m[1]);
        if(m[2])end=Math.min(end,Number(m[2]));
      }else{
        start=Math.max(0,bytes-Number(m[2]));
      }
      partial=Number.isSafeInteger(start)&&Number.isSafeInteger(end)&&start<bytes&&end>=start;
    }
    if(!partial)return new Response(null,{status:416,headers:{...noStore,'Content-Range':'bytes */'+bytes}});
    headers['Content-Range']='bytes '+start+'-'+end+'/'+bytes;
  }
  headers['Content-Length']=String(end-start+1);
  if(req.method==='HEAD')return new Response(null,{headers});

  try{
    const data=await store.get(key,{type:'arrayBuffer'});
    if(!data||data.byteLength!==bytes)throw Error('Unavailable recording');
    return new Response(partial?data.slice(start,end+1):data,{status:partial?206:200,headers});
  }catch{
    return new Response(null,{status:503,headers:{...noStore,'Retry-After':'30'}});
  }
}
