// This function is also inlined during the build so the first request is for the correct artwork.
function renderLandscape(root,now,season,manual,lang){
 const name=['spring','summer','autumn','winter'][season];
 root.className=name;
 const date=(now.getMonth()+1)*100+now.getDate();
 const event=manual?-1:[101,214,1031,1225].indexOf(date);
 const image=root.querySelector('.land');
 const setImage=path=>{if(image.getAttribute('src')!==path)image.src=path};
 if(event<0){
  delete root.dataset.holiday;
  delete root.dataset.art;
  const template=root.dataset.themes?.[season]||'1';
  root.dataset.template=template;
  setImage('/images/'+['season','mini','night'][Number(template)-1]+'-'+name+'.webp');
  return '';
 }
 const labels={
  ko:['새해','발렌타인데이','할로윈','크리스마스'],
  en:['New Year','Valentine’s Day','Halloween','Christmas'],
  ja:['お正月','バレンタインデー','ハロウィン','クリスマス'],
  zh:['元旦','情人节','万圣节','圣诞节'],
  es:['Año Nuevo','San Valentín','Halloween','Navidad'],
  fr:['Nouvel An','Saint-Valentin','Halloween','Noël'],
  de:['Neujahr','Valentinstag','Halloween','Weihnachten'],
  pt:['Ano Novo','Dia de São Valentim','Halloween','Natal'],
  ru:['Новый год','День влюблённых','Хэллоуин','Рождество'],
  id:['Tahun Baru','Hari Valentine','Halloween','Natal'],
  fil:['Bagong Taon','Araw ng mga Puso','Halloween','Pasko'],
  hi:['नव वर्ष','वैलेंटाइन डे','हैलोवीन','क्रिसमस']
 };
 // The local date seeds two shuffles, stable across refreshes, languages and tabs.
 let seed=now.getFullYear()*10000+date;
 const draw=n=>{
  seed=(Math.imul(seed,1664525)+1013904223)>>>0;
  return Math.floor(seed/4294967296*n);
 };
 const shuffle=()=>{
  const pool=[0,1,2,3],order=[];
  while(pool.length)order.push(pool.splice(draw(pool.length),1)[0]);
  return order;
 };
 const am=shuffle(),pm=shuffle();
 if(am[3]===pm[0])[pm[0],pm[1]]=[pm[1],pm[0]];
 const key=['newyear','valentine','halloween','christmas'][event];
 root.dataset.template='1';
 root.dataset.holiday=key;
 root.dataset.art=String([...am,...pm][Math.floor(now.getHours()/3)]);
 setImage('/images/holiday-'+key+'.webp');
 return (labels[lang]||labels.en)[event];
}
function watchClock(check){
 let timer;
 const sync=()=>{
  clearTimeout(timer);
  const now=new Date();
  check(now);
  // Keep wall-clock boundaries even after sleep, a clock adjustment or a DST change.
  const next=new Date(now);
  next.setHours(now.getHours()+1,0,0,0);
  timer=setTimeout(sync,Math.max(50,Math.min(60000,next-now+30)));
 };
 window.addEventListener('pageshow',sync);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()});
 sync();
}
export {renderLandscape,watchClock};
