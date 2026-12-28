const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {publishedDescription,obsolete}=require('./production-description.cjs');
const root=path.resolve(__dirname,'..');
const raw=require('../data/apps.json');
const baseline=JSON.parse(JSON.stringify(raw));
require('./apply-store.cjs')(raw);
for(const [l,phrase] of Object.entries(obsolete)){
 const source=require('../data/store-media/'+l+'.json')['com.kennethapp.christmiles'].description;
 assert.ok(!source.includes(phrase),l+' synchronized source');
 const legacy=source+' '+phrase;
 assert.equal(publishedDescription('christ-miles',l,legacy).trim(),source.trim(),l+' cached legacy fallback');
 const expected=source.replace(' '+phrase+' ',' ').replace(phrase,'');
 assert.equal(publishedDescription('christ-miles',l,source),expected,l);
 assert.equal(raw.find(a=>a.slug==='christ-miles').playDescription[l],expected,l+' hydrated');
 assert.equal(publishedDescription('christ-miles',l,expected),expected,l+' idempotent');
 assert.equal(publishedDescription('some-other-app',l,source),source,l+' other app');
 assert.equal(publishedDescription('christ-miles',l,'Updated public description.'),'Updated public description.');
 const file=path.join(root,l==='ko'?'apps/christ-miles/index.html':l+'/apps/christ-miles/index.html');
 const html=fs.readFileSync(file,'utf8');
 assert.ok(!html.includes(phrase),l+' detail');
 assert.ok(html.includes('com.kennethapp.christmiles'),l+' official Play URL');
}
const ctx={};vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(root,'assets/catalog.js'),'utf8')+'\nthis.data=KENNETH_DATA;',ctx);
const catalog=ctx.data.apps.find(a=>a.slug==='christ-miles');
for(const [l,phrase] of Object.entries(obsolete))assert.ok(!catalog.playDescription[l].includes(phrase),l+' dynamic catalog');
assert.equal(raw.find(a=>a.slug==='christ-miles').playUrl,baseline.find(a=>a.slug==='christ-miles').playUrl);
console.log('PASS 12 language production-copy overrides; synchronized imports, cached legacy fallback, other apps, catalog and public links preserved.');
