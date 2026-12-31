import {copy} from './season-copy.mjs';
const region=document.body.dataset.kaPage;
if(region==='upcoming'||region==='support'){
 document.body.classList.add('ka-ui-page');
 const seasons=['spring','summer','autumn','winter'];
 function applySeason(){let pref='auto';try{pref=sessionStorage.getItem('kenneth:ui-season')||'auto'}catch{};const n=/^[0-3]$/.test(pref)?Number(pref):Math.floor(new Date().getMonth()/3);document.documentElement.dataset.kaSeason=seasons[n];}
 applySeason();window.addEventListener('pageshow',applySeason);
 const css=document.createElement('link');css.rel='stylesheet';css.href='/assets/seasonal.css?v=nav-chat-20261225';document.head.append(css);
 const names={ko:['공지사항','1:1 문의'],en:['Notices','1:1 support'],ja:['お知らせ','個別お問い合わせ'],zh:['公告','一对一咨询'],ru:['Объявления','Поддержка'],fil:['Mga abiso','Suporta'],hi:['सूचनाएँ','सहायता'],es:['Avisos','Soporte'],pt:['Avisos','Suporte'],fr:['Annonces','Assistance'],de:['Hinweise','Support'],id:['Pengumuman','Bantuan']};
 const host=document.querySelector('body>header>div');
 if(host){
  const nav=document.createElement('nav'),toggle=document.createElement('button');nav.className='ka-primary-nav';nav.id='ka-primary-nav';nav.setAttribute('aria-label','Kenneth App');toggle.className='ka-primary-toggle';toggle.type='button';toggle.textContent='☰';toggle.setAttribute('aria-label','Menu');toggle.setAttribute('aria-controls',nav.id);
  host.querySelector('.coming-back')?.classList.add('ka-home-back');
  const mobile=matchMedia('(max-width:1200px)');
  const fold=()=>{nav.hidden=mobile.matches;toggle.setAttribute('aria-expanded',String(!nav.hidden));};
  function links(){const raw=(document.documentElement.dataset.locale||document.documentElement.lang||'en').split('-')[0],lang=raw==='tl'?'fil':raw,l=copy[lang]?lang:'en',t=copy[l].split('|'),home=l==='ko'?'/':'/'+l+'/',support='/support/?lang='+l;const tab=new URLSearchParams(location.search).get('tab')==='inquiry'?'inquiry':'notice';const items=[[t[0],home],[t[1],home+'#apps'],[t[2],home+'#news'],[t[3],'/upcoming/?lang='+l,'upcoming'],[names[l][0],support+'&tab=notice','notice'],[names[l][1],support+'&tab=inquiry','inquiry']];nav.replaceChildren(...items.map(([label,href,id])=>{const a=document.createElement('a');a.textContent=label;a.href=href;if(id===(region==='upcoming'?'upcoming':tab))a.setAttribute('aria-current','page');return a;}));}
  host.append(toggle,nav);links();fold();mobile.addEventListener('change',fold);
  toggle.addEventListener('click',()=>{nav.hidden=!nav.hidden;toggle.setAttribute('aria-expanded',String(!nav.hidden))});
  host.addEventListener('keydown',e=>{if(e.key==='Escape'&&mobile.matches&&!nav.hidden){fold();toggle.focus();}});
  const langPicker=document.querySelector('#language');langPicker?.addEventListener('change',()=>queueMicrotask(links));
 }
 if(!document.getElementById('ka')){const dock=document.createElement('div');dock.id='ka';dock.className='ka-secondary-dock '+document.documentElement.dataset.kaSeason;const chat=document.createElement('div');chat.id='chat-host';dock.append(chat);document.body.append(dock);import('/assets/kenneth-chat.mjs?v=12h-notice-short-20261231').catch(()=>{});}
}
