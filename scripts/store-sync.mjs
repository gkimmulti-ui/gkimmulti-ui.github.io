// Only public storefronts. No publisher credentials, cookies or review-only builds.
import fs from 'node:fs';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {fileURLToPath} from 'node:url';
import {dirname,resolve} from 'node:path';
const run=promisify(execFile);
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const read=f=>JSON.parse(fs.readFileSync(resolve(root,f),'utf8'));
const file=resolve(root,'data/store-history.json');
const playOwner='8063175363791741001',appleOwner=6787111565;
const urlPlay=id=>'https://play.google.com/store/apps/details?id='+id;
const urlApple=(id,country)=>'https://apps.apple.com/'+country+'/app/id'+id;
const today=new Date(Date.now()+32400000).toISOString().slice(0,10);
const safeDay=d=>/^\d{4}-\d\d-\d\d$/.test(d)&&d>='2010-01-01'&&d<=today&&!isNaN(Date.parse(d))&&new Date(d).toISOString().startsWith(d);
const plain=t=>String(t??'').replace(/<br\s*\/?>/gi,'\n').replace(/<[^>]+>/g,'').replace(/&(?:amp|lt|gt|quot|apos|#39|nbsp);/g,x=>({'&amp;':'&','&lt;':'<','&gt;':'>','&quot;':'"','&apos;':"'",'&#39;':"'",'&nbsp;':' '})[x]).replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g,' ').replace(/ +/g,' ').trim().slice(0,5000);
const version=s=>/^\d[\w.+-]{0,38}$/.test(s||'')?s:'';
const art=u=>/^https:\/\/(?:play-lh\.googleusercontent\.com|is\d+-ssl\.mzstatic\.com)\//.test(u||'')?u:'';
const fail=[];const miss=(s,e)=>{fail.push(s); console.warn('Store skipped:',s,String(e?.message||e).slice(0,120))};
async function get(url){
  const {stdout}=await run(process.platform==='win32'?'curl.exe':'curl',['--proto','=https','--proto-redir','=https','--compressed','--fail','--silent','--show-error','--location','--max-redirs','3','--max-time','22','--retry','1','--user-agent','Mozilla/5.0 (compatible; KennethAppCatalog/1.0; +https://kennethapps.com/)',url],{maxBuffer:12e6,windowsHide:true,encoding:'utf8'});
  return stdout
}
export function parsePlay(body,id){
  const records=[...body.matchAll(/<script [^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map(m=>JSON.parse(m[1]));
  const data=records.find(x=>x['@type']==='SoftwareApplication'||x['@type']==='MobileApplication');
  if(!data||new URL(data.url).searchParams.get('id')!==id||!body.includes('href="/store/apps/dev?id='+playOwner+'"'))throw Error('unverified publisher or package');
  const parts=body.match(/업데이트 날짜<\/div>\s*<div[^>]*>(\d{4})\.\s*(\d{1,2})\.\s*(\d{1,2})\./);
  if(!parts)throw Error('missing public update date');
  const date=parts.slice(1).map(x=>x.padStart(2,'0')).join('-');
  if(!safeDay(date))throw Error('invalid date');
  const matches=[...body.matchAll(/\[\[\["(\d[\w.+-]{0,38})"\]\],\[\[\[\d+\]\],\[\[\[\d+,/g)];
  const v=matches.length===1?matches[0][1]:'';
  const notes=plain(body.match(/<h2[^>]*>새로운 기능<\/h2>[\s\S]{0,300}?itemprop="description">([\s\S]{0,6500}?)<\/div>/)?.[1]);
  return {date,version:v,notes,name:plain(data.name),icon:art(data.image),summary:plain(data.description).slice(0,165),media:playMedia(body)};
}
function description(s){
 return String(s||'').split(/(?:^|\n)\s*(?:개발자 연락처|Developer contact|Developer address)\s*[:：]/i)[0].replace(/[\w.+-]+@[\w.-]+\.[a-z]+/gi,'').replace(/(?:\s*[-–—]){3,}\s*$/g,'').trim()
}
export function playMedia(html){
 const full=html.match(/<div[^>]*data-g-id="description"[^>]*>([\s\S]*?)<\/div>/)?.[1];
 const copy=description(plain(full));
 const images=new Map();
 for(const [tag] of html.matchAll(/<img [^>]*\bB5GQxf\b[^>]*>/g)){
  const [,url,w,h]=tag.match(/\bsrc="(https:\/\/play-lh\.googleusercontent\.com\/[\w./-]+)=w(\d+)-h(\d+)/)||[];
  if(url&&+w&&+h)images.set(url,{sourceUrl:url+'=w1000',width:+w,height:+h});
 }
 if(!copy||!images.size)throw Error('Missing description or screenshots');
 return {description:copy,shots:[...images.values()]};
}
const locales={ko:'ko',en:'en',ja:'ja',zh:'zh-CN',ru:'ru',fil:'fil',hi:'hi',es:'es',pt:'pt-BR',fr:'fr',de:'de',id:'id'};
const mediaDir=resolve(root,'data/store-media');
function loadMedia(lang){
 const path=resolve(mediaDir,lang+'.json');
 return fs.existsSync(path)?JSON.parse(fs.readFileSync(path,'utf8')):{};
}
function saveMedia(lang,items){
 const path=resolve(mediaDir,lang+'.json');
 const json=JSON.stringify(Object.fromEntries(Object.keys(items).sort().map(k=>[k,items[k]])))+'\n';
 if(fs.existsSync(path)&&fs.readFileSync(path,'utf8')===json)return;
 fs.writeFileSync(path+'.tmp',json);fs.renameSync(path+'.tmp',path);
}
export function iosHistory(html){
  const list=[...html.matchAll(/(?:<h[12] data-testid="content-modal-title"[^>]*>[^<]+|버전 기록|Version History)<\/h[12]>[\s\S]{0,400}?<ul[^>]*>([\s\S]*?)<\/ul>/gi)].find(m=>m[1].includes('<time datetime="'))?.[1]||'';
  return [...list.matchAll(/<li[^>]*>([\s\S]+?)<\/li>/g)].flatMap(m=>{
    const a=m[1].match(/<span[^>]*>([\d.]+)<\/span>\s*<time datetime="([\d-]+)"/);
    if(!a||!version(a[1])||!safeDay(a[2]))return [];
    return [{date:a[2],version:a[1],notes:plain(m[1].match(/<p[^>]*>([\s\S]*?)<\/p>/)?.[1])}];
  })
}
const regions={en:'us',ja:'jp',zh:'cn',ru:'ru',fil:'ph',hi:'in',es:'es',pt:'br',fr:'fr',de:'de',id:'id'};
// Once an exact release has a complete editorial locale set, a storefront sync
// may update the listing/media, but must not rewrite the release copy.
export function completeReleaseCopy(event){
 return !!event?.notes?.trim() && Object.keys(locales).filter(l=>l!=='ko').every(l=>typeof event.translations?.[l]==='string'&&event.translations[l].trim());
}
export function recordLocale(event,lang,note){
 if(!event||!note||completeReleaseCopy(event))return;
 // An invalid store fallback cannot erase an independently reviewed locale.
 if(event.translations?.[lang]?.trim())return;
 if(/[가-힣]/.test(note))return;
 if(lang==='en'&&/[ぁ-ゟァ-ヿ一-鿿А-Яа-яऀ-ॿ]/.test(note))return;
 if(lang!=='en'&&event.translations?.en===note)return;
 if(lang==='en')delete event.englishSource;
 event.translations??={};event.translations[lang]=note;
}
function updateEntry(old,e){
 if(!old.version&&e.version)old.version=e.version;
 // Do not mix revised source text with previously localized copy. An explicit
 // reviewed editorial change should replace the whole version row together.
 if(e.notes&&old.notes!==e.notes&&!Object.values(old.translations||{}).some(t=>typeof t==='string'&&t.trim())){
   old.notes=e.notes;
 }
}
export function addEntry(obj,e){
  if(!safeDay(e.date))throw Error('Invalid date');
  const old=(e.version&&obj.history.find(v=>v.version===e.version))||obj.history.find(v=>(!v.version||!e.version)&&v.date===e.date);
  if(old)return updateEntry(old,e);
  obj.history.push(e);
  obj.history.sort((a,b)=>b.date.localeCompare(a.date)||b.version.localeCompare(a.version,'en',{numeric:true}))
}
export function addPlayEntry(obj,{date,version:v,notes},known,launch){
 // Storefront dates can differ by one day between regions. Match the published
 // version before assigning a note to a release that has only a date.
 const matched=v&&obj.history.find(e=>e.version===v);
 const initial=obj.history.find(e=>e.kind==='release');
 const seen=obj.history.find(e=>e.verified&&e.storeDate===date&&(!v||!e.version||e.version===v));
 const existing=matched||seen||(known&&date<=known.releasedOn&&initial&&(!initial.version||!v)&&initial);
 if(existing)return updateEntry(existing,{version:v,notes});
 addEntry(obj,{date:launch?today:date,kind:launch?'release':'update',...(launch?{verified:true,storeDate:date}:{}),version:v,notes});
}
// Prevent a bad storefront response from dropping any previously saved release
// or changing localized source text. A newly discovered version remains allowed.
export function assertPreservedHistory(previous,listings){
 const incoming=new Map(listings.map(a=>[a.store+':'+a.id,a]));
 for(const a of previous.listings){
   const b=incoming.get(a.store+':'+a.id);
   if(!b)throw Error('Missing prior listing '+a.id);
   for(const e of a.history){
     const h=b.history.find(x=>x.date===e.date&&(e.version?x.version===e.version:!x.version||x.kind===e.kind));
     if(!h)throw Error('Missing prior release '+a.id+' '+e.version+' '+e.date);
     for(const [l,note] of Object.entries(e.translations||{}))if(note&&h.translations?.[l]!==note)throw Error('Lost or changed prior locale '+a.id+' '+e.version+' '+l);
     if(Object.values(e.translations||{}).some(Boolean)&&h.notes!==e.notes)throw Error('Changed localized source '+a.id+' '+e.version);
   }
 }
}

async function main(){
fs.mkdirSync(mediaDir,{recursive:true});
const media=loadMedia('ko'), ios=loadMedia('ios');
const apps=read('data/apps.json'),releases=read('data/upcoming-release-history.json');
const previous=fs.existsSync(file)?read('data/store-history.json'):{schema:1,listings:[]};
const map=new Map(previous.listings.map(x=>[x.store+':'+x.id,structuredClone(x)]));
const play=new Map(apps.filter(a=>a.playUrl).map(a=>[new URL(a.playUrl).searchParams.get('id'),a.slug]));
const apple=new Map(apps.filter(a=>a.appStoreUrl).map(a=>[a.appStoreUrl.match(/\/id(\d+)/)[1],a.slug]));
const candidates=Object.fromEntries(read('data/chat-catalog.json').apps.filter(a=>a.status==='closed').map(a=>['com.kennethapp.'+a.slug.replaceAll('-',''),a.slug]));
const normalize=s=>s.toLowerCase().normalize('NFKC').replace(/[^\p{L}\p{N}]/gu,'');
const match=(id,title)=>play.get(id)||candidates[id]||apps.find(a=>[a.name.ko,a.name.en].some(n=>n&&normalize(n)===normalize(title)))?.slug;
for(const [key,x] of map){if(x.store==='play')play.set(x.id,play.get(x.id)||x.slug);else apple.set(x.id,apple.get(x.id)||x.slug)}
const getListing=(store,id,slug,info)=>{
 const key=store+':'+id;
 const obj=map.get(key)||{store,id,slug,firstSeen:today,history:[]};
 Object.assign(obj,info,{slug});map.set(key,obj);return obj;
};
const found=new Set([...play.keys(),...Object.keys(candidates)]);
for(const country of ['KR','US']){
 try{const html=await get('https://play.google.com/store/apps/dev?id='+playOwner+'&hl=ko&gl='+country);
 const ids=[...html.matchAll(/href="\/store\/apps\/details\?id=([\w.]+)/g)].map(m=>m[1]);if(!ids.length)throw Error('Empty developer page');
 for(const id of ids)found.add(id);
 }catch(e){miss('Play discovery '+country,e)}
}
let pc=0,ic=0;
const pending=[...found];
await Promise.all(Array.from({length:3},async()=>{
 while(pending.length){
 const id=pending.shift();if(!/^[a-zA-Z0-9_.]{3,160}$/.test(id))continue;
 try{
 let result;
 for(const region of ['KR','US']){
   try{result=parsePlay(await get(urlPlay(id)+'&hl=ko&gl='+region),id);break}
   catch(err){if(region==='US')throw err}
 }
 const {notes,name,summary,icon}=result;
 const slug=play.get(id)||match(id,name)||'android-'+id.replaceAll('.','-');
 play.set(id,slug);
 media[id]=result.media;
 const known=releases.find(x=>x.slug===slug&&x.platform!=='appstore');
 const first=!map.has('play:'+id),obj=getListing('play',id,slug,{name,summary,icon,url:urlPlay(id)});
 if(known&&!obj.history.some(v=>v.kind==='release'))addEntry(obj,{kind:'release',date:known.releasedOn,verified:known.dateLabel==='공개 확인일',version:'',notes:''});
 const launch=first&&!known&&(!apps.some(a=>a.slug===slug&&a.playUrl)||/첫 정식 출시|첫 출시|최초 출시|first (public )?release/i.test(notes));
 addPlayEntry(obj,result,known,launch);
 pc++;
 }catch(e){if(!candidates[id]||play.has(id))miss(id,e)}
 }
}));
const foundApple=new Map();
for(const country of ['kr','us']){
 try{
 const processRows=rows=>{for(const a of rows)if(a.wrapperType==='software'&&a.artistId===appleOwner&&Number.isSafeInteger(a.trackId)&&!foundApple.has(String(a.trackId)))foundApple.set(String(a.trackId),{a,country})};
 const base='https://itunes.apple.com/lookup?country='+country+'&entity=software&limit=200&id=';
 processRows(JSON.parse(await get(base+appleOwner)).results);
 const missing=[...apple.keys()].filter(id=>!foundApple.has(id)&&/^\d+$/.test(id));
 if(missing.length)processRows(JSON.parse(await get(base+missing.join(','))).results);
 }catch(e){miss('Apple discovery '+country,e)}
}
for(const id of apple.keys())if(!foundApple.has(id))miss('iOS '+id,'no matching listing');
for(const [id,{a,country}] of foundApple){
 try{
 const date=a.currentVersionReleaseDate?.slice(0,10),v=version(a.version);
 if(!v||!safeDay(date))throw Error('version/date missing');
 const slug=apple.get(id)||match(a.bundleId,a.trackName)||'ios-'+id;
 const url=urlApple(id,country);
 const obj=getListing('ios',id,slug,{name:plain(a.trackName),summary:plain(a.description).slice(0,165),icon:art(a.artworkUrl100),url});
 const shots=(a.screenshotUrls?.length?a.screenshotUrls:a.ipadScreenshotUrls||[]).filter(u=>art(u)).map(sourceUrl=>({sourceUrl,width:390,height:844}));
 if(shots.length&&a.description)ios[id]={shots,description:description(a.description)};
 else miss('iOS media '+id,'Missing media');
 let entries=[];
 try{entries=iosHistory(await get(url))}catch(e){console.warn('Older version history unavailable',id)}
 const firstDate=a.releaseDate?.slice(0,10);
 const oldest=entries.at(-1);
 const initial=oldest&&safeDay(firstDate)&&Math.abs(Date.parse(oldest.date)-Date.parse(firstDate))<=2*86400000?oldest.version:null;
 const launch=initial||(!entries.length&&safeDay(firstDate)&&Math.abs(Date.parse(date)-Date.parse(firstDate))<=2*86400000&&!a.releaseNotes?v:null);
 for(const e of [{date,version:v,notes:plain(a.releaseNotes)},...entries]){
   addEntry(obj,{...e,kind:e.version===launch||e.date===firstDate?'release':'update'})
 }
 if(!obj.history.some(e=>e.kind==='release')&&safeDay(firstDate))addEntry(obj,{date:firstDate,kind:'release',version:'',notes:''});
 ic++;
 }catch(e){miss('iOS '+id,e)}
}
console.log('Google Play',pc,'App Store',ic,'unavailable',fail.length);
if(!pc||!ic)throw Error('No data for one or more stores. Preserving previous snapshot.');
saveMedia('ko',media);saveMedia('ios',ios);
if(!process.argv.includes('--primary-only')){
 for(const [locale,hl] of Object.entries(locales)){
  if(locale==='ko'||(process.env.MEDIA_LOCALE&&locale!==process.env.MEDIA_LOCALE))continue;
  const target=loadMedia(locale),todo=[...play.keys()];
  await Promise.all(Array.from({length:3},async()=>{
    while(todo.length){
     const id=todo.shift();
     try{
      const html=await get(urlPlay(id)+'&hl='+hl+'&gl=KR');
      if(!html.includes('href="/store/apps/dev?id='+playOwner+'"'))throw Error('Unknown publisher');
      const latest=playMedia(html),previous=target[id];
      // A language-reviewed image set stays in its verified language. New artwork
      // must be reviewed before it can replace these images; descriptions still refresh.
      target[id]=previous?.verifiedLocale?{...latest,shots:previous.shots,verifiedLocale:previous.verifiedLocale}:latest;
      const listing=map.get('play:'+id);
      const ver=html.match(/\[\[\["(\d[\w.+-]{0,38})"\]\],\[\[\[\d+\]\],\[\[\[\d+,/)?.[1];
      const note=plain(html.match(/<div itemprop="description">([\s\S]{0,6500}?)<\/div>/)?.[1]);
      if(ver&&listing)recordLocale(listing.history.find(e=>e.version===ver),locale,note);
     }catch(e){miss(locale+' '+id,e)}
    }
  }));
  saveMedia(locale,target);console.log(locale,Object.keys(target).length);
  const iosQueue=[...foundApple.keys()];
  await Promise.all(Array.from({length:2},async()=>{
   while(iosQueue.length){
    const id=iosQueue.shift(),obj=map.get('ios:'+id);
    try{
     const page=await get(urlApple(id,regions[locale])+'?l='+hl);
     for(const e of iosHistory(page))recordLocale(obj.history.find(old=>old.version===e.version),locale,e.notes);
    }catch{/* Local storefront may not distribute this app. Keep verified history. */}
   }
  }));
 }
}
const listings=[...map.values()].sort((a,b)=>a.slug.localeCompare(b.slug,'en')||a.store.localeCompare(b.store));
assertPreservedHistory(previous,listings);
const json=JSON.stringify({schema:1,listings},null,2)+'\n';
if(JSON.stringify(previous.listings)!==JSON.stringify(listings)){
 fs.writeFileSync(file+'.tmp',json);fs.renameSync(file+'.tmp',file);
}
if(fail.length)process.exitCode=2;
}
if(resolve(process.argv[1]||'')===fileURLToPath(import.meta.url))await main();

