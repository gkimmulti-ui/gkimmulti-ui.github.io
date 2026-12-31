/* Fail closed rather than label a default Korean gallery as English. */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const apps=require('../data/apps.json');
const langs=require('../data/languages.json').map(x=>x.code);
const audit=require('../data/screenshot-locales.json');
const {shotsFor,screenshotLocale,heroEntries,card}=require('../assets/home.js');
const root=path.join(__dirname,'..');
const cdn=/^https:\/\/play-lh\.googleusercontent\.com\/[A-Za-z0-9_\-/]+(?:=w\d+)?$/;
assert.equal(audit.requests.length,apps.length*langs.length);
assert.equal(new Set(audit.requests.map(r=>r.slug+'/'+r.locale)).size,apps.length*langs.length);
for(const r of audit.requests){
 const u=new URL(r.sourceUrl);assert.equal(u.hostname,'play.google.com');
 assert.equal(u.pathname,'/store/apps/details');
 assert.equal(u.searchParams.get('id'),new URL(apps.find(a=>a.slug===r.slug).playUrl).searchParams.get('id'));
 assert.ok(u.searchParams.get('hl'));assert.ok(u.searchParams.get('gl'));
}
let native=0,fallback=0,missing=0;
for (const app of apps){
 assert.ok(app.localizedScreenshots&&typeof app.localizedScreenshots==='object');
 const verified=new Map();
 for(const group of audit.groups.filter(g=>g.slug===app.slug)){
  if(group.verifiedLocale)verified.set(group.verifiedLocale,group.sourceImages);
  for(const [code,indexes] of Object.entries(group.verifiedSubsets||{}))verified.set(code,indexes.map(i=>group.sourceImages[i]));
 }
 for(const [code,raw] of Object.entries(app.localizedScreenshots)){
  assert.ok(langs.includes(code));assert.ok(raw.length,app.slug+'/'+code);
  assert.deepEqual(raw.map(s=>s.sourceUrl.replace(/=w1000$/,'')),verified.get(code),app.slug+'/'+code+' reviewed source URLs');
  for(const shot of raw){
   assert.match(shot.sourceUrl,cdn);assert.ok(shot.width>0&&shot.height>0);
   for(const f of ['src','thumb'])if(shot[f])assert.ok(fs.existsSync(path.join(root,shot[f])),app.slug+'/'+code+' missing cached image');
  }
 }
 for(const code of langs){
  const actual=screenshotLocale(app,code);
  assert.ok(actual===code||actual==='en'||actual===null,app.slug+'/'+code);
  const s=shotsFor(app,code),html=card(app,code,{detail:true});
  assert.equal(s.length,(app.localizedScreenshots[actual]||[]).length);
  assert.ok(html.includes('data-screenshot-locale="'+(actual||'unavailable')+'"'));
  if(actual===code)native++;
  else if(actual==='en'){fallback++;assert.ok(html.includes('gallery-language-message'));}
  else {missing++;assert.ok(!html.includes('data-shot='));assert.ok(html.includes('gallery-language-message'));}
  for(const item of s){assert.equal(item.platform,'Google Play');if(item.src.startsWith('https:'))assert.match(item.src,cdn);if(item.thumb.startsWith('https:'))assert.match(item.thumb,cdn);}
 }
}
assert.equal(native+fallback+missing,apps.length*langs.length);
require('./apply-store.cjs')(apps);
const reviewed=require('../data/home-screens.json');
for(const code of langs)for(const a of apps){
 const target=reviewed[a.slug]?.[code],html=card(a,code);
 const matched=shotsFor(a,code).find(s=>target&&s.sourceUrl===target);
 assert.equal((html.match(/class="main-screen"/g)||[]).length,matched?1:0,a.slug+' '+code);
 assert(!html.includes('data-shot=')&&!html.includes('store-qr'));
 if(matched)assert(html.includes(matched.thumb.replace(/=w\d+$/,'=w216')));
}
console.log('PASS: '+native+' verified locale pairs, '+fallback+' explicit English fallbacks, '+missing+' unavailable, '+apps.length+' apps × '+langs.length+' languages, verified source URLs and main screens and detail galleries.');
