// This function is also inlined during the build so the first request is for the correct artwork.
function renderLandscape(root,now,season,manual,lang){
 const name=['spring','summer','autumn','winter'][season];
 root.className=name;
 const date=(now.getMonth()+1)*100+now.getDate();
 const event=manual?-1:[101,214,1031,1225].indexOf(date);
 const slot=Math.floor(now.getHours()/3);
 // Seeded shuffles keep all tabs and translations in the same local time slot.
 function schedule(seed,count){
  const result=[];
  while(result.length<8){
   const pool=Array.from({length:count},(_,i)=>i),order=[];
   while(pool.length){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    order.push(pool.splice(Math.floor(seed/4294967296*pool.length),1)[0]);
   }
   if(result[result.length-1]===order[0])[order[0],order[1]]=[order[1],order[0]];
   result.push(...order);
  }
  return result;
 }
 const image=root.querySelector('.land');
 const setImage=path=>{if(image.getAttribute('src')!==path)image.src=path};
 // The edge only sends this visitor's country entries. The browser decides the local day.
 if(!manual&&root.dataset.regional){
  let list=[];
  try{list=JSON.parse(root.dataset.regional)}catch{}
  const day=now.getFullYear()*10000+date;
  let winner=null,span=Infinity;
  if(Array.isArray(list))for(const item of list){
   if(!/^[a-z]{2}-[a-z0-9-]+$/.test(item?.id||'')||!Array.isArray(item.windows)||!Array.isArray(item.layout))continue;
   for(const period of item.windows){
    if(!Array.isArray(period))continue;
    const [first,last]=period;
    if(first<=day&&day<=last&&last-first<span){
     winner=item;span=last-first;
    }
   }
  }
  if(winner){
   const {id,labels,choice,layout}=winner;
   const art=Number.isInteger(choice)&&choice>=1&&choice<=4?choice-1:schedule(day,4)[slot];
   const [start,height]=Array.isArray(layout[art+1])?layout[art+1]:[];
   const label=labels?.[lang]||labels?.en||labels?.ko;
   if(typeof label==='string'&&label&&[layout[0],start,height].every(Number.isFinite)&&start>=0&&height>0&&start+height<=layout[0]){
    root.dataset.template='1';root.dataset.holiday=id;root.dataset.art=String(art);
    root.dataset.localArt=String(art);
    image.style.setProperty('--crop-top',(-start/height*100)+'%');
    image.style.setProperty('--crop-height',(layout[0]/height*100)+'%');
    setImage('/images/festivals/'+id+'.webp');
    return label;
   }
  }
 }
 if(root.dataset.localArt!==undefined){
  delete root.dataset.localArt;
  image.style.removeProperty('--crop-top');
  image.style.removeProperty('--crop-height');
 }
 if(event<0){
  delete root.dataset.holiday;
  delete root.dataset.art;
  let template=root.dataset.themes?.[season]||'1';
  if(root.dataset.rotation?.[season]!=='0'){
   // Use the civil date as an ordinal. A DST change must not shift the next slot.
   const day=Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/86400000;
   const order=d=>schedule(Math.imul(d,0x9e3779b1)+Math.imul(season,0x85ebca6b),3);
   const today=order(day);
   // The last slot never depends on this swap, so no stored state is needed.
   if(today[0]===order(day-1)[7])[today[0],today[1]]=[today[1],today[0]];
   template=String(today[slot]+1);
  }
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
 const key=['newyear','valentine','halloween','christmas'][event];
 root.dataset.template='1';
 root.dataset.holiday=key;
 const fixed=root.dataset.holidays?.[event];
 root.dataset.art=String(/^[1-4]$/.test(fixed)?Number(fixed)-1:schedule(now.getFullYear()*10000+date,4)[slot]);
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
