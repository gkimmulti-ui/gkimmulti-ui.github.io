/* Detail content, metadata, store links and language links are already static HTML. */
(()=>{
 'use strict';
 const lang=document.documentElement.dataset.locale||'ko';
 const home=code=>code==='ko'?'/':'/'+code+'/';
 // Official app-scoped support links (only verified Android routes).
 const supportApps=new Set(['deepdig','lightled','littleheroes','lumascape','nightmarket','pocketdino','pocketjesus','pocketsanta','ttirang','holyground','chaengkim']);
 const supportLabels={
  ko:['공지사항','1:1 문의'],en:['Notices','1-to-1 support'],ja:['お知らせ','個別のお問い合わせ'],zh:['公告','一对一咨询'],ru:['Объявления','Индивидуальное обращение'],fil:['Mga anunsyo','Direktang suporta'],hi:['सूचनाएँ','व्यक्तिगत सहायता'],es:['Avisos','Atención individual'],pt:['Avisos','Atendimento individual'],fr:['Annonces','Assistance individuelle'],de:['Mitteilungen','Individuelle Anfrage'],id:['Pengumuman','Dukungan pribadi']
 };
 const legalLabels={
  ko:['개인정보처리방침','서비스 이용약관'],en:['Privacy policy','Terms of service'],ja:['プライバシーポリシー','利用規約'],zh:['隐私政策','服务条款'],ru:['Политика конфиденциальности','Условия использования'],fil:['Patakaran sa privacy','Mga tuntunin ng serbisyo'],hi:['गोपनीयता नीति','सेवा की शर्तें'],es:['Política de privacidad','Condiciones del servicio'],pt:['Política de privacidade','Termos de serviço'],fr:['Politique de confidentialité','Conditions d’utilisation'],de:['Datenschutzerklärung','Nutzungsbedingungen'],id:['Kebijakan privasi','Ketentuan layanan']
 };
 function appendOfficialLink(doc,footer,href,label){
  if([...footer.querySelectorAll('a[href]')].some(link=>{
   try{return new URL(link.getAttribute('href'),'https://kennethapps.com').href===href;}catch{return false;}
  }))return;
  const link=doc.createElement('a');
  link.href=href;link.textContent=label;
  if(footer.querySelectorAll('a[href]').length)footer.append(doc.createTextNode(' · '));
  footer.append(link);
 }
 function addExistingLegalLinks(doc,footer,slug,code){
  const base='https://kennethapps.com';
  const labels=legalLabels[code];
  if(slug==='holyground'){
   const suffix={ko:'-ko',en:'',ja:'-ja',zh:'-zh',ru:'-ru',fil:'-tl'};
   const native=Object.prototype.hasOwnProperty.call(suffix,code);
   const langSuffix=native?suffix[code]:'';
   ['privacy','terms'].forEach((name,i)=>appendOfficialLink(doc,footer,base+'/holy-ground/'+name+langSuffix+'.html',labels[i]+(native?'':' (English)')));
  }else if(slug==='chaengkim'){
   ['/memo/privacy-policy.html','/chaengkim-terms.html'].forEach((path,i)=>appendOfficialLink(doc,footer,base+path,labels[i]+(code==='ko'?'':' (한국어)')));
  }
  appendOfficialLink(doc,footer,'mailto:support@kennethapps.com','support@kennethapps.com');
 }
 function addAppSupportLinks(doc,locale){
  const slug=doc.body.dataset.app;
  if(!supportApps.has(slug))return;
  let footer=doc.querySelector('.app-legal-links');
  const needsLegal=slug==='holyground'||slug==='chaengkim';
  if(!footer&&needsLegal){
   const downloads=doc.querySelector('.app-downloads');
   if(!downloads)return;
   footer=doc.createElement('p');footer.className='store-notice app-legal-links';downloads.append(footer);
  }
  if(!footer)return;
  const code=Object.prototype.hasOwnProperty.call(supportLabels,locale)?locale:'en';
  if(needsLegal)addExistingLegalLinks(doc,footer,slug,code);
  const tabs=['notice','inquiry'];
  tabs.forEach((tab,i)=>{
   const url=new URL('https://kennethapps.com/support/'+slug+'/');
   url.searchParams.set('lang',code);
   url.searchParams.set('platform','android');
   url.searchParams.set('tab',tab);
   const exists=[...footer.querySelectorAll('a[href]')].some(link=>{
    try{const target=new URL(link.getAttribute('href'),'https://kennethapps.com');return target.origin===url.origin&&target.pathname===url.pathname&&target.searchParams.get('tab')===tab;}catch{return false;}
   });
   if(exists)return;
   const link=doc.createElement('a');
   link.href=url.href;
   link.textContent=supportLabels[code][i];
   footer.append(doc.createTextNode(' · '),link);
  });
 }
 addAppSupportLinks(document,lang);
 document.getElementById('lang-picker').addEventListener('change',event=>{
  const code=event.target.value;
  window.kennethLanguage.navigate(code);
 });
 const shots=[...document.querySelectorAll('[data-shot]')];
 window.addEventListener('kenneth:photos',()=>shots.splice(0,shots.length,...document.querySelectorAll('[data-shot]')));
 if(document.body.dataset.app)import('/assets/store-detail.mjs?v=news-20261228-production-copy-maeum').catch(()=>{});
 const dialog=document.getElementById('screenshot-dialog');
 const image=document.getElementById('viewer-image');
 let index=0,trigger=null;
 function show(){const shot=shots[index];image.referrerPolicy="no-referrer";image.src=shot.href;image.alt=shot.querySelector('img').alt;document.getElementById('viewer-title').textContent=document.getElementById('detail-title').textContent;document.getElementById('viewer-count').textContent=(index+1)+' / '+shots.length;document.getElementById('viewer-source').href=shot.dataset.storeUrl;}
 function step(n){index=(index+n+shots.length)%shots.length;show();}
 document.addEventListener('click',event=>{
  const control=event.target.closest('[data-gallery]');
  if(control){document.getElementById('gallery-'+control.dataset.gallery).scrollBy({left:Number(control.dataset.direction)*350,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});return;}
  const shot=event.target.closest('[data-shot]');
  if(!shot||typeof dialog.showModal!=='function')return;
  event.preventDefault();index=shots.indexOf(shot);trigger=shot;show();dialog.showModal();document.body.classList.add('viewer-open');
 });
 document.getElementById('viewer-prev').addEventListener('click',()=>step(-1));
 document.getElementById('viewer-next').addEventListener('click',()=>step(1));
 document.getElementById('viewer-close').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
 dialog.addEventListener('close',()=>{document.body.classList.remove('viewer-open');trigger?.focus({preventScroll:true});});
 dialog.addEventListener('keydown',event=>{if(['ArrowLeft','ArrowRight'].includes(event.key)){event.preventDefault();step(event.key==='ArrowLeft'?-1:1);}});
 let touchX=null;
 image.addEventListener('touchstart',event=>{touchX=event.changedTouches[0].clientX;},{passive:true});
 image.addEventListener('touchend',event=>{const delta=event.changedTouches[0].clientX-touchX;if(touchX!==null&&Math.abs(delta)>60)step(delta<0?1:-1);touchX=null;},{passive:true});
})();

