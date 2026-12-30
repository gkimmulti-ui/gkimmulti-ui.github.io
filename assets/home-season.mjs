import {renderLandscape,watchClock} from './hero-calendar.mjs?v=region1';
import {ic} from './seasonal.mjs?v=24d';
import {copy} from './season-copy.mjs';
import {storeName,events,merge,load,validate,storeAnswer,recent,withStores,releaseNote,localMidnight,preserveHistory,latestTwoDays,featuredNews} from './store-feed.mjs?v=news-20261230-public-seven-verified';
export function start(){
 const {apps}=KENNETH_DATA,lang=document.documentElement.dataset.locale||'ko',ko=lang==='ko';
 const t=(copy[lang]||copy.en).split('|');
 const el=s=>document.querySelector(s),escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const name=a=>escape(ko&&a.slug==='snapclean'?'Snap Clean':a.name[lang]||a.name.en||a.name.ko);
 const app=id=>apps.find(a=>a.slug===id);
 const pic=a=>`<img class="appicon" src="${escape(a.icon.startsWith('https:')?a.icon:'/'+a.icon)}" alt="">`;
 const activeTime=()=>{const n=new Date().getHours();return n>=5&&n<11?0:n>=11&&n<17?1:2};
 const seasonNow=()=>Math.floor(new Date().getMonth()/3);
 let season=seasonNow(),time=activeTime(),pinned=false,feed,expanded=false;
 let chosenSeason='auto';try{const v=sessionStorage.getItem('kenneth:ui-season');if(/^[0-3]$/.test(v||''))chosenSeason=v;}catch{}
 if(chosenSeason!=='auto')season=Number(chosenSeason);
 const seasons=['spring','summer','autumn','winter'],symbols=['flower','sun','leaf','snow'],clock=['dawn','sun','moon'];
 const root=el('#ka')||document.createElement('div');root.id='ka';root.className=seasons[season];
 const theme=t.slice(14,18), slots=t.slice(11,14);
 const language=el('#lang-picker');
 const extra=[...document.querySelectorAll('.site-header .nav-links a')].filter(x=>['#about','#portfolio','#contact'].includes(x.hash)).map(x=>x.outerHTML).join('');
 if(!root.firstElementChild)root.innerHTML=frame(lang,escape(language.selectedOptions[0]?.textContent));
 if(ko&&innerWidth<500)root.querySelector('input').placeholder='궁금한 앱을 물어보세요';
 root.hidden=false;
  if(!root.isConnected)el('#main').prepend(root);root.querySelector('.language').append(language);
 el('#ka .navmore').innerHTML=el('#ka .navlist').innerHTML+extra;
 document.body.classList.add('seasons');root.dataset.ready='true';
 let saved=new Set();
 try{saved=new Set(JSON.parse(localStorage.getItem('kenneth:saved')||'[]'))}catch{}
 const flag=kind=>`<span class="badge ${kind==='update'?'update':''}">${kind==='update'?t[2]:t[22]}</span>`;
 const badge=a=>{const event=a.updates?.find(e=>recent(e.date)&&e.kind==='release')||a.updates?.find(e=>recent(e.date,14));return event?flag(event.kind):''};
 const save=a=>`<button class="save" aria-pressed="${saved.has(a.slug)}" aria-label="${t[4]} · ${name(a)}" data-save="${a.slug}">${ic('book',20)}</button>`;
 function bookmarks(){
  const list=apps.filter(a=>saved.has(a.slug));
  el('#bookmarks').innerHTML=`<h2>${t[4]}</h2>`+(list.length?list.map(a=>`<div><a href="#app-${a.slug}">${pic(a)}${name(a)}</a>${save(a)}</div>`).join(''):`<p>${t[23]}</p>`);
  document.querySelectorAll('[data-save]').forEach(b=>b.setAttribute('aria-pressed',saved.has(b.dataset.save)));
 }
 function decorate(){
  for(const a of apps){
   const head=document.getElementById('name-'+a.slug);
   if(head&&!head.querySelector('.save'))head.insertAdjacentHTML('beforeend',badge(a)+save(a));
  }bookmarks()
 }
 window.addEventListener('kenneth:cards',decorate);
 window.addEventListener('kenneth:follow',()=>{try{saved=new Set(JSON.parse(localStorage.getItem('kenneth:saved')||'[]'));bookmarks()}catch{}});
 function recs(slot=time){
  const ids=[['levelday','chaengkim','lumiday'],['boopiri','snapclean',['meowbini','pocketdino','lumascape','pocketsanta'][season]],['snaplog','lightwall','hushmio']];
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
  el('#ka .head h2').innerHTML=ic(clock[time],30,['#e68e29','#f29a17','#6366bb'][time])+(ko?['아침을 시작하는 앱','점심시간에 어울리는 앱','하루를 마무리하는 앱'][time]:slots[time]+' · '+t[18]);
  root.querySelectorAll('[data-slot]').forEach((b,i)=>{b.classList.toggle('sel',i===time);b.setAttribute('aria-pressed',i===time)});
  const blurbs={boopiri:'유령 친구들과 가볍게 숨바꼭질',snapclean:'비슷한 사진을 한눈에 비교하고 정리',pocketsanta:'산타와 루돌프가 내 화면 위를 산책해요'};
  el('#ka .recommend .grid').innerHTML=recs().map(a=>`<article class="rec">${pic(a)}<div><h3><a href="#app-${a.slug}">${name(a)}</a>${badge(a)}</h3><div class="summary">${escape((ko&&blurbs[a.slug])||a.headline?.[lang]||a.desc[lang]||a.desc.en)}</div><div class="meta">${escape(a.category[lang]||a.category.en)} · ${a.appStoreUrl?'Android + iOS':'Android'}</div></div>${save(a)}</article>`).join('');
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
   return `<details data-event-app="${escape(o.slug)}" data-event-version="${escape(e.version)}" data-event-date="${escape(e.date)}"><summary class="news">${pic(a)}<span class="name">${name(a)} ${flag(e.kind)}</span><span class="summary">${note}</span><span class="date">${e.verified?(ko?'공개 확인 ':'First seen '):''}${e.date.replaceAll('-','.')}</span><span class="more">${ic('right')}</span></summary><div class="log-entry"><b>${storeName(o)} ${escape(e.version)}</b><p>${note}</p><a href="#app-${a.slug}">${name(a)} ↗</a>　<a href="${escape(o.url)}">${storeName(o)} ↗</a></div></details>`
  }).join('')
 }
 let manualSeason=chosenSeason!=='auto';
 function fold(button,box){box.hidden=!box.hidden;button.setAttribute('aria-expanded',!box.hidden)}
 document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.save){const id=b.dataset.save;saved.has(id)?saved.delete(id):saved.add(id);try{localStorage.setItem('kenneth:saved',JSON.stringify([...saved]))}catch{}bookmarks();window.dispatchEvent(new Event('kenneth:bookmarks'))}
  if(b.id==='saved'){const other=el('#ka .navmore');if(!other.hidden)fold(el('#menu'),other);fold(b,el('#bookmarks'));}
  if(b.id==='menu'){const other=el('#bookmarks');if(!other.hidden)fold(el('#saved'),other);fold(b,el('#ka .navmore'));}
  if(b.matches('.pill'))fold(b,el('#ka .season-options'));
  if(b.dataset.season){try{sessionStorage.setItem('kenneth:ui-season',b.dataset.season)}catch{}manualSeason=b.dataset.season!=='auto';season=manualSeason?Number(b.dataset.season):seasonNow();if(!manualSeason){pinned=false;time=activeTime()}fold(el('#ka .pill'),el('#ka .season-options'));update()}
  if(b.dataset.slot){time=Number(b.dataset.slot);pinned=true;update()}
  if(b.id==='all-news'){expanded=!expanded;news();refreshStores()}
 });
 const navLinks=()=>root.querySelectorAll('header .navlist a,header .navmore a');
 const syncNavigation=()=>{
   let active='#ka';const top=root.querySelector('header .nav').getBoundingClientRect().height+40;
   for(const id of ['#news','#apps','#about','#portfolio','#contact']){const section=el(id);if(section&&section.getBoundingClientRect().top<=top)active=id;}
   if(!Array.from(navLinks()).some(a=>a.getAttribute('href')===active)&&active!=='#ka')active='#apps';
   navLinks().forEach(a=>{const on=a.getAttribute('href')===active;a.classList.toggle('on',on);if(on)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
 };
 let navFrame=0;window.addEventListener('scroll',()=>{if(!navFrame)navFrame=requestAnimationFrame(()=>{navFrame=0;syncNavigation()});},{passive:true});
 root.querySelector('header').addEventListener('click',e=>{const a=e.target.closest('.navmore a,#bookmarks a');if(!a)return;for(const [button,box] of [[el('#menu'),el('#ka .navmore')],[el('#saved'),el('#bookmarks')]])if(!box.hidden)fold(button,box);});
 root.querySelector('header').addEventListener('keydown',e=>{if(e.key==='Escape')for(const [button,box] of [[el('#menu'),el('#ka .navmore')],[el('#saved'),el('#bookmarks')]])if(!box.hidden){fold(button,box);button.focus({preventScroll:true});}});
 syncNavigation();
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
 watchClock(checkTime);decorate();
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
 import('/assets/kenneth-chat.mjs?v=nav-chat-20261225').then(()=>{
   const q=el('#ask-kenneth .hint');
   if(document.activeElement===q)q.dispatchEvent(new Event('focus'));
 });
 let storeJob;
 const refreshStores=()=>storeJob||(storeJob=Promise.all([load('store-history').then(validate),load('store-media/'+lang).catch(()=>null),load('store-media/ios').catch(()=>null)]).then(([data,p,a])=>{
  feed=preserveHistory(feed,data);merge(apps,feed,lang,p,a);update();news();window.dispatchEvent(new Event('kenneth:data'));
 }).catch(()=>{}).finally(()=>{storeJob=null}));
 refreshStores();
 window.addEventListener('pageshow',refreshStores);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshStores()});
 localMidnight(()=>{
  manualSeason=false;try{sessionStorage.removeItem('kenneth:ui-season')}catch{}pinned=false;lastArt=null;checkTime();refreshStores();refreshDesign();
 });
}

