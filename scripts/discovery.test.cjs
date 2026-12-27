const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const {discoverApps}=require('../assets/home.js');
const apps=require('../data/apps.json');
const langs=require('../data/languages.json').map(x=>x.code);
require('./apply-store.cjs')(apps);
test('all 12 locales search brand aliases, category/store and local interest',()=>{
 for(const lang of langs){
 assert.equal(discoverApps(apps,lang,{query:'Bdayori'})[0].slug,'bdayori');
 assert(discoverApps(apps,lang,{query:'Ｂｄａｙｏｒｉ'}).some(x=>x.slug==='bdayori'));
 assert(discoverApps(apps,lang,{group:'life'}).every(x=>x.group==='life'));
 assert(discoverApps(apps,lang,{platform:'appstore'}).every(x=>x.appStoreUrl));
 assert.deepEqual(discoverApps(apps,lang,{onlySaved:true,isSaved:s=>s==='bdayori'}).map(x=>x.slug),['bdayori']);
 assert.equal(discoverApps(apps,lang,{order:'name'}).length,apps.length);
 }
});
test('release and update ranking uses dates, not fabricated popularity',()=>{
 for(const field of ['release','recent']){
 const result=discoverApps(apps,'ko',{order:field});
 const date=a=>field==='recent'?(a.updates?.[0]?.date||''):(a.updates||[]).filter(e=>e.kind==='release').map(e=>e.date).sort().at(-1)||'';
 assert.deepEqual(result.map(date),result.map(date).sort().reverse());
 }
});
test('local bookmark persists, no network or notifications',()=>{
 let saved='[]',click,pressed,events=[];
 const btn={dataset:{kaFollow:'bdayori'},setAttribute:(k,v)=>{pressed=v},hidden:true};
 const window={addEventListener(){},dispatchEvent(e){events.push(e.type)}};
 const context={window,document:{documentElement:{dataset:{locale:'ko'}},querySelectorAll:()=>[btn],addEventListener:(k,fn)=>{if(k==='click')click=fn}},localStorage:{getItem:()=>saved,setItem:(k,v)=>{saved=v}},Event:class{constructor(type){this.type=type}}};
 vm.runInNewContext(fs.readFileSync('assets/follow.js','utf8'),context);
 assert.equal(btn.hidden,false); assert.equal(pressed,'false');
 click({target:{closest:()=>btn}}); assert.equal(saved,'["bdayori"]');assert.equal(pressed,'true');assert(window.kennethFollow.has('bdayori'));
 click({target:{closest:()=>btn}});assert.equal(saved,'[]');assert.equal(pressed,'false');assert(events.includes('kenneth:follow'));
});
test('localized feed has real items and detail FAQ in all languages',()=>{
 for(const lang of langs){
 const path=lang==='ko'?'':lang+'/';
 const h=fs.readFileSync(path+'apps/bdayori/index.html','utf8');
 assert(h.includes('id="faq-title"'));assert(h.includes('/feeds/'+lang+'.xml'));assert(h.includes('data-ka-follow="bdayori"'));
 const xml=fs.readFileSync('feeds/'+lang+'.xml','utf8');assert(xml.includes('<item>'));assert(xml.includes('kenneth-release:'));assert(!xml.includes('undefined'));
 }
});
