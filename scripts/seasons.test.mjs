import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import fs from 'node:fs';
import {releaseNote,dayAt,merge,events} from '../assets/store-feed.mjs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('visitor midnight refreshes once across tabs resuming and a quarter boundary',()=>{
 const handlers={},listeners={addEventListener:(type,fn)=>{handlers[type]=fn}};
 let now=new Date(2027,2,31,23,59,59).getTime(),next,count=0;
 class LocalClock extends Date{constructor(...args){super(...(args.length?args:[now]))}}
 const context={Date:LocalClock,window:listeners,document:listeners,clearTimeout(){},setTimeout(fn,ms){next={fn,ms}}};
 vm.runInNewContext(read('assets/store-feed.mjs').replace(/^export /gm,''),context);
 context.localMidnight(()=>count++);
 assert(next.ms>=1000&&next.ms<1500);
 now+=next.ms;next.fn();handlers.visibilitychange();handlers.pageshow();
 assert.equal(count,1);
 now=new Date(2027,3,3,10).getTime();handlers.pageshow();next.fn();
 assert.equal(count,2);
});
test('first paint follows local quarters for all twelve choices',()=>{
 for(let m=0;m<12;m++)for(const template of [1,2,3]){
  const ctrl={classList:{add(){}},addEventListener(){}};
  const root={dataset:{themes:String(template).repeat(4)},querySelector:()=>ctrl,querySelectorAll:()=>Array(4).fill(ctrl)};
  class Clock extends Date{constructor(){super(2027,m,1,0,0)}}
  vm.runInNewContext(read('assets/season-boot.js'),{Date:Clock,innerWidth:1280,document:{getElementById:()=>root,body:ctrl},setTimeout(){}});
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