export function frame(lang,languageName){
 const ko=lang==='ko',t=(copy[lang]||copy.en).split('|'),theme=t.slice(14,18),slots=t.slice(11,14),clock=['dawn','sun','moon'];
 return `<header><div class="shell nav"><a class="brand" href="#ka"><img alt="" src="/images/kenneth-logo.png">Kenneth App</a><nav class="navlist">
 <a class="on" href="#ka">${t[0]}</a><a href="#apps">${t[1]}</a><a href="#news">${t[2]}<i></i></a><a href="/upcoming/?lang=${lang}">${t[3]}</a></nav>
 <div class="toolbar"><label class="language">${ic('globe',19)}<span>${languageName}</span>${ic('down',14)}</label><span class="vr"></span><button id="saved" aria-expanded="false" aria-label="${t[4]}">${ic('book',20)}<span>${t[4]}</span></button><button id="menu" aria-label="Menu" aria-expanded="false">${ic('bars',23)}</button></div></div>
 <nav class="shell navmore" hidden></nav><div class="shell" id="bookmarks" hidden></div></header>
 <section class="scene"><div class="land-frame"><img class="land" fetchpriority="high" alt=""></div><div class="hero-main"><button class="pill" aria-expanded="false"></button>
 <div class="season-options" hidden>${theme.map((n,i)=>`<button data-season="${i}">${n}</button>`).join('')}<button data-season="auto">${ko?'자동':'Auto'}</button></div>
 <h1>${ko?'오늘은 <em>어떤 앱</em>이 필요하세요?':t[5]}</h1><p class="sub">${t[6]}</p>
 <form id="ask-kenneth" class="search">${ic('spark',27)}<input class="hint" autocomplete="off" maxlength="240" aria-label="${t[7]}" placeholder="${t[7]}"><button type="submit" class="send" aria-label="${ko?'질문 보내기':'Send'}">${ic('arrow',26)}</button></form>
 <div class="tags">${['coffee','star','refresh'].map((k,i)=>`<button class="tag" data-q="${i}">${ic(k,16)}${t[i+8]}</button>`).join('')}</div></div></section>
 <div id="chat-host"></div><section class="shell recommend"><div class="head"><h2></h2><div class="times">${slots.map((n,i)=>`<button class="time" data-slot="${i}">${ic(clock[i])}${n}</button>`).join('')}</div></div><div class="grid"></div></section>
 <section class="shell feed" id="news"><div class="head"><h2>${t[19]}</h2><button id="all-news" class="more" aria-expanded="false">${t[20]} ${ic('right',16)}</button></div><div id="entries"></div></section>`;
}
