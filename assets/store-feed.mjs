import {publishedDescription,obsolete} from './production-description.mjs?v=20261228-christ-miles';
export {publishedDescription,obsolete};
// Storefront content is untrusted. Keep the URL allowlist shared with the Worker.
export const imageURL=s=>typeof s==='string'&&/^https:\/\/(?:play-lh\.googleusercontent\.com|is\d+-ssl\.mzstatic\.com)\/[\w./=+-]+$/.test(s);
export const storeName=o=>o.store==='ios'?'App Store':'Google Play';
export const prod='https://kennethapps.com';
export function validate(feed){
 if(feed?.schema!==1||!Array.isArray(feed.listings)||!feed.listings.length)throw Error('Invalid feed');
 for(const o of feed.listings){
  if(!/^[a-zA-Z0-9_-]+$/.test(o.slug)||!Array.isArray(o.history)||!o.history.length||!imageURL(o.icon))throw Error('Invalid listing '+o.slug);
  if(o.store==='play'?(!/^[\w.]+$/.test(o.id)||o.url!=='https://play.google.com/store/apps/details?id='+o.id):
   (o.store!=='ios'||!/^\d+$/.test(o.id)||!['kr','us'].some(c=>o.url==='https://apps.apple.com/'+c+'/app/id'+o.id)))throw Error('Invalid store');
 }
 return feed;
}
const raw='https://raw.githubusercontent.com/gkimmulti-ui/gkimmulti-ui.github.io/main/data/';
export const dayAt=d=>[d.getFullYear(),d.getMonth()+1,d.getDate()].join('-');
export function localMidnight(fn){
 let current=dayAt(new Date()),timer;
 const check=()=>{
  const now=new Date(),today=dayAt(now);
  clearTimeout(timer);
  const midnight=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1);
  timer=setTimeout(check,Math.max(50,Math.min(60000,midnight-now+50)));
  if(current!==today){current=today;fn()}
 };
 check();
 window.addEventListener('pageshow',check);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()});
}
export function releaseNote(e,lang,app){
 const text=lang==='ko'?(e.translations?.ko||e.notes):e.translations?.[lang];
 if(text)return text;
 if(e.translations?.en)return e.translations.en;
 if(e.kind==='release')return app?.desc?.[lang]||app?.desc?.en||(lang==='ko'?'정식 출시':'Initial release');
 return lang==='ko'?'공개된 변경 내용이 없습니다.':'No release notes supplied.';
}
export async function load(name){
 // One public snapshot per local day. Only public JSON is cached, never chats or login data.
 const day=dayAt(new Date()),key=location.origin+'/data/'+name+'.json';
 let cache,old;
 try{
  cache=await caches.open('kenneth-public-catalog-v4');old=await cache.match(key);
  const storedAt=Number(old?.headers.get('X-Fetched-At'));
  const fresh=name!=='store-history'||(storedAt>0&&Date.now()-storedAt<300000);
  if(old?.headers.get('X-Local-Day')===day&&fresh)return await old.clone().json();
 }catch{}
 for(const base of (location.hostname==='kennethapps.com'||location.hostname==='gkimmulti-ui.github.io'?['/data/',raw]:['/data/'])){
  try{
   const r=await fetch(base+name+'.json',{credentials:'omit',cache:'no-cache',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(7000)});
   if(!r.ok)continue;
   const value=await r.json();
   if(name==='store-history')validate(value);
   else if(!Object.keys(value).length)continue;
   if(cache&&day===dayAt(new Date()))await cache.put(key,new Response(JSON.stringify(value),{headers:{'Content-Type':'application/json','X-Local-Day':day,'X-Fetched-At':String(Date.now())}})).catch(()=>{});
   return value;
  }catch{}
 }
 if(old)return old.json();
 throw Error('Missing '+name)
}
// A same-day browser cache or CDN lag must never remove a release already
// contained in the homepage's verified build. Match by platform/version first.
function verifiedLaunchHistory(history){
 const first=history.filter(e=>e.kind==='release'&&e.verified===true&&Number.isFinite(Date.parse(e.publishedAt))).sort((a,b)=>a.date.localeCompare(b.date))[0];
 if(!first)return history;
 const updated=new Set(history.filter(e=>e.kind==='update'&&e.version).map(e=>e.version));
 return history.filter(e=>e.kind!=='release'||e.date<=first.date||!updated.has(e.version));
}
export function preserveHistory(known,incoming){
 const rows=new Map(incoming.listings.map(o=>[o.slug+'/'+o.store,{...o,history:o.history.map(e=>({...e}))}]));
 for(const old of known.listings){
  const key=old.slug+'/'+old.store, current=rows.get(key);
  if(!current){rows.set(key,{...old,history:old.history.map(e=>({...e}))});continue}
  // A public scrape can mislabel a known update as a second initial release after a regional date shift.
  // Suppress only identical already-known update versions when an earlier initial release was verified.
  if(old.history.some(e=>e.kind==='release'&&e.verified===true&&Number.isFinite(Date.parse(e.publishedAt)))){
   const knownUpdates=new Set(old.history.filter(e=>e.kind==='update'&&e.version).map(e=>e.version));
   current.history=current.history.filter(e=>e.kind!=='release'||!knownUpdates.has(e.version));
  }
  for(const e of old.history){
   const at=current.history.findIndex(x=>x.kind===e.kind&&((x.version&&e.version&&x.version===e.version)||((!x.version||!e.version)&&x.date===e.date)));
   if(at<0){current.history.push({...e});continue}
   const x=current.history[at];
   current.history[at]={...x,...e,version:e.version||x.version,notes:e.notes||x.notes,translations:{...x.translations,...e.translations}};
  }
  current.history=verifiedLaunchHistory(current.history);
  current.history.sort((a,b)=>b.date.localeCompare(a.date)||String(b.version||'').localeCompare(String(a.version||''),'en',{numeric:true}));
 }
 return {schema:1,listings:[...rows.values()]};
}
export function latestTwoDays(entries){
 const newest=entries[0]?.date;if(!/^\d{4}-\d{2}-\d{2}$/.test(newest||''))return [];
 const previous=new Date(Date.parse(newest+'T00:00:00Z')-86400000).toISOString().slice(0,10);
 return entries.filter(e=>e.date===newest||e.date===previous);
}
export function events(feed){
 return feed.listings.flatMap(o=>verifiedLaunchHistory(o.history).map(e=>({...e,listing:o}))).sort((a,b)=>{
  const byDate=b.date.localeCompare(a.date);if(byDate)return byDate;
  const byKind=Number(b.kind==='release')-Number(a.kind==='release');if(byKind)return byKind;
  const ta=Date.parse(a.publishedAt),tb=Date.parse(b.publishedAt);
  if(Number.isFinite(ta)&&Number.isFinite(tb)&&ta!==tb)return tb-ta;
  if(Number.isFinite(ta)!==Number.isFinite(tb))return Number(Number.isFinite(tb))-Number(Number.isFinite(ta));
  const byApp=a.listing.slug.localeCompare(b.listing.slug)||a.listing.store.localeCompare(b.listing.store);
  return byApp||String(b.version||'').localeCompare(String(a.version||''),'en',{numeric:true});
 });
}
export function featuredNews(entries,limit=3){
 const recent=latestTwoDays(entries);
 const releases=recent.filter(e=>e.kind==='release');
 const featured=[...releases,...entries.filter(e=>!releases.includes(e))].slice(0,limit);
 // Keep first launches prominent, but don't hide a verified same-day update when every featured slot is a launch.
 const todaysUpdates=recent.filter(e=>e.kind==='update'&&e.date===recent[0]?.date&&Number.isFinite(Date.parse(e.publishedAt)));
 if(limit===3&&todaysUpdates.length>limit)return [...releases,...recent.filter(e=>!releases.includes(e))];
 if(limit===3&&featured.length===limit&&featured.every(e=>e.kind==='release'))featured.push(...todaysUpdates.filter(e=>!featured.includes(e)).slice(0,3));
 return featured;
}
// Promote pending apps only after a trusted storefront returns a matching public ID.
export function withStores(catalog,feed){
 if(!feed)return catalog;
 const rows=new Map(catalog.apps.map(a=>[a.slug,{...a}]));
 for(const o of feed.listings){
  let a=rows.get(o.slug);
  if(!a||a.status==='closed'){
   a={slug:o.slug,name:{...a?.name,ko:o.name,en:a?.name?.en||o.name},group:a?.group||'tools',category:a?.category||{},description:{ko:o.summary,en:o.summary},tag:{},status:'listed',live:true};
   rows.set(o.slug,a);
  }
  const key=o.store==='play'?'play':'apple';
  a[key]=a[key]||o.url;
  const latest=o.history[0];
  if(!a.storeDate||latest.date>a.storeDate)a.storeDate=latest.date;
 }
 return {...catalog,apps:[...rows.values()]};
}
export function platformCatalog(catalog,q){
 const apple=/아이\s*(?:폰|패드)|애플|앱\s*스토어|\bios\b|iphone|ipad|app\s*store|苹果手机|айфон/i.test(q);
 const android=/안드로이드|구글\s*플레이|android|google\s*play/i.test(q);
 if(apple===android)return catalog;
 const key=apple?'apple':'play',other=apple?'play':'apple';
 return {...catalog,apps:catalog.apps.filter(a=>a.status==='listed'&&a[key]).map(a=>({...a,[other]:null}))};
}
export const recent=(date,days=30)=>{const age=Date.now()+32400000-Date.parse(date);return age>=0&&age<days*86400000};
export function merge(apps,feed,lang,play,apple){
 for(const o of feed.listings){
  let a=apps.find(a=>a.slug===o.slug);
  if(!a){
   a={slug:o.slug,live:true,icon:o.icon,name:{en:o.name},headline:{en:o.summary},desc:{en:o.summary},group:'tools',category:{en:storeName(o)},tone:'blue',tags:{en:[]},localizedScreenshots:{},playDescription:{}};
   apps.unshift(a);
  }
  const ios=o.store==='ios',key=ios?'appStoreUrl':'playUrl';
  if(!a[key]){a[key]=o.url;a.noQR={...a.noQR,[key]:true}}
  const media=(ios?apple:play)?.[o.id];
  if(media?.shots?.length&&media.shots.every(s=>imageURL(s.sourceUrl)&&Number.isInteger(s.width)&&Number.isInteger(s.height))){
   if(ios){a.iosShots=media.shots;a.iosDescription=media.description}
   else{const actual=media.verifiedLocale||lang;if(actual===lang||actual==='en')a.localizedScreenshots[actual]=media.shots;a.playDescription[lang]=publishedDescription(a.slug,lang,media.description)}
  }
  a.updates=(a.updates||[]).filter(x=>x.store!==o.store).concat(o.history.map(e=>({...e,store:o.store}))).sort((a,b)=>b.date.localeCompare(a.date));
 }
}
const norm=s=>String(s||'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
export function storeAnswer(q,lang,apps,feed,last='',given=''){
 if(!feed)return null;
 const query=norm(q),ko=lang==='ko',ios=/아이폰|애플|ios|iphone|app\s*store|앱스토어/i.test(q),android=/안드로이드|구글|android|play/i.test(q);
 const names=apps.flatMap(a=>[a.slug,a.name?.ko,a.name?.en,a.name?.[lang]].map(n=>[norm(n),a.slug])).filter(([n])=>n.length>=2&&query.includes(n)).sort((a,b)=>b[0].length-a[0].length);
 const update=given==='update'||/최신|업데이트|바뀌|변경|패치|버전|이력|뭐가.?달라|update|what.s new|version|更新|actualiza|aktualis|mise à jour/i.test(q);
 const release=given==='release'||/신규|새로.?나온|새.?앱|신작|신상|최근.*출시|new app|latest release|新着|新应用/i.test(q);
 const detail=/스크린샷|앱.?설명|무슨 앱|어떤 앱|screenshot|description/i.test(q);
 if(!given&&(/예정|upcoming|비교|compare|알림|notification|오류|오작동|실패|안.?돼|trouble|error/i.test(q)))return null;
 const slug=given?'':names[0]?.[1]||(/그 앱|이 앱|그거|해당 앱|that app|버전은|그런데/.test(q)?last:'');
 if(!update&&!release&&!(slug&&(detail||apps.some(a=>a.slug===slug&&a.live))))return null;
 const all=events(feed).filter(e=>(!slug||slug===e.listing.slug)&&(!ios||android||e.listing.store==='ios')&&(!android||ios||e.listing.store==='play')&&(!release||update||e.kind==='release')&&(!update||slug||e.kind==='update'));
 const seen=new Set(),cards=[];
 for(const e of all){
  const o=e.listing,a=apps.find(a=>a.slug===o.slug);
  if(!slug&&seen.has(o.slug))continue;seen.add(o.slug);
  const desc=(o.store==='ios'?a?.iosDescription:a?.playDescription?.[lang])||o.summary;
  const links=[{url:o.url,label:storeName(o)}];
  if(a&&!a.live)links.unshift({url:prod+(lang==='ko'?'/':'/'+lang+'/')+'apps/'+o.slug+'/',label:ko?'설명과 스크린샷':'Details & screenshots'});
  const screenshots=detail?(o.store==='ios'?a?.iosShots:a?.localizedScreenshots?.[lang])?.map(s=>s.sourceUrl):undefined;
  cards.push({slug:o.slug,screenshots,name:a?.name?.[lang]||o.name,description:detail&&!update&&!release?desc.slice(0,650):releaseNote(e,lang,a),status:storeName(o)+' · '+(e.verified?(ko?'공개 확인일':'First seen'):e.kind==='release'?(ko?'출시':'Release'):(ko?'업데이트':'Update'))+' · '+e.date,version:e.version?'v'+e.version:'',links});
  if(cards.length===(slug?(detail&&!update?1:8):4))break;
 }
 return {mode:'faq',lang,category:'releases',message:cards.length?(ko?(detail&&!update?'스토어에 등록된 앱 설명이에요.':release&&!update?'최근 공개된 앱이에요.':'스토어에 공개된 변경 기록이에요.'):(release&&!update?'New arrivals':'Store information')):(ko?'해당 스토어에서 확인된 기록이 없어요.':'No verified entries.'),cards,links:[{url:prod+'/#news',label:ko?'전체 소식':'All releases'}]};
}

