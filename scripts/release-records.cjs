const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const root=path.join(__dirname,'..');
const {shotsFor}=require('../assets/home.js');
const apps=require('../data/apps.json');
const history=require('../data/upcoming-release-history.json');
const seen=new Set();
const records=history.map(({slug,releasedOn,dateLabel,platform='play',screenshots=[]})=>{
 const app=apps.find(a=>a.slug===slug);
 const id=slug+'/'+platform;
 assert.ok(app && /^[a-z0-9-]+$/.test(slug) && !seen.has(id),'Unknown or duplicate release: '+id);
 assert.ok(/^\d{4}-\d{2}-\d{2}$/.test(releasedOn) && new Date(releasedOn+'T00:00:00Z').toISOString().slice(0,10)===releasedOn,'Invalid public date: '+id);
 assert.ok(platform==='appstore'||platform==='play','Invalid platform: '+id);
 const apple=platform==='appstore';
 const store=apple?'App Store':'Google Play';
 const storeUrl=apple?app.appStoreUrl:app.playUrl;
 assert.match(storeUrl,apple?/^https:\/\/apps\.apple\.com\/[a-z]{2}\/app\/(?:[^\/?]+\/)?id\d+$/:/^https:\/\/play\.google\.com\/store\/apps\/details\?id=[a-zA-Z0-9_.]+$/);
 assert.ok(fs.existsSync(path.join(root,app.icon)),'Missing icon: '+id);
 assert.ok(Array.isArray(screenshots),'Invalid screenshots: '+id);
 for(const shot of screenshots){
  assert.ok((apple?/^https:\/\/is\d+-ssl\.mzstatic\.com\/image\/thumb\//:/^https:\/\/play-lh\.googleusercontent\.com\//).test(shot)||(/^(?:images\/screenshots|upcoming\/media)\/[\w.-]+\.(?:webp|png|jpg)$/.test(shot)&&fs.existsSync(path.join(root,shot))),'Unverified screenshot source: '+id);
 }
 seen.add(id);
 return {slug,app,releasedOn,dateLabel,platform,store,storeUrl,screenshots};
}).sort((a,b)=>b.releasedOn.localeCompare(a.releasedOn)||a.slug.localeCompare(b.slug)||a.platform.localeCompare(b.platform));
const asset=s=>s.startsWith('https://')?s:'/'+s;
function releaseShots(record,lang){
 // New Android-only releases have verified locale galleries; use their exact locale or explicit EN fallback.
 if(record.app.androidOnly&&record.platform==='play')return shotsFor(record.app,lang).filter(s=>s.platform===record.store).map(s=>asset(s.thumb||s.src));
 if(record.screenshots.length)return record.screenshots.map(asset);
 const candidates=record.platform==='appstore'?(record.app.screenshots||[]):shotsFor(record.app,lang);
 return candidates.filter(shot=>shot.platform===record.store).map(shot=>asset(shot.thumb||shot.src));
}
module.exports={records,releaseShots};
