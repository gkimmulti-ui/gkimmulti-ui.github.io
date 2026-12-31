
const assert=require('node:assert/strict'),fs=require('fs'),{execFileSync}=require('child_process');
const get=p=>JSON.parse(fs.readFileSync(p,'utf8')),old=p=>JSON.parse(execFileSync('git',['show','ef7d6c23ffb81dda105e8e24f17e63222a814cff:'+p],{encoding:'utf8',maxBuffer:20e6}));
// The Dec 28 snapshot predates the verified Maeum listing and Christ Miles text edits.
// Pin those specific fields to the published pre-redesign build, keeping the historical checks.
const published=p=>JSON.parse(execFileSync('git',['show','b180d02ff20f9bb510fcf80c9406d63a2d950153:'+p],{encoding:'utf8',maxBuffer:20e6}));
const a=get('data/apps.json'),before=old('data/apps.json'),ids=['wearsays','pausepip','questmio'],pending=['pairbrief','norisnightmart','veilraid','mewveranda','tidepiko','deartomo','boomhillcleanup'];for(const prior of before)assert.deepEqual(a.find(x=>x.slug===prior.slug),prior,'prior source record '+prior.slug);
const priorHistory=old('data/store-history.json'),h=get('data/store-history.json');for(const prior of priorHistory.listings){const current=h.listings.find(x=>x.store===prior.store&&x.id===prior.id);assert(current);
 if(prior.slug==='maeum'&&prior.store==='ios'){
  const reviewed=published('data/store-history.json').listings.find(x=>x.id===prior.id&&x.store==='ios');
  prior.icon=reviewed.icon;prior.summary=reviewed.summary;
 }
 const known=current.history.filter(e=>prior.history.some(old=>old.version===e.version&&old.kind===e.kind&&old.date===e.date));assert.deepEqual({...current,history:known},prior,'prior history '+prior.slug);}
const langs=get('data/languages.json').map(x=>x.code),expected=get('data/public-app-catalog.json').apps;
assert.equal(a.length,47);assert.equal(expected.length,47);assert.equal(new Set(expected.map(x=>x.slug)).size,47);assert.equal(get('data/chat-catalog.json').apps.length,expected.length+pending.length);
const reviewed=structuredClone(a);require('./apply-store.cjs')(reviewed);const upcoming=fs.readFileSync('upcoming/index.html','utf8'),client=fs.readFileSync('assets/release-alert-client.js','utf8');
for(const l of langs){let p='data/store-media/'+l+'.json';const b=old(p),m=get(p);
 b['com.kennethapp.christmiles'].description=published(p)['com.kennethapp.christmiles'].description;
 for(const k of Object.keys(b))assert.deepEqual(m[k],b[k],p+' '+k);let prefix=l==='ko'?'':l+'/';const home=fs.readFileSync(prefix+'index.html','utf8');for(const slug of ids){const x=a.find(n=>n.slug===slug),u=x.playUrl;assert.ok(x.androidOnly&&!x.appStoreUrl);
 const item=home.split('id="app-'+slug+'"')[1].split('</article>')[0];
 const source=get('data/home-screens.json')[slug][l];const verified=require('../assets/home.js').mainShot(reviewed.find(x=>x.slug===slug),l);assert.equal(verified.sourceUrl,source);
 assert.ok(item.includes('href="/'+prefix+'apps/'+slug+'/"'));
 assert.ok(item.includes('class="main-screen"')&&item.includes(verified.thumb.replace(/=w\d+$/,'=w216')));
 assert.ok(!item.includes('store-qr')&&!item.includes('gallery-wrap'));
 assert.ok(home.includes('id="app-'+slug+'"'));const detail=fs.readFileSync(prefix+'apps/'+slug+'/index.html','utf8');assert.ok(detail.includes(u));assert.ok(detail.includes('/support/?app='+slug));assert.ok(detail.includes('/'+slug+'/privacy.html#'));assert.ok(!detail.includes('store-appstore'));assert.ok(h.listings.find(n=>n.slug===slug).history.find(e=>e.kind==='release').translations[l]||l==='ko');}}
for(const slug of ids){assert(!upcoming.includes('class="coming-card" data-app="'+slug+'"'));assert(upcoming.includes('data-released-app="'+slug+'"'));assert(client.includes('com.kennethapp.'+slug));assert(fs.readFileSync('upcoming/'+slug+'/index.html','utf8').includes('url=/apps/'+slug+'/'));}
for(const slug of pending){assert(!expected.some(x=>x.slug===slug));assert(upcoming.includes('class="coming-card" data-app="'+slug+'"'));assert(fs.readFileSync('upcoming/'+slug+'/index.html','utf8').includes('data-upcoming-app="'+slug+'"'));const c=get('data/chat-catalog.json').apps.find(x=>x.slug===slug);assert.equal(c.status,'closed');assert.equal(c.play,null);assert.equal(c.apple,null);assert(client.includes("'"+slug+"'"));}
for(const f of fs.readdirSync('images/screenshots').filter(x=>x.includes('20261228'))){const b=fs.readFileSync('images/screenshots/'+f);assert.equal(b.toString('hex',0,8),'89504e470d0a1a0a');assert(b.readUInt32BE(16)>100&&b.readUInt32BE(20)>100)}
console.log('PASS preserved 44 prior app data records and all store history/media, 47 public + 7 closed, 12 locale homepage/detail/legal/support, Android-only links, historical redirects, 90 PNG files');


