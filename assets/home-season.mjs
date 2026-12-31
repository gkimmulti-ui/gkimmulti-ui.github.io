import {renderLandscape,watchClock} from './hero-calendar.mjs?v=region1';
import {ic} from './seasonal.mjs?v=24d';
import {copy} from './season-copy.mjs';
import {storeName,events,merge,load,validate,storeAnswer,recent,withStores,releaseNote,localMidnight,preserveHistory,latestTwoDays,featuredNews} from './store-feed.mjs?v=news-20261230-public-seven-final';
export function start(){
 const {apps}=KENNETH_DATA,lang=document.documentElement.dataset.locale||'ko',ko=lang==='ko';
 const t=(copy[lang]||copy.en).split('|');
 const el=s=>document.querySelector(s),escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const name=a=>escape(ko&&a.slug==='snapclean'?'Snap Clean':a.name[lang]||a.name.en||a.name.ko);
 const app=id=>apps.find(a=>a.slug===id);
 const pic=a=>`<img class="appicon" loading="lazy" src="${escape(a.icon.startsWith('https:')?a.icon:'/'+(a.smallIcon||a.icon))}" alt="">`;
 const activeTime=()=>{const n=new Date().getHours();return n>=5&&n<11?0:n>=11&&n<17?1:2};
 const seasonNow=()=>Math.floor(new Date().getMonth()/3);
 let season=seasonNow(),time=activeTime(),pinned=false,feed,expanded=false;
 let chosenSeason='auto';try{const v=sessionStorage.getItem('kenneth:ui-season');if(/^[0-3]$/.test(v||''))chosenSeason=v;}catch{}
 if(chosenSeason!=='auto')season=Number(chosenSeason);
 const seasons=['spring','summer','autumn','winter'],symbols=['flower','sun','leaf','snow'],clock=['dawn','sun','moon'];
 const root=el('#ka')||document.createElement('div');root.id='ka';root.className=seasons[season];
 const theme=t.slice(14,18), slots=t.slice(11,14);
 const path=a=>(ko?'/':'/'+lang+'/')+'apps/'+a.slug+'/';
 root.hidden=false;root.dataset.ready='true';
 const flag=kind=>`<span class="badge ${kind==='update'?'update':''}">${kind==='update'?t[2]:t[22]}</span>`;
 function recs(slot=time){
  const ids=[['chaengkim','wearsays'],['16mode','boopiri'],['lightled','hushmio']];
  return ids[slot].map(app).filter(Boolean)
 }
 const artSlot=now=>[now.getFullYear(),now.getMonth(),now.getDate(),Math.floor(now.getHours()/3)].join('-');
 let lastArt;
 function update(){
  const now=new Date();
  lastArt=artSlot(now);
  const holiday=renderLandscape(root,now,season,manualSeason,lang);
  document.documentElement.dataset.kaSeason=seasons[season];
  root.querySelectorAll('[data-season]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.season===(manualSeason?String(season):'auto'))));
  el('#ka .pill').innerHTML=ic(holiday?'star':symbols[season],16)+escape(holiday||theme[season])+' <span>·</span> '+slots[time]+ic('down',14);
  root.querySelectorAll('[data-slot]').forEach((b,i)=>{b.classList.toggle('sel',i===time);b.setAttribute('aria-pressed',i===time)});
  const target=el('#ka .picks');
  if(target.dataset.slotIndex!==String(time)){
    target.dataset.slotIndex=time;target.innerHTML=features(recs(),lang);
  }
 }
 function news(){
  if(!feed)return;
  const entries=events(feed).filter(e=>app(e.listing.slug));
  const recent=latestTwoDays(entries);
  const twoDays={ko:'최근 이틀',en:'Latest 2 days',ja:'直近2日',zh:'最近两天',ru:'Последние 2 дня',fil:'Huling 2 araw',hi:'पिछले 2 दिन',es:'Últimos 2 días',pt:'Últimos 2 dias',fr:'2 derniers jours',de:'Letzte 2 Tage',id:'2 hari terakhir'}[lang]||'Latest 2 days';
  el('#news .head h2').innerHTML=escape(t[19])+` <span class="badge update" title="${escape(recent.at(-1)?.date||'')} – ${escape(recent[0]?.date||'')}">${escape(twoDays)} · ${recent.length}</span>`;
  el('#all-news').innerHTML=escape(t[expanded?21:20])+` (${entries.length})`+ic(expanded?'up':'right',16);el('#all-news').setAttribute('aria-expanded',expanded);
  el('#entries').innerHTML=(expanded?entries:featuredNews(entries)).map(e=>{
   const o=e.listing,a=app(o.slug);if(!a)return '';
   const note=escape(releaseNote(e,lang,a));
   return `<details data-event-app="${escape(o.slug)}" data-event-version="${escape(e.version)}" data-event-date="${escape(e.date)}"><summary class="news"><a href="${path(a)}" aria-label="${name(a)}">${pic(a)}</a><span class="name"><a href="${path(a)}">${name(a)}</a> ${flag(e.kind)}</span><span class="summary">${note}</span><span class="date">${e.verified?(ko?'공개 확인 ':'First seen '):''}${e.date.replaceAll('-','.')}</span><span class="more">${ic('right')}</span></summary><div class="log-entry"><b>${storeName(o)} ${escape(e.version)}</b><p>${note}</p><a href="${path(a)}">${name(a)} ↗</a>　<a href="${escape(o.url)}">${storeName(o)} ↗</a></div></details>`
  }).join('')
 }
 let manualSeason=chosenSeason!=='auto';
 function fold(button,box){box.hidden=!box.hidden;button.setAttribute('aria-expanded',!box.hidden)}
 document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.matches('.pill'))fold(b,el('#ka .season-options'));
  if(b.dataset.season){try{sessionStorage.setItem('kenneth:ui-season',b.dataset.season)}catch{}manualSeason=b.dataset.season!=='auto';season=manualSeason?Number(b.dataset.season):seasonNow();if(!manualSeason){pinned=false;time=activeTime()}fold(el('#ka .pill'),el('#ka .season-options'));update()}
  if(b.dataset.slot){time=Number(b.dataset.slot);pinned=true;update()}
  if(b.id==='all-news'){expanded=!expanded;news();refreshStores()}
 });
 root.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&!el('#ka .season-options').hidden){fold(el('#ka .pill'),el('#ka .season-options'));el('#ka .pill').focus()}
 });
 async function refreshDesign(){
  if(location.hostname!=='kennethapps.com')return;
  try{
   const r=await fetch('/assets/season-config.json',{cache:'no-store',credentials:'omit'});
   if(!r.ok)return;
   const c=await r.json();
   if(!/^[123]{4}$/.test(c.choices)||!/^[01]{4}$/.test(c.rotation)||!/^[0-4]{4}$/.test(c.holidays))return;
   const regional=JSON.stringify(Array.isArray(c.regional)?c.regional:[]);
   if(root.dataset.themes===c.choices&&root.dataset.rotation===c.rotation&&root.dataset.holidays===c.holidays&&root.dataset.regional===regional)return;
   Object.assign(root.dataset,{themes:c.choices,rotation:c.rotation,holidays:c.holidays,regional});
   update();
  }catch{/* Keep the latest valid configuration. */}
 }
 const checkTime=(now=new Date())=>{
  const slotChanged=lastArt&&lastArt!==artSlot(now);
  const s=manualSeason?season:seasonNow(),h=pinned?time:activeTime();
  if(s!==season||h!==time||artSlot(now)!==lastArt){time=h;season=s;update()}
  if(slotChanged&&root.dataset.holiday&&now.getHours()>=3)refreshDesign();
 };
 window.addEventListener('pageshow',e=>{if(e.persisted)refreshDesign()});
 watchClock(checkTime);
 feed={schema:1,listings:apps.flatMap(a=>['play','ios'].filter(store=>a.updates?.some(e=>e.store===store)).map(store=>({slug:a.slug,name:a.name[lang],summary:a.desc[lang],store,url:store==='play'?a.playUrl:a.appStoreUrl,history:a.updates.filter(e=>e.store===store)})))};
 news();
 window.kennethStores=data=>withStores(data,feed);
 window.kennethAnswer=(q,l,last)=>{
  const i=t.slice(8,11).indexOf(q);
  if(i===0||!/아이폰|안드로이드|애플|ios|iphone|android|앱스토어/i.test(q)&&/^(아침|점심|저녁|지금).*(추천|어울리)/.test(q)){
   const slot=slots.findIndex(n=>q.startsWith(n));
   const list=i===0?['boopiri','pocketdino','meowbini'].map(app):recs(slot>=0?slot:time);
   return {mode:'faq',category:'recommend',lang:l,message:i===0?t[8]:slots[slot>=0?slot:time]+' · '+t[18],cards:list.map(a=>({slug:a.slug,name:a.name[lang],description:a.desc[lang],links:[{url:'https://kennethapps.com'+(lang==='ko'?'/':'/'+lang+'/')+'apps/'+a.slug+'/',label:t[1]}]}))};
  }
  return storeAnswer(q,lang,apps,feed,last,['','release','update'][i]||'');
 };
 import('/assets/kenneth-chat.mjs?v=12h-notice-short-20261231').then(()=>{
   const q=el('#ask-kenneth .hint');
   if(document.activeElement===q)q.dispatchEvent(new Event('focus'));
 });
 let storeJob;
 const refreshStores=()=>storeJob||(storeJob=Promise.all([load('store-history').then(validate)]).then(([data,p,a])=>{
  const published=new Set(apps.map(a=>a.slug));feed=preserveHistory(feed,data);merge(apps,{...feed,listings:feed.listings.filter(o=>published.has(o.slug))},lang,p,a);update();news();window.dispatchEvent(new Event('kenneth:data'));
 }).catch(()=>{}).finally(()=>{storeJob=null}));
 refreshStores();
 window.addEventListener('pageshow',refreshStores);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshStores()});
 localMidnight(()=>{
  manualSeason=false;try{sessionStorage.removeItem('kenneth:ui-season')}catch{}pinned=false;lastArt=null;checkTime();refreshStores();refreshDesign();
 });
}

