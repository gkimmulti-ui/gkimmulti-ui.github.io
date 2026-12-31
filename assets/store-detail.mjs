import {load,validate,events,imageURL,storeName,releaseNote,localMidnight,publishedDescription} from './store-feed.mjs?v=news-20261228-production-copy-maeum';
async function refresh(){
 const lang=document.documentElement.dataset.locale||'ko',slug=document.body.dataset.app;
 const [feed,p,i]=await Promise.all([load('store-history').then(validate),load('store-media/'+lang),load('store-media/ios')]);
 const items=feed.listings.filter(o=>o.slug===slug).sort((a,b)=>b.store.localeCompare(a.store));
 const grid=document.querySelector('.app-card .screenshot-track'),log=document.querySelector('.app-card .updates');
 const template=grid?.querySelector('[data-shot]');if(!template||!log||!items.length)return;
 const photos=[],rows=[];
 for(const o of items){
  const apple=o.store==='ios',m=(apple?i:p)[o.id];
  if(!m?.shots?.length||!m.shots.every(s=>imageURL(s.sourceUrl)))return;
  const source=storeName(o);
  let desc=[...document.querySelectorAll('.app-card .store-description')].find(el=>el.querySelector('summary')?.textContent.includes(source));
  if(!desc){
   desc=document.createElement('details');desc.className='app-note store-description';
   const label=document.createElement('summary');label.textContent=source;
   desc.append(label,document.createElement('p'));log.before(desc);
  }
  desc.querySelector('p').textContent=apple?m.description:publishedDescription(slug,lang,m.description);
  if(!document.querySelector('.store-options a[href*="'+(apple?'apps.apple.com':'play.google.com')+'"]')){
   const link=document.createElement('a');link.href=o.url;link.className='app-detail-link';link.textContent=source+' ↗';
   document.querySelector('.app-downloads').prepend(link);
  }
  const originals=[...grid.querySelectorAll('a[data-shot]')];
  const main=originals.find(a=>a.dataset.main==='true')?.href;
  for(const shot of [...m.shots].sort((a,b)=>Number(b.sourceUrl===main)-Number(a.sourceUrl===main))){
   const a=template.cloneNode(true),img=a.querySelector('img');
   a.href=shot.sourceUrl;a.dataset.shot=photos.length;a.dataset.storeUrl=o.url;
   a.classList.toggle('is-landscape',shot.width>shot.height);
   img.src=shot.sourceUrl.replace(/=w1000$/,'=w400');img.width=shot.width;img.height=shot.height;
   const original=originals.find(a=>a.href===shot.sourceUrl);a.dataset.main=String(shot.sourceUrl===main);
   img.alt=original?.querySelector('img')?.alt||source+' · '+document.getElementById('detail-title').textContent+' '+(photos.length+1);
   a.setAttribute('aria-label',img.alt);a.querySelector('.screen-platform')?.remove();
   if(apple){const tag=document.createElement('span');tag.className='screen-platform';tag.textContent='iPhone';a.append(tag)}
   photos.push(a)
  }
 }
 const history=events({listings:items}),summary=log.querySelector('summary');
 summary.textContent=summary.textContent.replace(/\(\d+\)/,'('+history.length+')');
 for(const e of history){
  const row=document.createElement('p'),version=document.createElement('strong');
  version.textContent=e.date+' · '+storeName(e.listing)+' '+e.version;
  row.append(version,document.createElement('br'),releaseNote(e,lang));rows.push(row)
 }
 const before=[...log.querySelectorAll('p strong')].map(x=>x.textContent.trim());
 const after=new Set(rows.map(x=>x.querySelector('strong').textContent.trim()));
 if(before.every(x=>after.has(x)))log.replaceChildren(summary,...rows);else summary.textContent=summary.textContent.replace(/\(\d+\)/,'('+before.length+')');
 const dialog=document.getElementById('screenshot-dialog');
 const swap=()=>{grid.replaceChildren(...photos);window.dispatchEvent(new Event('kenneth:photos'))};
 if(dialog.open)dialog.addEventListener('close',swap,{once:true});else swap();
}
refresh().catch(()=>{});
localMidnight(()=>refresh().catch(()=>{}));
