const fs=require('node:fs'), path=require('node:path'), os=require('node:os');
const {spawnSync}=require('node:child_process');
const essays=require('../essays.json');
const model='bulbul:v4-flash';
const segmenter=new Intl.Segmenter('en-IN',{granularity:'sentence'});
function plain(text){
 return text.replace(/<[^>]+>/g,' ').replace(/\[\d+(?:\s*[,–-]\s*\d+)*\]/g,'')
  .replace(/^##\s+/,'').replace(/&amp;/g,'&').replace(/&nbsp;|&#160;/g,' ').replace(/&quot;/g,'"').replace(/\s+/g,' ').trim();
}
function chunks(essay,max=2300){
 const out=[];let carry='';
 for(const para of [essay.title,...essay.body].map(plain).filter(Boolean)){
   for(const {segment} of segmenter.segment(para)){
     const sentence=segment.trim();
     if(sentence.length>max)throw new Error('Split this sentence before narrating '+essay.slug);
     if(carry.length+sentence.length+1>max){out.push(carry);carry='';}
     carry+=(carry?' ':'')+sentence;
   }
 }
 if(carry)out.push(carry);
 return out;
}
async function main(){
 const args=process.argv.slice(2);
 const estimate=args.includes('--estimate');
 const all=args.includes('--all');
 const positional=args.filter(x=>!x.startsWith('--'));
 const selected=all||(!positional.length&&estimate)?essays:positional.map(slug=>{
  const e=essays.find(item=>item.slug===slug);if(!e)throw new Error('Unknown essay: '+slug);return e;
 });
 if(!selected.length)throw new Error('Choose an essay slug or --all. Add --estimate to preview cost.');
 const jobs=selected.map(e=>[e,chunks(e)]);
 const count=jobs.flatMap(([,parts])=>parts).reduce((n,s)=>n+[...s].length,0);
 const cost=2*count/1000;
 console.log(selected.length+' essays, '+count+' characters; estimated ₹'+cost.toFixed(2)+' before taxes, at ₹2 per 1,000 characters.');
 if(estimate)return;
 const key=process.env.SARVAM_API_KEY;
 const speaker=process.env.SARVAM_SPEAKER;
 const budget=Number(process.env.SARVAM_MAX_INR);
 if(!key||!speaker||!Number.isFinite(budget)||budget<=0||cost>budget)
  throw new Error('Configure SARVAM_API_KEY, a verified Indian-English SARVAM_SPEAKER, and a sufficient SARVAM_MAX_INR.');
 const out=path.resolve(__dirname,'../docs/audio');fs.mkdirSync(out,{recursive:true});
 for(const [essay,parts] of jobs){
  const target=path.join(out,essay.slug+'.mp3');
  if(fs.existsSync(target)){console.log('Already rendered: '+essay.slug);continue;}
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'mb-narration-'));
  try{
   for(const [i,text] of parts.entries()){
    const response=await fetch('https://api.sarvam.ai/text-to-speech',{
      method:'POST',headers:{'Content-Type':'application/json','api-subscription-key':key},
      signal:AbortSignal.timeout(45000),
      body:JSON.stringify({model,speaker,text,language_code:'en-IN',pace:.94,speech_sample_rate:24000,output_audio_codec:'mp3'})
    });
    if(!response.ok)throw new Error('Sarvam returned HTTP '+response.status+' for '+essay.slug+', part '+(i+1)+'.');
    const result=await response.json();
    const audio=Buffer.from(result.audios?.[0]||'','base64');
    if(audio.length<200)throw new Error('Sarvam returned empty audio for '+essay.slug);
    fs.writeFileSync(path.join(dir,'part-'+i+'.mp3'),audio);
   }
   fs.writeFileSync(path.join(dir,'parts.txt'),parts.map((_,i)=>"file 'part-"+i+".mp3'").join('\n'));
   const joined=path.join(dir,'joined.mp3');
   const ff=spawnSync('ffmpeg',['-v','error','-f','concat','-safe','1','-i','parts.txt','-map_metadata','-1','-codec:a','libmp3lame','-b:a','56k',joined],{cwd:dir,encoding:'utf8'});
   if(ff.status!==0)throw new Error('Unable to join audio for '+essay.slug+': '+(ff.stderr||ff.error));
   fs.copyFileSync(joined,target,fs.constants.COPYFILE_EXCL);
   console.log('Rendered '+target+'; audition proper names before publishing.');
  } finally {fs.rmSync(dir,{recursive:true,force:true});}
 }
}
if(require.main===module)main().catch(e=>{console.error(e.message);process.exitCode=1});
module.exports={chunks,plain};
