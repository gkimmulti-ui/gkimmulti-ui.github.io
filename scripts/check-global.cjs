const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const crypto=require('node:crypto');
const root=path.resolve(__dirname,'..');
const read=p=>JSON.parse(fs.readFileSync(path.join(root,p),'utf8'));
const apps=read('data/apps.json'),langs=read('data/languages.json'),translations=read('data/translations.json');
assert.equal(apps.length,47);assert.equal(langs.length,12);
require('./apply-store.cjs')(apps);
for(const {code} of langs){
 for(const key of Object.keys(translations.en))assert.ok(translations[code][key],code+'/'+key);
 for(const app of apps)assert.ok(app.desc[code],app.slug+'/'+code);
 const html=fs.readFileSync(path.join(root,code==='ko'?'index.html':code+'/index.html'),'utf8');
 assert.ok(html.includes('id="translation-notice"'));
 const inline=JSON.parse(html.match(/<script id="catalog-data" type="application\/json">(.*?)<\/script>/s)[1]);
 assert.deepEqual(inline.apps.map(a=>a.slug),apps.map(a=>a.slug));
 assert.ok(!html.includes('src="/assets/catalog.js'));
 for(const a of inline.apps)assert.equal(a.name[code],apps.find(x=>x.slug===a.slug).name[code]);
 assert.ok(html.includes('value="translate:bn"'));
 assert.ok(html.includes('value="translate:ta"'));
 assert.ok(!html.includes('[object Object]'));
 assert.ok(!html.includes('101동 809호'));
 assert.ok(html.includes('href="mailto:support@kennethapps.com"'),code+' contact link');
}
// Exercise actual language navigation with URL construction and a constrained fake DOM.
let destination='';
const options=[...langs.map(l=>({value:l.code})),...Object.keys(read('data/extra-languages.json')).map(l=>({value:'translate:'+l}))];
const context={URL,window:{},document:{body:{dataset:{app:'littleheroes'}},getElementById:()=>({options})},location:{hash:'',assign:url=>{destination=url;}}};
vm.createContext(context);vm.runInContext(fs.readFileSync(path.join(root,'assets/languages.js'),'utf8'),context);
context.window.kennethLanguage.navigate('hi');assert.equal(destination,'/hi/apps/littleheroes/');
context.window.kennethLanguage.navigate('ko');assert.equal(destination,'/apps/littleheroes/');
context.window.kennethLanguage.navigate('translate:bn');
let url=new URL(destination);assert.equal(url.hostname,'translate.google.com');assert.equal(url.searchParams.get('tl'),'bn');assert.equal(url.searchParams.get('u'),'https://kennethapps.com/en/apps/littleheroes/');
context.document.body.dataset={};context.window.kennethLanguage.navigate('es');assert.equal(destination,'/es/');
context.window.kennethLanguage.navigate('javascript:alert(1)');assert.equal(destination,'/es/');
const {card,heroEntries,shotsFor}=require('../assets/home.js');

for(const app of apps)for(const {code} of langs){
 const html=card(app,code,{detail:true});assert.ok(html.includes(app.playUrl));assert.ok(!html.includes('[object Object]'));
 if(!['ko','en','ja','zh','ru','fil'].includes(code))assert.ok(html.includes('play-en.png'));
}
console.log('PASS: 47 apps, 12 complete UI/description locales, safe language navigation, compact localized discovery and existing store badges.');
// Keep category controls and the visible intro in both the static and hydrated catalog.
const freshGroups={dottomint:'design',roomnobi:'design',phrasepip:'learning',morsepip:'learning',hushmio:'life'};
for(const {code} of langs){
 const homes=fs.readFileSync(path.join(root,code==='ko'?'index.html':code+'/index.html'),'utf8');
 for(const group of new Set(apps.map(a=>a.group))){
  const count=apps.filter(a=>a.group===group).length;
  assert.ok(homes.includes('data-filter="'+group+'" aria-pressed="false">'+require('../assets/home.js').escape(translations[code]['filter.'+group])+'<span>'+count+'</span>'));
 }
 for(const [slug,group] of Object.entries(freshGroups)){
  const a=apps.find(x=>x.slug===slug);
  assert.equal(a.group,group);
  assert.equal(a.category[code],translations[code]['filter.'+group]);
  const section=homes.split('id="app-'+slug+'"')[1].split('</article>')[0];
  assert.ok(!section.includes('gallery-wrap')&&!section.includes('store-qr'));
  assert.ok(section.includes(require('../assets/home.js').escape(require('../assets/home.js').summaryText(a,code))));
  assert.ok(section.includes('href="'+require('../assets/home.js').appPath(a,code)+'"'));
 }
}
console.log('PASS: all 12 localized category filters, category counts and five lead descriptions.');
