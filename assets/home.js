/* The same card renderer builds the static HTML and enhances it in the browser. */
(function () {
  'use strict';
  const data = typeof module !== 'undefined' && module.exports ? {
    apps: require('../data/apps.json'), translations: require('../data/translations.json'), hero: require('../data/hero.json'), releases: require('../data/store-history.json').listings.flatMap(o=>o.history.filter(e=>e.kind==='release').map(e=>({slug:o.slug,store:o.store,date:e.date,publishedAt:e.publishedAt})))
  } : window.KENNETH_DATA=JSON.parse(document.getElementById('catalog-data').textContent);
  const languages = Object.keys(data.translations);
  const groups = ['all', 'life', 'photo', 'design', 'learning', 'tools', 'play', 'faith'];
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
  const local = (value, lang) => typeof value === 'object' && !Array.isArray(value) ? value[lang] ?? value.en ?? value.ko : value;
  const t = (key, lang) => data.translations[lang][key] ?? data.translations.en[key] ?? '';
  const homePath = lang => lang==='ko'?'/':'/'+lang+'/';
  const appPath = (app,lang) => homePath(lang)+'apps/'+app.slug+'/';
  const asset = value => /^https:\/\/(?:play-lh\.googleusercontent\.com|is\d+-ssl\.mzstatic\.com)\//.test(value) ? value : '/'+value.replace(/^\/+/, '');
  const arrow = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const screenshotLocale = (app,lang) => (app.iosShots?.length||app.localizedScreenshots?.[lang]?.length) ? lang : app.localizedScreenshots?.en?.length ? 'en' : null;
  const shotsFor = (app,lang) => (app.localizedScreenshots?.[screenshotLocale(app,lang)] ?? []).map(shot=>({
    ...shot,platform:'Google Play',src:shot.src??shot.sourceUrl,thumb:shot.thumb??shot.sourceUrl.replace(/=w1000$/,'=w400')
  })).concat((app.iosShots||[]).map(shot=>({...shot,platform:'App Store',src:shot.sourceUrl,thumb:shot.sourceUrl})));
  function screenshotNotice(app,lang){
    const actual=screenshotLocale(app,lang);
    if(!actual)return '<p class="gallery-language-message" role="status">'+escape(t('gallery.unavailable',lang))+'</p>';
    return actual===lang?'':'<p class="gallery-language-message">'+escape(t('gallery.fallbackEnglish',lang))+'</p>';
  }
  function heroEntries(lang='ko') {
    const featured = data.hero.map(choice => {
      const app = data.apps.find(app => app.slug === choice.slug);
      const available = app?shotsFor(app,lang):[];
      const shot = available.filter(shot => shot.platform === choice.platform)[choice.index] ?? available[0];
      return {app, shot};
    });
    const original=[...featured,...data.apps.filter(app=>!data.hero.some(choice=>choice.slug===app.slug)).map(app=>({app,shot:shotsFor(app,lang)[0]}))].filter(item=>item.app&&item.shot);
    const releases=[...(data.releases||[])].sort((a,b)=>b.date.localeCompare(a.date)||(Date.parse(b.publishedAt)||0)-(Date.parse(a.publishedAt)||0)||a.slug.localeCompare(b.slug));
    const newest=releases[0]?.date;
    const cutoff=newest&&new Date(Date.parse(newest+'T00:00:00Z')-86400000).toISOString().slice(0,10);
    const promoted=[],seen=new Set();
    for(const release of releases.filter(r=>r.date>=cutoff)){
      const app=data.apps.find(a=>a.slug===release.slug);
      const shot=app&&shotsFor(app,lang).find(s=>s.platform===(release.store==='play'?'Google Play':'App Store'));
      if(app&&shot&&!seen.has(app.slug)){promoted.push({app,shot});seen.add(app.slug);}
    }
    // Keep every prior featured screenshot, including additional slides for a promoted app.
    return [...promoted,...original.filter(item=>!promoted.some(p=>p.app.slug===item.app.slug&&p.shot.src===item.shot.src))];
  }
  function heroSlides(lang) {
    return heroEntries(lang).map(({app,shot},index) => {
      const name=escape(local(app.name,lang));
      return `<li data-screenshot-locale="${screenshotLocale(app,lang)}" class="hero-slide tone-${app.tone}${shot.width>shot.height?' is-landscape':''}"><a class="hero-screen" href="${appPath(app,lang)}" aria-label="${name} · ${escape(t('hero.open',lang))}"><span class="hero-screen-image"><img src="${asset(shot.thumb)}" alt="${name} · ${escape(t('gallery.label',lang))} (${shot.platform} · ${screenshotLocale(app,lang).toUpperCase()})" referrerpolicy="no-referrer" width="${shot.width}" height="${shot.height}" loading="${index===0?'eager':'lazy'}" decoding="async"${index===0?' fetchpriority="high"':''}></span><span class="hero-screen-caption"><img src="${asset(app.icon)}" alt="" width="30" height="30" loading="lazy"><span><strong>${name}</strong><span>${escape(local(app.category,lang))}${screenshotLocale(app,lang)!==lang?' · EN':''}</span></span><span class="hero-screen-arrow" aria-hidden="true">↗</span></span></a></li>`;
    }).join('');
  }
  function storeOption(app, store, lang) {
    const label = escape(t('store.'+store,lang));
    const name = escape(local(app.name,lang));
    const url = store==='play'?app.playUrl:app.appStoreUrl;
    if(!url)return '<span class="soon-badge">'+label+' · '+escape(t('store.soon',lang))+'</span>';
    if(app.live||app.noQR?.[store==='play'?'playUrl':'appStoreUrl'])return '<div class="store-option"><a class="app-detail-link" href="'+escape(url)+'">'+label+' ↗</a></div>';
    const qr = `/assets/store-qr/${app.slug}-${store}.png?v=20261018-apps`;
    const badgeLang = ['ko','en','ja','zh','ru','fil'].includes(lang)?lang:'en';
    const badge = `/assets/store-badges/${store}-${badgeLang}.${store==='play'?'png':'svg'}`;
    return `<div class="store-option"><div class="store-download"><h5>${label}</h5><a class="store-badge-link ${store}" href="${escape(url)}" target="_blank" rel="noopener noreferrer" aria-label="${name} · ${label} · ${escape(t('store.download',lang))}"><img src="${badge}" alt="${label} · ${escape(t('store.download',lang))}" loading="lazy" decoding="async"></a></div><div class="store-qr"><a class="qr-link" href="${escape(url)}" target="_blank" rel="noopener noreferrer" aria-label="${name} · ${label} · ${escape(t('store.open',lang))}"><img src="${qr}" alt="${name} · ${label} ${escape(t('store.qr',lang))}" width="144" height="144" loading="lazy" decoding="async"></a><a class="qr-save" href="${qr}" download="${app.slug}-${store}-qr.png" aria-label="${name} · ${label} · ${escape(t('store.saveQr',lang))}">${escape(t('store.saveQr',lang))} <span aria-hidden="true">↓</span></a></div></div>`;
  }
  // Resolve the reviewed image by source, even if a store later changes the order.
  const screens=typeof module!=='undefined'?require('../data/home-screens.json'):{};
  const summaries=typeof module!=='undefined'?require('../data/home-summaries.json'):{};
  function summaryText(app,lang) {
    if(lang==='ko'&&summaries[app.slug])return summaries[app.slug];
    const heading=local(app.headline,lang),name=local(app.name,lang);
    const value=heading&&heading!==name?heading:local(app.desc,lang);
    return String(value).split(/(?<=[.!?。！？])(?:\s+|(?=[^\x00-\x7f]))/u)[0].trim();
  }
  function mainShot(app,lang){
    const url=screens[app.slug]?.[lang];
    return url&&shotsFor(app,lang).find(s=>s.sourceUrl===url||s.src===url);
  }
  function summaryCard(app,lang){
    const {ui}=require('../scripts/discovery.cjs'),w=ui(lang);
    const name=escape(local(app.name,lang)),shot=mainShot(app,lang);
    const label=escape(local(app.category,lang)),text=escape(summaryText(app,lang));
    const status=app.appStoreUrl?'Android · iOS':'Android';
    const soon=!app.androidOnly&&!app.appStoreUrl?'<span class="later">iOS '+escape(t('store.soon',lang))+'</span>':'';
    const url=appPath(app,lang),slug=app.slug;
    const src=shot?.thumb?.replace(/=w\d+$/,'=w216');
    const pic=src?'<img class="main-screen" loading="lazy" decoding="async" referrerpolicy="no-referrer" width="'+shot.width+'" height="'+shot.height+'" src="'+escape(asset(src))+'" alt="'+name+' · '+w[6]+'">':'';
    const book=require('./seasonal.mjs').ic('book',20);
    return '<article class="app-card compact" id="app-'+slug+'" aria-labelledby="name-'+slug+'">'+
      '<a class="card-body" href="'+url+'"><div class="platforms"><span>'+status+'</span>'+soon+'</div>'+
      '<div class="card-intro"><img class="app-icon" src="'+escape(asset(app.smallIcon||app.icon))+'" width="44" height="44" alt="" loading="lazy" decoding="async">'+
      '<div><h3 id="name-'+slug+'">'+name+'</h3><small>'+label+'</small></div></div>'+
      '<p>'+text+'</p><span class="app-detail-link">'+escape(t('hero.open',lang))+' <span aria-hidden="true">→</span></span>'+pic+'</a>'+
      '<button type="button" class="save-app" data-ka-follow="'+slug+'" data-name="'+name+'" data-save-label="'+w[9]+'" data-remove="'+w[10]+'" hidden>'+book+'</button></article>';
  }
  function card(app, lang, {detail=false}={}) {
    if(!detail)return summaryCard(app,lang);
    const main=mainShot(app,lang);
    const mainLabel=require('../scripts/discovery.cjs').ui(lang)[6];
    const name = escape(local(app.name, lang));
    const shots = shotsFor(app,lang);
    if(main)shots.sort((a,b)=>Number(b.src===main.src)-Number(a.src===main.src));
    const headline = local(app.headline,lang);
    const intro = `<p class="app-desc">${escape(local(app.desc,lang))}</p>`;
    const gallery = shots.map((s,i) => `<a referrerpolicy="no-referrer" data-screenshot-locale="${screenshotLocale(app,lang)}" class="screen-link${s.width>s.height?' is-landscape':''}" href="${asset(s.src)}" data-store-url="${escape(s.platform==='App Store'?app.appStoreUrl:app.playUrl)}" data-shot="${i}" data-main="${s.src===main?.src}" data-app="${app.slug}" aria-label="${name} · ${escape(t('gallery.open',lang))} ${i+1} · ${s.platform}"><img src="${asset(s.thumb)}" alt="${name} · ${s.src===main?.src?mainLabel:escape(t('gallery.label',lang))+' '+(i+1)} · ${escape(local(app.category,lang))} (${s.platform} · ${screenshotLocale(app,lang).toUpperCase()})" referrerpolicy="no-referrer" width="${s.width}" height="${s.height}" loading="lazy" decoding="async"><span class="screen-zoom" aria-hidden="true">↗</span>${s.platform==='App Store'?'<span class="screen-platform">iPhone</span>':''}</a>`).join('');
    return `<article class="app-card tone-${app.tone}" id="app-${app.slug}" aria-labelledby="name-${app.slug}">
      <div class="app-head"><img class="app-icon" src="${escape(asset(app.icon))}" alt="" width="52" height="52" loading="lazy"><div class="app-name"><h3 id="name-${app.slug}"><a href="${appPath(app,lang)}">${name}</a></h3><p>${escape(local(app.category,lang))}</p></div></div>
      ${detail?'':`<div class="app-intro">${intro}</div>`}
      <div class="gallery-wrap" data-screenshot-locale="${screenshotLocale(app,lang)??'unavailable'}">${screenshotNotice(app,lang)}<div class="screenshot-track" id="gallery-${app.slug}" role="group" aria-label="${name} · ${escape(t('gallery.label',lang))}">${gallery}</div>
      ${shots.length?`<div class="gallery-footer"><span>${escape(t('gallery.hint',lang))}</span><div class="gallery-controls"><button class="icon-btn gallery-prev" type="button" data-gallery="${app.slug}" data-direction="-1" aria-label="${name} · ${escape(t('gallery.prev',lang))}">${arrow}</button><button class="icon-btn" type="button" data-gallery="${app.slug}" data-direction="1" aria-label="${name} · ${escape(t('gallery.next',lang))}">${arrow}</button></div></div>`:''}</div>
      <div class="app-copy"><button type="button" class="ka-follow" data-ka-follow="${escape(app.slug)}" hidden></button>${detail?`<h4>${escape(headline)}</h4>${intro}`:''}<ul class="app-tags">${(local(app.tags,lang)||[]).map(tag=>`<li>${escape(tag)}</li>`).join('')}</ul>
      ${app.note?.[lang]?`<details class="app-note"><summary>${escape(t('details',lang))}</summary><p>${escape(local(app.note,lang))}</p></details>`:''}
      ${app.playDescription?.[lang]?`<details class="app-note store-description"><summary>Google Play · ${escape(t('details',lang))}</summary><p>${escape(app.playDescription[lang])}</p></details>`:''}
      ${app.iosDescription?'<details class="app-note store-description"><summary>App Store · '+escape(t('details',lang))+'</summary><p>'+escape(app.iosDescription)+'</p></details>':''}
      ${app.updates?.length?'<details class="app-note updates"><summary>'+ (lang==='ko'?'출시 및 업데이트 기록':'Version history')+' ('+app.updates.length+')</summary>'+app.updates.map(e=>'<p><strong>'+escape(e.date)+' · '+(e.store==='play'?'Google Play':'App Store')+' '+escape(e.version)+'</strong><br>'+escape((lang==='ko'?(e.translations?.ko||e.notes):e.translations?.[lang])||e.translations?.en||(e.kind==='release'?(lang==='ko'?'출시':'Release'):'—'))+'</p>').join('')+'</details>':''}
      <a class="app-detail-link" href="${appPath(app,lang)}" aria-label="${name} · ${escape(t('hero.open',lang))}">${escape(t('hero.open',lang))} <span aria-hidden="true">↗</span></a>
      <div class="app-downloads"><p class="download-hint">${escape(t('store.hint',lang))}</p>${app.storeNotice?`<p class="store-notice">${escape(local(app.storeNotice,lang))}</p>`:''}<div class="store-options">${storeOption(app,'play',lang)+(app.androidOnly?'':storeOption(app,'appstore',lang))}</div></div></div></article>`;
  }
  function filters(lang, selected='all') {
    return groups.map(g=>[g,g==='all'?data.apps.length:data.apps.filter(app=>app.group===g).length]).filter(([,count])=>count>0).map(([g,count])=>`<button class="filter-chip${g===selected?' active':''}" type="button" data-filter="${g}" aria-pressed="${g===selected}">${escape(t('filter.'+g,lang))}<span>${count}</span></button>`).join('');
  }
  function latestRelease(app){return (app.updates||[]).filter(x=>x.kind==='release').map(x=>x.date).sort().at(-1)||'';}
  function discoverApps(apps,lang,{query='',group='all',platform='all',order='featured',onlySaved=false,isSaved=()=>false}={}){
    const words=query.normalize('NFKC').trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
    const searchable=app=>[local(app.name,lang),app.name?.en,app.name?.ko,app.slug,local(app.category,lang),app.summary,local(app.desc,lang),...(local(app.tags,lang)||[])].join(' ').normalize('NFKC').toLocaleLowerCase();
    const result=apps.filter(app=>(group==='all'||app.group===group)&&(platform!=='appstore'||app.appStoreUrl)&&(platform!=='play'||app.playUrl)&&(!onlySaved||isSaved(app.slug))&&words.every(word=>searchable(app).includes(word)));
    if(order==='recent')result.sort((a,b)=>(b.updates?.[0]?.date||'').localeCompare(a.updates?.[0]?.date||''));
    if(order==='release')result.sort((a,b)=>latestRelease(b).localeCompare(latestRelease(a)));
    if(order==='name')result.sort((a,b)=>String(local(a.name,lang)).localeCompare(String(local(b.name,lang)),lang));
    return result;
  }
  if (typeof module !== 'undefined' && module.exports) { module.exports={summaryText,mainShot,discoverApps,card,filters,escape,heroEntries,heroSlides,homePath,appPath,shotsFor,screenshotLocale,asset}; return; }

  // A URL always serves one language, including before JavaScript runs.
  const lang=document.documentElement.dataset.locale||'ko';
  const legacyLang=new URLSearchParams(location.search).get('lang');
  if(languages.includes(legacyLang)) {
    location.replace(homePath(legacyLang)+location.hash);
    return;
  }
  let activeGroup='all';
  const order=document.getElementById('app-order');
  const followed=document.getElementById('app-followed');
  const grid=document.getElementById('app-grid');
  const search=document.getElementById('app-search');
  const platform=document.getElementById('platform');
  const cards=new Map(data.apps.map(app=>[app.slug,document.getElementById('app-'+app.slug)]));
  const empty=document.querySelector('#empty-state p');
  const savedLink=document.getElementById('saved-link');
  function renderApps() {
    const apps=discoverApps(data.apps,lang,{query:search.value,group:activeGroup,platform:platform.value,order:order?.value,onlySaved:followed?.checked,isSaved:slug=>window.kennethFollow?.has(slug)});
    grid.replaceChildren(...apps.map(a=>cards.get(a.slug)));
    empty.textContent=followed.checked&&!data.apps.some(a=>window.kennethFollow?.has(a.slug))?empty.dataset.savedEmpty:t('empty',lang);
    document.getElementById('result-count').textContent=apps.length+(lang==='ko'?'':' ')+t('results',lang);
    document.getElementById('empty-state').hidden=apps.length!==0;
    window.dispatchEvent(new Event('kenneth:cards'));
  }
  function reset(onlySaved=false){
    activeGroup='all';search.value='';platform.value='all';order.value='featured';followed.checked=onlySaved;
    document.getElementById('app-filters').innerHTML=filters(lang);
    renderApps();
  }
  savedLink.addEventListener('click',e=>{
    e.preventDefault();reset(true);location.hash='apps';document.getElementById('apps').scrollIntoView();followed.focus({preventScroll:true});
  });
  for(const link of document.querySelectorAll('a[href="#apps"]'))link.addEventListener('click',()=>{if(followed.checked)reset()});
  window.addEventListener('pageshow',()=>{
    const url=new URL(location);
    if(url.searchParams.has('saved')){url.searchParams.delete('saved');history.replaceState(null,'',url);reset(true)}
    else renderApps();
  });
  grid.addEventListener('error',e=>{if(e.target.matches('.main-screen'))e.target.hidden=true},true);
  document.getElementById('app-filters').addEventListener('click',event=>{
    const button=event.target.closest('[data-filter]');if(!button)return;activeGroup=button.dataset.filter;
    document.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('active',b.dataset.filter===activeGroup);b.setAttribute('aria-pressed',b.dataset.filter===activeGroup);});renderApps();
  });
  let searchTimer; search.addEventListener('input',()=>{clearTimeout(searchTimer);searchTimer=setTimeout(renderApps,120)});
  order?.addEventListener('change',renderApps);
  followed?.addEventListener('change',renderApps);
  window.addEventListener('kenneth:follow',()=>{if(followed?.checked){const b=document.activeElement,at=[...grid.querySelectorAll('button')].indexOf(b);renderApps();if(at>=0)(grid.querySelectorAll('button')[at]||grid.querySelector('button')||followed).focus()}});
  platform.addEventListener('change',renderApps);
  document.getElementById('reset-filters').addEventListener('click',()=>{reset();search.focus();});
  document.getElementById('lang-picker').addEventListener('change',event=>{
    window.kennethLanguage.navigate(event.target.value);
  });
  import('/assets/home-season.mjs?v=discovery-20261231').then(m=>m.start());
})();
