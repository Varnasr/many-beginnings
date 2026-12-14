const fs=require('node:fs'), path=require('node:path'), os=require('node:os');
const {spawnSync}=require('node:child_process');
const essays=require('../all-essays.cjs');
const model='bulbul:v4-flash';
const voices={female:'simran_en_narration',male:'girish_en_documentary'};
const delivery={female:{pace:0.97,temperature:0.69},male:{pace:1.02,temperature:0.6}};
const pronunciation=require('../narration-pronunciation.json');
const normalized=Object.fromEntries(Object.entries(pronunciation).map(([k,v])=>[k.normalize('NFC').toLowerCase(),v]));
const escapeRegex=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const pronRe=new RegExp('(?<![\\p{L}\\p{M}])('+Object.keys(normalized).sort((a,b)=>b.length-a.length).map(escapeRegex).join('|')+')(?![\\p{L}\\p{M}])','giu');
function romanValue(text) {
 if(!text||!/^M{0,3}(?:CM|CD|D?C{0,3})(?:XC|XL|L?X{0,3})(?:IX|IV|V?I{0,3})$/.test(text))return null;
 const digits={I:1,V:5,X:10,L:50,C:100,D:500,M:1000};
 return [...text].reduce((n,d,i)=>n+(digits[d]<digits[text[i+1]]?-digits[d]:digits[d]),0);
}
function cardinal(number) {
 const low=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
 const tens=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
 if(!Number.isInteger(number)||number<0||number>9999)return String(number);
 if(number<20)return low[number];
 if(number<100)return tens[Math.floor(number/10)]+(number%10?'-'+low[number%10]:'');
 const base=number<1000?100:1000;
 const remainder=number%base;
 return cardinal(Math.floor(number/base))+(base===100?' hundred':' thousand')+(remainder?(remainder<100?' and ':' ')+cardinal(remainder):'');
}
function spokenReferences(text) {
 return text.replace(/\b([IVXLCDM]{1,12})\.(\d{1,4})(?:\s*[–—-]\s*(\d{1,4}))?\b/g,(match,roman,first,last)=>{
  const chapter=romanValue(roman);if(!chapter)return match;
  return 'chapter '+cardinal(chapter)+', verse'+(last?'s ':' ')+cardinal(Number(first))+(last?' to '+cardinal(Number(last)):'');
 }).replace(/\b(chapter|section|book|volume|part)\s+([IVXLCDM]{1,12})\b/gi,(match,label,roman)=>{
  // Uppercase only: never expand ordinary words or a bare personal pronoun.
  if(roman!==roman.toUpperCase())return match;
  const value=romanValue(roman);return value?label+' '+cardinal(value):match;
 });
}
function spoken(text) { return spokenReferences(plain(text)).replace(pronRe,m=>normalized[m.toLowerCase()]||m); }

