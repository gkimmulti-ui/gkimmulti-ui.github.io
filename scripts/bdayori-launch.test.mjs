import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('Bdayori public Android, removed from upcoming; screenshots are explicit English fallback',()=>{
 const a=JSON.parse(read('data/apps.json')).find(x=>x.slug==='bdayori');assert.equal(a.playUrl,'https://play.google.com/store/apps/details?id=com.kennethapp.bdayori');assert.equal(a.appStoreUrl,null);assert.deepEqual(Object.keys(a.localizedScreenshots),['en']);
 const history=JSON.parse(read('data/upcoming-release-history.json'));assert.equal(history.filter(x=>x.slug==='bdayori').length,1);
 for(const lang of Object.keys(a.name)){const m=JSON.parse(read('data/store-media/'+lang+'.json'))['com.kennethapp.bdayori'];if(lang!=='ko')assert.equal(m.verifiedLocale,'en');assert.equal(m.shots.length,5);const prefix=lang==='ko'?'':lang+'/';const h=read(prefix+'apps/bdayori/index.html');assert.match(h,lang==='ko'?/data-screenshot-locale="(ko|en)"/:/data-screenshot-locale="en"/);assert.ok(h.includes(a.playUrl));assert.ok(h.includes('/bdayori/privacy.html#'));assert.ok(h.includes('/bdayori/terms.html#'));}
 const upcoming=read('upcoming/index.html');assert.doesNotMatch(upcoming,/class="coming-card" data-app="bdayori"/);assert.match(upcoming,/data-released-app="bdayori" data-release-platform="play"/);assert.match(read('upcoming/bdayori/index.html'),/url=\/apps\/bdayori\//);assert.ok(!read('assets/upcoming-interest.js').includes('apps/testing/com.kennethapp.bdayori'));
});