const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function features(apps,lang){
 const prefix=lang==='ko'?'/':'/'+lang+'/',badgeLang=['ko','en','ja','zh','ru','fil'].includes(lang)?lang:'en';
 return apps.map(a=>{
  const name=escape(a.name[lang]||a.name.en);
  const badge=(url,store,label)=>url?`<a href="${escape(url)}" target="_blank" rel="noopener noreferrer" aria-label="${name} · ${label}"><img src="/assets/store-badges/${store}-${badgeLang}.${store==='play'?'png':'svg'}" alt="${label}" height="36"></a>`:'';
  return `<article class="pick"><a class="pick-title" href="${prefix}apps/${a.slug}/"><img width="56" height="56" src="/${escape(a.smallIcon||a.icon)}" alt=""><div><h3>${name}</h3><p>${escape(a.summary||a.desc[lang])}</p></div></a><div class="badges">${badge(a.playUrl,'play','Google Play')}${badge(a.appStoreUrl,'appstore','App Store')}</div></article>`;
 }).join('');
}
export function frame(lang,languageName,options={}){
 const ko=lang==='ko',t=(copy[lang]||copy.en).split('|'),theme=t.slice(14,18),slots=t.slice(11,14),clock=['dawn','sun','moon'];
 const {title,accent,statement,apps=[],browse}=options;
 return `<section class="scene"><div class="land-frame"><img class="land" fetchpriority="high" alt=""></div><div class="hero-main">
 <button class="pill" aria-expanded="false" type="button">${theme[0]}</button>
 <div class="season-options" hidden>${theme.map((n,i)=>`<button data-season="${i}">${n}</button>`).join('')}<button data-season="auto">${ko?'자동':'Auto'}</button></div>
 <h1>${escape(title)} <em>${escape(accent)}</em></h1><p class="sub">${escape(statement)} <b>· Android / iOS</b></p>
 <a class="explore" href="#apps">${escape(browse)} ${ic('down',18)}</a></div></section>
 <section class="shell spotlight"><div class="spot-head"><h2>${t[18]}</h2><div class="times">${slots.map((n,i)=>`<button class="time" data-slot="${i}">${ic(clock[i])}${n}</button>`).join('')}</div></div>
 <div class="picks">${features(apps,lang)}</div></section>
 <form id="ask-kenneth" class="search">${ic('spark',20)}<span>Kenneth AI</span><input class="hint" autocomplete="off" maxlength="240" aria-label="${t[7]}" placeholder="${t[7]}"><button type="submit" class="send" aria-label="${ko?'질문 보내기':'Send'}">${ic('arrow',19)}</button></form>
 <div id="kenneth-chat-open"><div id="chat-host"></div></div>`;
}
export function newsFrame(lang){
 const t=(copy[lang]||copy.en).split('|');
 return `<section class="container feed" id="news"><div class="head"><h2>${t[19]}</h2><button id="all-news" class="more" aria-expanded="false">${t[20]} ${ic('right',16)}</button></div><div id="entries"></div></section>`;
}