const segmenter=new Intl.Segmenter('en-IN',{granularity:'sentence'});
function plain(text){
 return text.normalize('NFC').replace(/<[^>]+>/g,' ').replace(/\[\d+(?:\s*[,–-]\s*\d+)*\]/g,'')
  .replace(/^##\s+/,'').replace(/&amp;/g,'&').replace(/&nbsp;|&#160;/g,' ').replace(/&quot;/g,'"').replace(/\s+/g,' ').replace(/ +([,.;:!?…])/g,'$1').trim();
}
function karnaChunks(essay,max,sample){
 const parts=[];
 let carry=spoken(essay.title)+': what he owed दुर्योधना.';
 for(const raw of sample?essay.body.slice(0,2):essay.body){
  const text=spoken(raw);
  if(raw.startsWith('## ')){
   if(carry)parts.push(carry);
   carry=text.replace(/[.!?…]?$/,'.');
   continue;
  }
  const sentences=[...segmenter.segment(text)].map(v=>v.segment.trim());
  if(carry)carry+='\n\n';
  for(const sentence of sentences){
   if(sentence.length>max)throw Error('Split this sentence before narrating '+essay.slug);
   if(carry.length+sentence.length+1>max){parts.push(carry.trim());carry='';}
   carry+=(carry&&!carry.endsWith('\n')?' ':'')+sentence;
  }
 }
 if(carry)parts.push(carry);
 return parts;
}
function chunks(essay,max=2300,sample=false){
 if(essay.slug==='karna-debt')return karnaChunks(essay,max,sample);
 const out=[];let carry='';
 for(const [idx,raw] of [essay.title,...(sample?essay.body.slice(0,2):essay.body)].entries()){
   let para=spoken(raw);
   if(!para)continue;
   if(idx===0||raw.startsWith('## '))para=para.replace(/(?<![.!?…])$/,'.');
   if(idx&&carry)carry+='\n\n';
   for(const {segment} of segmenter.segment(para)){
     const sentence=segment.trim();
     if(sentence.length>max)throw new Error('Split this sentence before narrating '+essay.slug);
     if(carry.length+sentence.length+1>max){out.push(carry.trim());carry='';}
     carry+=(carry&&!carry.endsWith('\n')?' ':'')+sentence;
   }
 }
 if(carry)out.push(carry.trim());
 return out;
}
function needsTrack(essay,file,installed,hosted,{missing=false,outdated=false}={}){
 const current=hosted[file];
 if(missing)return !installed.has(file)&&!current;
 if(outdated)return Boolean(essay.depthRevision&&(installed.has(file)||current)&&current?.textRevision!==essay.depthRevision);
 return true;
}
async function main(){
 const args=process.argv.slice(2);
 const estimate=args.includes('--estimate');
 const all=args.includes('--all');
 const sample=args.includes('--sample');
 const missing=args.includes('--missing');
 const outdated=args.includes('--outdated');
 if(missing&&outdated)throw new Error('Choose --missing or --outdated, not both.');
 const voiceArg=args.find(x=>x.startsWith('--voice='));
 const chosen=voiceArg?[voiceArg.slice(8)]:Object.keys(voices);
 if(chosen.some(key=>!Object.hasOwn(voices,key)))throw new Error('Choose --voice=female or --voice=male.');
 const positional=args.filter(x=>!x.startsWith('--'));
 const selected=all||(!positional.length&&estimate)?essays:positional.map(slug=>{
  const e=essays.find(item=>item.slug===slug);if(!e)throw new Error('Unknown essay: '+slug);return e;
 });
 if(!selected.length)throw new Error('Choose an essay slug or --all. Add --estimate to preview cost.');
 const out=path.resolve(__dirname,sample?'../docs/audio/previews':'../docs/audio');
 const installed=new Set(require('../narration-assets/manifest.json').map(({file})=>file));
 const hosted=require('../narration-assets/hosted.json');
 const jobs=selected.flatMap(essay=>{
   const parts=chunks(essay,2300,sample);
   return chosen.flatMap(label=>{
     const file=essay.slug+'-'+label+'.mp3';
     const target=path.join(out,file);
     if(fs.existsSync(target))return [];
     if(!sample&&!needsTrack(essay,file,installed,hosted,{missing,outdated}))return [];
     return [{essay,parts,label,target}];
   });
 });
 const count=jobs.flatMap(({parts})=>parts).reduce((n,s)=>n+[...s].length,0);
 const cost=2*count/1000;
 console.log(new Set(jobs.map(j=>j.essay.slug)).size+' essays, '+jobs.length+' recordings, '+count+' characters total; estimated ₹'+cost.toFixed(2)+' before taxes, at ₹2 per 1,000 characters.');
 if(estimate||!jobs.length)return;
 const key=process.env.SARVAM_API_KEY;
 const dict_id=process.env.SARVAM_DICT_ID;
 const budget=Number(process.env.SARVAM_MAX_INR);
 if(!key||!Number.isFinite(budget)||budget<=0||cost>budget)
  throw new Error('Configure SARVAM_API_KEY and a sufficient SARVAM_MAX_INR.');
 fs.mkdirSync(out,{recursive:true});
 for(const {essay,parts,label,target} of jobs){
  const speaker=voices[label];
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'mb-narration-'));
  try{
   for(const [i,text] of parts.entries()){
    const response=await fetch('https://api.sarvam.ai/text-to-speech',{
      method:'POST',redirect:'error',headers:{'Content-Type':'application/json','api-subscription-key':key},
      signal:AbortSignal.timeout(45000),
      body:JSON.stringify({model,speaker,text,language_code:'en-IN',...delivery[label],speech_sample_rate:24000,output_audio_codec:'mp3',...(dict_id?{dict_id}:{})})
    });
    if(!response.ok)throw new Error('Sarvam returned HTTP '+response.status+' for '+essay.slug+', part '+(i+1)+'.');
    const result=await response.json();
    const audio=Buffer.from(result.audios?.[0]||'','base64');
    if(audio.length<200)throw new Error('Sarvam returned empty audio for '+essay.slug);
    fs.writeFileSync(path.join(dir,'part-'+i+'.mp3'),audio);
   }
   fs.writeFileSync(path.join(dir,'parts.txt'),parts.map((_,i)=>"file 'part-"+i+".mp3'").join('\n'));
   const joined=path.join(dir,'joined.mp3');
   const ff=spawnSync('ffmpeg',['-v','error','-f','concat','-safe','1','-i','parts.txt','-map_metadata','-1','-codec:a','libmp3lame','-b:a','40k',joined],{cwd:dir,encoding:'utf8'});
   if(ff.status!==0)throw new Error('Unable to join audio for '+essay.slug+': '+(ff.stderr||ff.error));
   fs.copyFileSync(joined,target,fs.constants.COPYFILE_EXCL);
   console.log('Rendered '+target+'; audition proper names before publishing.');
  } finally {fs.rmSync(dir,{recursive:true,force:true});}
 }
}
if(require.main===module)main().catch(e=>{console.error(e.message);process.exitCode=1});
module.exports={chunks,plain,spoken,voices,needsTrack};
