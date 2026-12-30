/* The same card renderer builds the static HTML and enhances it in the browser. */
(function () {
  'use strict';
  const data = typeof module !== 'undefined' && module.exports ? {
    apps: require('../data/apps.json'), translations: require('../data/translations.json'), hero: require('../data/hero.json'), releases: require('../data/store-history.json').listings.flatMap(o=>o.history.filter(e=>e.kind==='release').map(e=>({slug:o.slug,store:o.store,date:e.date,publishedAt:e.publishedAt})))
  } : KENNETH_DATA;
  const languages = Object.keys(data.translations);
  const groups = ['all', 'life', 'photo', 'design', 'learning', 'tools', 'play', 'faith'];
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
  const local = (value, lang) => typeof value === 'object' && !Array.isArray(value) ? value[lang] ?? value.en ?? value.ko : value;
  const t = (key, lang) => data.translations[lang][key] ?? data.translations.en[key] ?? '';
  const homePath = lang => lang==='ko'?'/':'/'+lang+'/';
  const appPath = (app,lang) => app.live?(app.playUrl||app.appStoreUrl):homePath(lang)+'apps/'+app.slug+'/';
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
      return `<li data-screenshot-locale="${screenshotLocale(app,lang)}" class="hero-slide tone-${app.tone}${shot.width>shot.height?' is-landscape':''}"><a class="hero-screen" href="#app-${app.slug}" aria-label="${name} · ${escape(t('hero.open',lang))}"><span class="hero-screen-image"><img src="${asset(shot.thumb)}" alt="${name} · ${escape(t('gallery.label',lang))} (${shot.platform} · ${screenshotLocale(app,lang).toUpperCase()})" referrerpolicy="no-referrer" width="${shot.width}" height="${shot.height}" loading="${index===0?'eager':'lazy'}" decoding="async"${index===0?' fetchpriority="high"':''}></span><span class="hero-screen-caption"><img src="${asset(app.icon)}" alt="" width="30" height="30" loading="lazy"><span><strong>${name}</strong><span>${escape(local(app.category,lang))}${screenshotLocale(app,lang)!==lang?' · EN':''}</span></span><span class="hero-screen-arrow" aria-hidden="true">↗</span></span></a></li>`;
    }).join('');
  }
  function storeOption(app, store, lang) {
    const label = escape(t('store.'+store,lang));
    const name = escape(local(app.name,lang));
    const url = store==='play'?app.playUrl:app.appStoreUrl;
    if(!url) return `<div class="store-option store-upcoming"><div class="upcoming-symbol" aria-hidden="true">◷</div><h5>${label}</h5><strong>${escape(t('store.soon',lang))}</strong><p>${escape(t('store.soonDetail',lang))}</p></div>`;
    if(app.live||app.noQR?.[store==='play'?'playUrl':'appStoreUrl'])return '<div class="store-option"><a class="app-detail-link" href="'+escape(url)+'">'+label+' ↗</a></div>';
    const qr = `/assets/store-qr/${app.slug}-${store}.png?v=20261018-apps`;
    const badgeLang = ['ko','en','ja','zh','ru','fil'].includes(lang)?lang:'en';
    const badge = `/assets/store-badges/${store}-${badgeLang}.${store==='play'?'png':'svg'}`;
    return `<div class="store-option"><div class="store-download"><h5>${label}</h5><a class="store-badge-link ${store}" href="${escape(url)}" target="_blank" rel="noopener noreferrer" aria-label="${name} · ${label} · ${escape(t('store.download',lang))}"><img src="${badge}" alt="${label} · ${escape(t('store.download',lang))}" loading="lazy" decoding="async"></a></div><div class="store-qr"><a class="qr-link" href="${escape(url)}" target="_blank" rel="noopener noreferrer" aria-label="${name} · ${label} · ${escape(t('store.open',lang))}"><img src="${qr}" alt="${name} · ${label} ${escape(t('store.qr',lang))}" width="144" height="144" loading="lazy" decoding="async"></a><a class="qr-save" href="${qr}" download="${app.slug}-${store}-qr.png" aria-label="${name} · ${label} · ${escape(t('store.saveQr',lang))}">${escape(t('store.saveQr',lang))} <span aria-hidden="true">↓</span></a></div></div>`;
  }
  function card(app, lang, {detail=false}={}) {
    const name = escape(local(app.name, lang));
    const shots = shotsFor(app,lang);
    const headline = local(app.headline,lang);
    const intro = `<p class="app-desc">${escape(local(app.desc,lang))}</p>`;
    const gallery = shots.map((s,i) => `<a referrerpolicy="no-referrer" data-screenshot-locale="${screenshotLocale(app,lang)}" class="screen-link${s.width>s.height?' is-landscape':''}" href="${asset(s.src)}" data-store-url="${escape(s.platform==='App Store'?app.appStoreUrl:app.playUrl)}" data-shot="${i}" data-app="${app.slug}" aria-label="${name} · ${escape(t('gallery.open',lang))} ${i+1} · ${s.platform}"><img src="${asset(s.thumb)}" alt="${name} · ${escape(t('gallery.label',lang))} ${i+1} (${s.platform} · ${screenshotLocale(app,lang).toUpperCase()})" referrerpolicy="no-referrer" width="${s.width}" height="${s.height}" loading="lazy" decoding="async"><span class="screen-zoom" aria-hidden="true">↗</span>${s.platform==='App Store'?'<span class="screen-platform">iPhone</span>':''}</a>`).join('');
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
      <div class="app-downloads"><p class="download-hint">${escape(t('store.hint',lang))}</p>${app.storeNotice?`<p class="store-notice">${escape(local(app.storeNotice,lang))}</p>`:''}<div class="store-options">${app.androidOnly?storeOption(app,'play',lang):app.appStoreUrl?storeOption(app,'appstore',lang)+storeOption(app,'play',lang):storeOption(app,'play',lang)+storeOption(app,'appstore',lang)}</div></div></div></article>`;
  }
  function filters(lang, selected='all') {
    return groups.map(g=>[g,g==='all'?data.apps.length:data.apps.filter(app=>app.group===g).length]).filter(([,count])=>count>0).map(([g,count])=>`<button class="filter-chip${g===selected?' active':''}" type="button" data-filter="${g}" aria-pressed="${g===selected}">${escape(t('filter.'+g,lang))}<span>${count}</span></button>`).join('');
  }
  function latestRelease(app){return (app.updates||[]).filter(x=>x.kind==='release').map(x=>x.date).sort().at(-1)||'';}
  function discoverApps(apps,lang,{query='',group='all',platform='all',order='featured',onlySaved=false,isSaved=()=>false}={}){
    const words=query.normalize('NFKC').trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
    const searchable=app=>[local(app.name,lang),app.name?.en,app.name?.ko,app.slug,local(app.category,lang),local(app.desc,lang),...(local(app.tags,lang)||[])].join(' ').normalize('NFKC').toLocaleLowerCase();
    const result=apps.filter(app=>(group==='all'||app.group===group)&&(platform!=='appstore'||app.appStoreUrl)&&(platform!=='play'||app.playUrl)&&(!onlySaved||isSaved(app.slug))&&words.every(word=>searchable(app).includes(word)));
    if(order==='recent')result.sort((a,b)=>(b.updates?.[0]?.date||'').localeCompare(a.updates?.[0]?.date||''));
    if(order==='release')result.sort((a,b)=>latestRelease(b).localeCompare(latestRelease(a)));
    if(order==='name')result.sort((a,b)=>String(local(a.name,lang)).localeCompare(String(local(b.name,lang)),lang));
    return result;
  }
  if (typeof module !== 'undefined' && module.exports) { module.exports={discoverApps,card,filters,escape,heroEntries,heroSlides,homePath,appPath,shotsFor,screenshotLocale,asset}; return; }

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
  const dialog=document.getElementById('screenshot-dialog');
  const viewerImage=document.getElementById('viewer-image');
  let currentApp=null, currentShot=0, lastTrigger=null;
  function renderApps() {
    const apps=discoverApps(data.apps,lang,{query:search.value,group:activeGroup,platform:platform.value,order:order?.value,onlySaved:followed?.checked,isSaved:slug=>window.kennethFollow?.has(slug)});
    grid.innerHTML=apps.map(app=>card(app,lang)).join('');
    document.getElementById('result-count').textContent=apps.length+' '+t('results',lang);
    document.getElementById('empty-state').hidden=apps.length!==0;
    window.dispatchEvent(new Event('kenneth:cards'));
  }
  function render() {
    document.querySelectorAll('[data-i18n]').forEach(el=>el.textContent=t(el.dataset.i18n,lang));
    document.querySelectorAll('[data-i18n-label]').forEach(el=>el.setAttribute('aria-label',t(el.dataset.i18nLabel,lang)));
    search.placeholder=t('search.label',lang);
    document.getElementById('app-filters').innerHTML=filters(lang,activeGroup);
    document.getElementById('lang-picker').value=lang;
    renderApps();
    renderHero();
  }
  function showShot() {
    const shots=shotsFor(currentApp,lang), shot=shots[currentShot];
    viewerImage.referrerPolicy='no-referrer';viewerImage.src=asset(shot.src);
    viewerImage.alt=local(currentApp.name,lang)+' · '+t('gallery.label',lang)+' '+(currentShot+1)+' ('+shot.platform+' · '+screenshotLocale(currentApp,lang).toUpperCase()+')';
    document.getElementById('viewer-title').textContent=local(currentApp.name,lang);
    document.getElementById('viewer-count').textContent=shot.platform+' · '+screenshotLocale(currentApp,lang).toUpperCase()+' · '+(currentShot+1)+' / '+shots.length;
    document.getElementById('viewer-source').href=shot.platform==='App Store'?currentApp.appStoreUrl:currentApp.playUrl;
  }
  function step(direction){const count=shotsFor(currentApp,lang).length;currentShot=(currentShot+direction+count)%count;showShot();}
  grid.addEventListener('click',event=>{
    const gallery=event.target.closest('[data-gallery]');
    if(gallery){const track=document.getElementById('gallery-'+gallery.dataset.gallery);track.scrollBy({left:track.clientWidth*.8*Number(gallery.dataset.direction),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});return;}
    const link=event.target.closest('[data-shot]');
    if(!link||typeof dialog.showModal!=='function')return;
    event.preventDefault();currentApp=data.apps.find(app=>app.slug===link.dataset.app);currentShot=Number(link.dataset.shot);lastTrigger=link;showShot();dialog.showModal();document.body.classList.add('viewer-open');syncHeroPlayback();
  });
  document.getElementById('viewer-prev').addEventListener('click',()=>step(-1));
  document.getElementById('viewer-next').addEventListener('click',()=>step(1));
  document.getElementById('viewer-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
  dialog.addEventListener('close',()=>{document.body.classList.remove('viewer-open');lastTrigger?.focus({preventScroll:true});});
  dialog.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'){event.preventDefault();step(-1);}if(event.key==='ArrowRight'){event.preventDefault();step(1);}});
  let touchX=null;
  viewerImage.addEventListener('touchstart',event=>{touchX=event.changedTouches[0].clientX;},{passive:true});
  viewerImage.addEventListener('touchend',event=>{const delta=event.changedTouches[0].clientX-touchX;if(touchX!==null&&Math.abs(delta)>60)step(delta<0?1:-1);touchX=null;},{passive:true});
  document.getElementById('app-filters').addEventListener('click',event=>{
    const button=event.target.closest('[data-filter]');if(!button)return;activeGroup=button.dataset.filter;
    document.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('active',b.dataset.filter===activeGroup);b.setAttribute('aria-pressed',b.dataset.filter===activeGroup);});renderApps();
  });
  let searchTimer; search.addEventListener('input',()=>{clearTimeout(searchTimer);searchTimer=setTimeout(renderApps,120)});
  order?.addEventListener('change',renderApps);
  followed?.addEventListener('change',renderApps);
  window.addEventListener('kenneth:follow',()=>{if(followed?.checked)renderApps()});
  platform.addEventListener('change',renderApps);
  document.getElementById('reset-filters').addEventListener('click',()=>{activeGroup='all';search.value='';platform.value='all';if(order)order.value='featured';if(followed)followed.checked=false;render();search.focus();});
  document.getElementById('lang-picker').addEventListener('change',event=>{
    window.kennethLanguage.navigate(event.target.value);
  });
  const showcase=document.getElementById('hero-showcase');
  const heroTrack=document.getElementById('hero-track');
  const heroToggle=document.getElementById('hero-toggle');
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let heroPaused=motion.matches, heroHovered=false, heroVisible=false, heroTimer=null, heroFrame=0;
  const heroPosition=document.getElementById('hero-position');
  const heroStatus=document.getElementById('hero-status');
  function updateHeroPosition() {
    const bounds=heroTrack.getBoundingClientRect();
    const visible=[...heroTrack.children].map((slide,index)=>({bounds:slide.getBoundingClientRect(),index})).filter(({bounds:r})=>Math.min(r.right,bounds.right)-Math.max(r.left,bounds.left)>r.width*.5);
    if(!visible.length)return;
    const first=visible[0].index+1, last=visible[visible.length-1].index+1;
    heroPosition.textContent=String(first).padStart(2,'0')+(first===last?'':'–'+String(last).padStart(2,'0'))+' / '+heroTrack.children.length;
    document.getElementById('hero-progress').style.setProperty('--progress',((heroTrack.scrollWidth-heroTrack.clientWidth<1?1:heroTrack.scrollLeft/(heroTrack.scrollWidth-heroTrack.clientWidth))*100)+'%');
  }
  function syncHeroPlayback() {
    clearTimeout(heroTimer);
    heroToggle.setAttribute('aria-label',t(heroPaused?'hero.play':'hero.pause',lang));
    heroToggle.title=t(heroPaused?'hero.play':'hero.pause',lang);
    heroToggle.dataset.paused=String(heroPaused);
    if(!heroPaused&&!heroHovered&&heroVisible&&!document.hidden&&!dialog.open)heroTimer=setTimeout(()=>{moveHero(1);syncHeroPlayback();},5000);
  }
  function pauseHero() {heroPaused=true;syncHeroPlayback();}
  function renderHero() {
    const left=heroTrack.scrollLeft;
    heroTrack.innerHTML=heroSlides(lang);
    heroTrack.scrollLeft=left;
    document.getElementById('hero-controls').hidden=false;
    syncHeroPlayback();
    requestAnimationFrame(updateHeroPosition);
  }
  function moveHero(direction,manual=false) {
    if(manual)pauseHero();
    const max=heroTrack.scrollWidth-heroTrack.clientWidth;
    if(max<=0)return;
    const padding=parseFloat(getComputedStyle(heroTrack).paddingLeft);
    const trackLeft=heroTrack.getBoundingClientRect().left;
    const offsets=[...heroTrack.children].map(slide=>slide.getBoundingClientRect().left-trackLeft+heroTrack.scrollLeft-padding);
    const current=heroTrack.scrollLeft;
    let target;
    if(direction>0)target=current>=max-2?0:Math.min(max,offsets.find(offset=>offset>current+3)??max);
    else target=current<=2?max:[...offsets].reverse().find(offset=>offset<current-3)??0;
    heroTrack.scrollTo({left:target,behavior:motion.matches?'instant':'smooth'});
  }
  document.getElementById('hero-prev').addEventListener('click',()=>moveHero(-1,true));
  document.getElementById('hero-next').addEventListener('click',()=>moveHero(1,true));
  heroToggle.addEventListener('click',()=>{heroPaused=!heroPaused;syncHeroPlayback();});
  heroTrack.addEventListener('scroll',()=>{cancelAnimationFrame(heroFrame);heroFrame=requestAnimationFrame(updateHeroPosition);},{passive:true});
  heroTrack.addEventListener('scrollend',()=>{if(heroPaused)heroStatus.textContent=t('hero.position',lang)+': '+heroPosition.textContent;});
  heroTrack.addEventListener('pointerdown',pauseHero,{passive:true});
  heroTrack.addEventListener('wheel',pauseHero,{passive:true});
  showcase.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse'){heroHovered=true;syncHeroPlayback();}});
  showcase.addEventListener('pointerleave',()=>{heroHovered=false;syncHeroPlayback();});
  showcase.addEventListener('focusin',event=>{if(event.target!==heroToggle)pauseHero();});
  heroTrack.addEventListener('keydown',event=>{
    if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();moveHero(event.key==='ArrowLeft'?-1:1,true);}
  });
  document.addEventListener('visibilitychange',syncHeroPlayback);
  dialog.addEventListener('close',syncHeroPlayback);
  motion.addEventListener('change',()=>{if(motion.matches)heroPaused=true;syncHeroPlayback();});
  new IntersectionObserver(entries=>{heroVisible=entries[0].isIntersecting;syncHeroPlayback();},{threshold:.15}).observe(showcase);
  new ResizeObserver(updateHeroPosition).observe(heroTrack);
  // Hero links still reach an app when a previous search has hidden its card.
  document.addEventListener('click',event=>{
    const link=event.target.closest('a[href^="#app-"]');
    if(link&&!document.getElementById(link.hash.slice(1))){activeGroup='all';search.value='';platform.value='all';if(order)order.value='featured';if(followed)followed.checked=false;document.getElementById('app-filters').innerHTML=filters(lang);renderApps();}
  });
  render();
  window.addEventListener('kenneth:data',()=>{document.getElementById('app-filters').innerHTML=filters(lang,activeGroup);renderApps();renderHero()});
  // Public upcoming catalog: no notification or subscription calls.
  const upcomingLabels={ko:'출시 예정 앱',en:'Upcoming apps',ja:'近日公開アプリ',zh:'即将推出的应用',ru:'Скоро в продаже',fil:'Mga paparating na app',hi:'आगामी ऐप्स',es:'Próximas aplicaciones',pt:'Aplicativos em breve',fr:'Applications à venir',de:'Kommende Apps',id:'Aplikasi mendatang'};
  const upcomingHref='/upcoming/?lang='+encodeURIComponent(lang);
  for(const [selector,css] of [['.nav-links',''],['.hero-actions','text-link']]){
    const host=document.querySelector(selector);if(!host)continue;
    const a=document.createElement('a');a.href=upcomingHref;a.textContent=upcomingLabels[lang]||upcomingLabels.en;if(css)a.className=css;host.append(a);
  }
})();
/* Persistent homepage assistant; guarded to keep Node build renderer unchanged. */
if(typeof window!=='undefined' && document.querySelector('#app-grid')) import('/assets/home-season.mjs?v=ui-20261228-production-copy-20261230-verified').then(m=>m.start()).catch(console.warn);
