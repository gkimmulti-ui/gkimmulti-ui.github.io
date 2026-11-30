const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root=path.join(__dirname,'..');
const get=p=>JSON.parse(fs.readFileSync(path.join(root,p),'utf8'));
const apps=get('data/apps.json');
const pages=get('data/page-manifest.json');
const manifest=get('data/public-app-catalog.json');
const langs=get('data/languages.json');
const translations=get('data/translations.json');
const site=get('data/search-config.json').site;
assert.equal(manifest.schemaVersion,1);
assert.deepEqual(Object.keys(manifest).sort(),['apps','schemaVersion']);
assert.equal(manifest.apps.length,apps.length);
assert.equal(new Set(manifest.apps.map(x=>x.slug)).size,apps.length);
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
for(const [i,entry] of manifest.apps.entries()){
 const app=apps[i];
 assert.deepEqual(Object.keys(entry).sort(),['androidPackageId','appStoreId','detailUrl','name','nameEn','slug','stores']);
 assert.equal(entry.slug,app.slug); assert.equal(entry.name,app.name.ko); assert.equal(entry.nameEn,app.name.en);
 assert.equal(entry.detailUrl,site+'/apps/'+app.slug+'/');
 for(const [key,field,id] of [['googlePlay','playUrl','androidPackageId'],['appStore','appStoreUrl','appStoreId']]){
  const url=app[field]||null, expected={status:url?'listed':'not_listed',url};
  assert.deepEqual(entry.stores[key],expected,entry.slug+' '+key);
  assert.equal(entry[id],url?(key==='googlePlay'?new URL(url).searchParams.get('id'):new URL(url).pathname.match(/\/id(\d+)\/?$/)[1]):null,entry.slug+' '+id);
 }
 for(const {code} of langs){
  const page=pages.find(p=>p.app===app.slug&&p.lang===code);assert(page,app.slug+'/'+code);
  const s=fs.readFileSync(path.join(root,page.path),'utf8'), block=s.match(/<div class="detail-store-cta"[^>]*>(.*?)<\/div>/s);
  const expected=[app.playUrl,app.appStoreUrl].filter(Boolean).map(esc);
  assert(block || expected.length===0,page.path+' missing direct install links');
  if(block){
   assert(block.index>s.indexOf('id="detail-title"'),page.path+' CTA after title');
   assert(block.index<s.indexOf('class="gallery-wrap"'),page.path+' CTA before screenshots');
   assert(block[0].includes('aria-label="'+esc(translations[code]['store.download'])+'"'),page.path+' localized CTA');
   assert.deepEqual([...block[1].matchAll(/href="([^"]+)"/g)].map(m=>m[1]),expected,page.path+' exact supported stores');
  }
 }
}
for(const page of pages.filter(p=>!p.app)){
 const s=fs.readFileSync(path.join(root,page.path),'utf8');
 assert(!s.includes('class="detail-store-cta"'),page.path+' no duplicate listing CTA');
}
console.log('PASS: '+apps.length+' public catalog records; '+apps.length*langs.length+' localized details with only existing official store CTAs.');
