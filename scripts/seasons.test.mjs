import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import fs from 'node:fs';
import {renderLandscape,watchClock} from '../assets/hero-calendar.mjs';
import {releaseNote,dayAt,merge,events} from '../assets/store-feed.mjs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('visitor midnight refreshes once across tabs resuming and a quarter boundary',()=>{
 const handlers={},listeners={addEventListener:(type,fn)=>{handlers[type]=fn}};
 let now=new Date(2027,2,31,23,59,59).getTime(),next,count=0;
 class LocalClock extends Date{constructor(...args){super(...(args.length?args:[now]))}}
 const context={Date:LocalClock,window:listeners,document:listeners,clearTimeout(){},setTimeout(fn,ms){next={fn,ms}}};
 vm.runInNewContext(read('assets/store-feed.mjs').replace(/^import .*$/gm,'').replace(/^export \{.*\};$/gm,'').replace(/^export /gm,''),context);
 context.localMidnight(()=>count++);
 assert(next.ms>=1000&&next.ms<1500);
 now+=next.ms;next.fn();handlers.visibilitychange();handlers.pageshow();
 assert.equal(count,1);
 now=new Date(2027,3,3,10).getTime();handlers.pageshow();next.fn();
 assert.equal(count,2);
});
test('first paint follows local quarters for all twelve choices',()=>{
 for(let m=0;m<12;m++)for(const template of [1,2,3]){
  const ctrl={classList:{add(){}},addEventListener(){},getAttribute(){return null}};
  const root={dataset:{themes:String(template).repeat(4),rotation:'0000'},querySelector:()=>ctrl,querySelectorAll:()=>Array(4).fill(ctrl)};
  class Clock extends Date{constructor(){super(2027,m,2,0,0)}}
  vm.runInNewContext(read('assets/season-boot.js').replace('/* renderLandscape */','renderLandscape'),{renderLandscape,Date:Clock,innerWidth:1280,document:{documentElement:{dataset:{locale:'ko'}},getElementById:()=>root,body:ctrl},setTimeout(){}});
  const s=['spring','summer','autumn','winter'][Math.floor(m/3)];
  assert.equal(root.className,s);assert.equal(ctrl.src,'/images/'+['season','mini','night'][template-1]+'-'+s+'.webp');
  assert.ok(read('images/preview-'+s+'-'+template+'.webp').length>600);
 }
 assert.notEqual(dayAt(new Date(2026,11,31,23,59)),dayAt(new Date(2027,0,1,0,0)));
});
test('update text falls back to English without leaking a Korean default',()=>{
 const feed=JSON.parse(read('data/store-history.json'));
 for(const e of events(feed))for(const lang of ['ja','zh','en','id','fr','fil','ru','es','de','hi','pt']){
  const text=releaseNote(e,lang);
  assert(!/[가-힣]/.test(text));
  if(e.translations?.[lang])assert.equal(text,e.translations[lang]);
  else if(e.translations?.en)assert.equal(text,e.translations.en);
 }
});
test('replacing screenshots without a release still refreshes the gallery',()=>{
 const apps=JSON.parse(read('data/apps.json')),feed=JSON.parse(read('data/store-history.json'));
 for(const o of feed.listings){const a=apps.find(a=>a.slug===o.slug);if(!a)continue;
 const mock={[o.id]:{description:'Updated',shots:[{sourceUrl:'https://play-lh.googleusercontent.com/current=w1000',width:540,height:960}]}};
 merge(apps,{listings:[o]},'en',mock,mock);
 assert.equal((o.store==='ios'?a.iosShots:a.localizedScreenshots.en)[0].sourceUrl,mock[o.id].shots[0].sourceUrl)}
});

const occasions=[[1,1,'newyear','새해'],[2,14,'valentine','발렌타인데이'],[10,31,'halloween','할로윈'],[12,25,'christmas','크리스마스']];
function hero(){
 const image={getAttribute(){return this.src}};
 return {dataset:{themes:'2323',rotation:'0000'},querySelector:()=>image,image};
}
test('each holiday follows the local clock, with four views twice per day, stable on reload, reverting to configured quarters',()=>{
 for(const [month,day,key,label] of occasions){
  assert.ok(fs.statSync(new URL('../images/holiday-'+key+'.webp',import.meta.url)).size>30000);
  const root=hero(),s=Math.floor((month-1)/3),annual=new Set();
  for(let year=2026;year<2038;year++){
   const list=[];
   for(let h=0;h<24;h++){
    const date=new Date(year,month-1,day,h,0,0);
    assert.equal(renderLandscape(root,date,s,false,'ko'),label);
    assert.equal(root.dataset.holiday,key);
    assert.equal(root.dataset.template,'1');
    assert.equal(root.image.src,'/images/holiday-'+key+'.webp');
    const reload=hero();
    renderLandscape(reload,new Date(year,month-1,day,h,59,59),s,false,'ja');
    assert.equal(root.dataset.art,reload.dataset.art);
    if(h%3===0){
     assert.notEqual(list.at(-1),root.dataset.art);
     list.push(root.dataset.art);
    }else assert.equal(root.dataset.art,list.at(-1));
   }
   annual.add(list.join(''));
   assert.equal(list.slice(0,4).sort().join(''),'0123');
   assert.equal(list.slice(4).sort().join(''),'0123');
   for(const d of [new Date(year,month-1,day-1,23,59,59),new Date(year,month-1,day+1)]){
    const q=Math.floor(d.getMonth()/3);
    assert.equal(renderLandscape(root,d,q,false,'ko'),'');
    assert.equal(root.dataset.template,'2323'[q]);
    assert.equal(root.dataset.holiday,undefined);
    assert.equal(root.dataset.art,undefined);
   }
  }
  assert.ok(annual.size>1);
  assert.equal(renderLandscape(root,new Date(2027,month-1,day),1,true,'ko'),'');
  assert.equal(root.image.src,'/images/night-summer.webp');
 }
});
test('the first visible holiday banner matches the running module in every localization',()=>{
 for(const lang of ['ko','en','ja','zh','es','fr','de','pt','ru','id','fil','hi']){
  const html=read((lang==='ko'?'':lang+'/')+'index.html');
  const script=html.match(/<script>(\(function\(renderLandscape\)[\s\S]*?)<\/script>/)[1];
  for(const [m,d] of occasions){
   const root=hero(),pill={},ctrl={classList:{add(){}},addEventListener(){}};
   root.querySelector=s=>s==='.land'?root.image:s==='.pill'?pill:ctrl;
   root.querySelectorAll=()=>[ctrl,ctrl,ctrl,ctrl];
   class Clock extends Date{constructor(){super(2027,m-1,d,13,0)}}
   vm.runInNewContext(script,{Date:Clock,innerWidth:380,document:{documentElement:{dataset:{locale:lang}},getElementById:()=>root,body:ctrl},setTimeout(){}});
   const live=hero(),label=renderLandscape(live,new Clock(),Math.floor((m-1)/3),false,lang);
   assert.ok(pill.textContent.startsWith(label+' · '));
   assert.equal(live.image.src,root.image.src);
   assert.equal(live.dataset.art,root.dataset.art);
  }
 }
});
test('an open tab updates on a three-hour boundary, resume and local midnight',()=>{
 const handlers={},listener={addEventListener(type,fn){handlers[type]=fn}};
 let now=new Date(2026,11,25,2,59,59).getTime(),timer;
 class Clock extends Date{constructor(...args){super(...(args.length?args:[now]))}}
 const root=hero();
 const context={Date:Clock,document:listener,window:listener,clearTimeout(){},setTimeout(fn,ms){timer={fn,ms}},render:d=>renderLandscape(root,d,3,false,'ko')};
 vm.runInNewContext('('+watchClock.toString()+')(render)',context);
 assert.ok(timer.ms>=1000&&timer.ms<1100);
 const first=root.dataset.art;
 now+=timer.ms;timer.fn();
 assert.notEqual(root.dataset.art,first);
 now=new Date(2026,11,25,10,35).getTime();handlers.visibilitychange();
 assert.notEqual(root.dataset.art,first);
 now=new Date(2026,11,26,0,0).getTime();handlers.pageshow();
 assert.equal(root.image.src,'/images/night-winter.webp');
});

test('three-hour season rotation covers all three styles and never repeats across midnight or locale reloads',()=>{
 const root=hero();
 root.dataset.rotation='1111';
 for(let s=0;s<4;s++){
  const patterns=new Set(),name=['spring','summer','autumn','winter'][s];
  let last='';
  for(let day=1;day<=92;day++){
   const order=[];
   for(let h=0;h<24;h+=3){
    const first=new Date(2028,s*3,day,h,0);
    renderLandscape(root,first,s,true,'ko');
    assert.notEqual(root.dataset.template,last);
    last=root.dataset.template;
    order.push(last);
    assert.equal(root.image.src,'/images/'+['season','mini','night'][+last-1]+'-'+name+'.webp');
    const copy=hero();delete copy.dataset.rotation;
    // The local 02:59 may not exist on a spring-forward day.
    const end=new Date(new Date(2028,s*3,day,h+3).getTime()-1);
    assert.equal(Math.floor(end.getHours()/3),Math.floor(first.getHours()/3));
    renderLandscape(copy,end,s,true,'en');
    assert.equal(copy.image.src,root.image.src);
   }
   assert.deepEqual(['1','2','3'].map(t=>order.filter(v=>v===t).length).sort(),[2,3,3]);
   patterns.add(order.join(''));
  }
  assert.ok(patterns.size>10);
 }
});
test('local midnight, quarter boundaries, holiday overrides, and fixed choices remain independent',()=>{
 const root=hero();root.dataset.rotation='1010';
 for(let h=0;h<24;h+=3){
  const before=new Date(2027,2,31,h);
  renderLandscape(root,before,0,false,'ko');
  assert.match(root.image.src,/-spring\.webp$/);
  renderLandscape(root,new Date(2027,3,1,h),1,false,'ko');
  assert.equal(root.image.src,'/images/night-summer.webp');
  for(const [m,d,k] of occasions){
   const s=Math.floor((m-1)/3);
   renderLandscape(root,new Date(2027,m-1,d,h),s,false,'en');
   assert.equal(root.image.src,'/images/holiday-'+k+'.webp');
   renderLandscape(root,new Date(2027,m-1,d+1,h),s,false,'en');
   assert.equal(root.dataset.holiday,undefined);
   assert.equal(root.dataset.art,undefined);
   if(s===3)assert.equal(root.image.src,'/images/night-winter.webp');
  }
 }
});
test('all twelve homepages use the rotating template on first paint and agree with automatic updates',()=>{
 for(const lang of ['ko','en','ja','zh','es','fr','de','pt','ru','id','fil','hi']){
  const html=read((lang==='ko'?'':lang+'/')+'index.html');
  assert.match(html,/data-themes="1111" data-rotation="1111"/);
  const script=html.match(/<script>(\(function\(renderLandscape\)[\s\S]*?)<\/script>/)[1];
  for(let s=0;s<4;s++)for(let h=0;h<24;h+=3){
   const root=hero(),ctrl={classList:{add(){}},addEventListener(){}};
   root.dataset.rotation='1111';
   root.querySelector=s=>s==='.land'?root.image:ctrl;
   root.querySelectorAll=()=>[ctrl,ctrl,ctrl,ctrl];
   class Clock extends Date{constructor(){super(2027,s*3,3,h,0)}}
   vm.runInNewContext(script,{Date:Clock,innerWidth:370,document:{documentElement:{dataset:{locale:lang}},getElementById:()=>root,body:ctrl},setTimeout(){}});
   const live=hero();live.dataset.rotation='1111';
   renderLandscape(live,new Clock(),s,false,lang);
   assert.equal(live.image.src,root.image.src);
   assert.equal(live.dataset.template,root.dataset.template);
  }
 }
});

test('each holiday can pin any design all day, independently of the other holidays and quarters',()=>{
 for(const [i,[m,d,key]] of occasions.entries()){
  for(let fixed=1;fixed<=4;fixed++){
   const root=hero();
   root.dataset.holidays='0000'.split('').map((_,idx)=>idx===i?fixed:0).join('');
   const other=occasions[(i+1)%4],surprise=new Set();
   for(let h=0;h<24;h++){
    renderLandscape(root,new Date(2028,m-1,d,h,59,59),Math.floor((m-1)/3),false,'ko');
    assert.equal(root.dataset.art,String(fixed-1));
    assert.equal(root.dataset.holiday,key);
    const season=Math.floor((other[0]-1)/3);
    renderLandscape(root,new Date(2028,other[0]-1,other[1],h),season,false,'ja');
    surprise.add(root.dataset.art);
   }
   assert.equal(surprise.size,4);
   renderLandscape(root,new Date(2028,m-1,d+1,0),Math.floor((m-1)/3),false,'en');
   assert.equal(root.dataset.art,undefined);
   assert.equal(root.dataset.holiday,undefined);
  }
 }
});
test('the prerendered homepage respects pinned designs before modules load',()=>{
 for(const lang of ['ko','en','ja','zh','es','fr','de','pt','ru','id','fil','hi']){
  const html=read((lang==='ko'?'':lang+'/')+'index.html');
  assert.match(html,/data-holidays="0000"/);
  const script=html.match(/<script>(\(function\(renderLandscape\)[\s\S]*?)<\/script>/)[1];
  for(const [i,[m,d]] of occasions.entries()){
   const root=hero(),ctrl={classList:{add(){}},addEventListener(){}};
   root.dataset.holidays='4321';
   root.querySelector=s=>s==='.land'?root.image:ctrl;
   root.querySelectorAll=()=>[ctrl,ctrl,ctrl,ctrl];
   class Clock extends Date{constructor(){super(2027,m-1,d,18)}}
   vm.runInNewContext(script,{Date:Clock,innerWidth:380,document:{documentElement:{dataset:{locale:lang}},getElementById:()=>root,body:ctrl},setTimeout(){}});
   assert.equal(root.dataset.art,String(3-i));
  }
 }
});

test('regional artwork respects local dates, fixed choices, default shuffle and holiday fallback',()=>{
 const root=hero(),style={setProperty(k,v){this[k]=v},removeProperty(k){delete this[k]}};
 root.image.style=style;
 const entry={id:'xx-local',labels:{en:'Local day',ko:'지역 기념일'},layout:[1600,[6,390],[406,390],[806,390],[1206,390]],windows:[[20271225,20271225]],choice:0};
 const show=(hour,lang='en',manual=false)=>renderLandscape(root,new Date(2027,11,25,hour),3,manual,lang);
 assert.equal(show(0),'Christmas');
 root.dataset.regional=JSON.stringify([entry]);
 const sequence=[];
 for(let h=0;h<24;h+=3){
  assert.equal(show(h,'ko'),'지역 기념일');assert.equal(root.image.src,'/images/festivals/xx-local.webp');
  const art=root.dataset.art;
  assert.notEqual(sequence.at(-1),art);sequence.push(art);
  assert.equal(show(h+2,'de'),'Local day');assert.equal(root.dataset.art,art);
  assert.equal(style['--crop-top'],-entry.layout[+art+1][0]/390*100+'%');
 }
 assert.equal(new Set(sequence.slice(0,4)).size,4);
 assert.equal(new Set(sequence.slice(4)).size,4);
 for(let choice=1;choice<=4;choice++){
  root.dataset.regional=JSON.stringify([{...entry,choice}]);
  for(let hour=0;hour<24;hour++){show(hour);assert.equal(root.dataset.art,String(choice-1))}
 }
 show(0,'en',true);assert.equal(root.dataset.holiday,undefined);
 assert.equal(style['--crop-top'],undefined);
 for(const value of [undefined,'[]','invalid','[null]',JSON.stringify([{...entry,id:'../other'}])]){
  root.dataset.regional=value;
  assert.equal(show(1),'Christmas');
  assert.equal(root.image.src,'/images/holiday-christmas.webp');
  assert.equal(root.dataset.localArt,undefined);
 }
 root.dataset.regional=JSON.stringify([entry]);show(23);
 assert.equal(renderLandscape(root,new Date(2027,11,26),3,false,'en'),'');
 assert.equal(root.dataset.holiday,undefined);assert.equal(style['--crop-height'],undefined);
});


