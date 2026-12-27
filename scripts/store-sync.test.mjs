import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {validate,imageURL,storeAnswer,events,merge,platformCatalog,withStores} from '../assets/store-feed.mjs';
import {addEntry,addPlayEntry,recordLocale,completeReleaseCopy,assertPreservedHistory} from './store-sync.mjs';
const data=name=>JSON.parse(fs.readFileSync(new URL('../data/'+name+'.json',import.meta.url)));
const feed=validate(data('store-history')),apps=data('apps');
test('owned catalog listings, official media and no private address footers',()=>{
 for(const a of apps)for(const [key,store] of [['playUrl','play'],['appStoreUrl','ios']])if(a[key])assert(feed.listings.some(o=>o.store===store&&o.slug===a.slug));
 for(const l of [...data('languages').map(x=>x.code),'ios']){
  const media=data('store-media/'+l);
  for(const o of feed.listings.filter(x=>x.store===(l==='ios'?'ios':'play'))){
   const m=media[o.id];assert(m?.description&&m.shots.length,o.slug+' '+l);
   assert(!/개발자 연락처\s*[:：]|[가-힣]{2,}(로|길) \d+.*호|[\w.+-]+@[\w.-]+\.[a-z]+/i.test(m.description));
   for(const s of m.shots)assert(imageURL(s.sourceUrl)&&s.width>0&&s.height>0);
  }
 }
});
test('repeat imports do not duplicate releases or rewrite the original date',()=>{
 for(const o of feed.listings){const copy=structuredClone(o);for(const e of o.history)addEntry(copy,e);assert.deepEqual(copy,o)}
 assert(events(feed).length>=67);
});
test('a regional date shift cannot attach an update to the initial release',()=>{
 const release={date:'2026-11-28',kind:'release',version:'',notes:''};
 const update={date:'2026-11-29',kind:'update',version:'1.2.2',notes:'Updated'};
 const obj={history:[structuredClone(update),structuredClone(release)]};
 addPlayEntry(obj,{...update,date:release.date},{releasedOn:release.date},false);
 assert.deepEqual(obj.history,[update,release]);
 for(const o of feed.listings){
   const versions=o.history.map(e=>e.version).filter(Boolean);
   assert.equal(new Set(versions).size,versions.length,o.slug);
 }
});
test('same catalog in chat, platform-specific notes and newly released apps',()=>{
 merge(apps,feed,'ko',data('store-media/ko'),data('store-media/ios'));
 const r=storeAnswer('Light Wall 아이폰 업데이트','ko',apps,feed);
 assert(r.cards.length>0&&r.cards.every(c=>c.status.startsWith('App Store')));
 assert(storeAnswer('새로 나온 앱','ko',apps,feed).cards.length);
 assert.equal(storeAnswer('출시 예정 앱 알려줘','ko',apps,feed),null);
 assert.equal(storeAnswer('Snap Clean 업데이트 오류','ko',apps,feed),null);
 const f=structuredClone(feed);f.listings[0].url='https://example.org';assert.throws(()=>validate(f));
});

test('App Store recommendations exclude Android-only apps',()=>{
 const catalog=withStores(data('chat-catalog'),feed);
 const only=platformCatalog(catalog,'아이폰에 쓸 앱 추천');
 assert(only.apps.length>0&&only.apps.every(a=>a.apple&&!a.play));
 assert(!only.apps.some(a=>a.slug==='snapclean'));
 const newListing={...feed.listings[0],slug:'new-app'};
 assert(withStores(catalog,{listings:[newListing]}).apps.some(a=>a.slug==='new-app'&&a.status==='listed'));
});

test('reviewed 12-language release survives regional sync fallback and changed store notes',()=>{
 const langs=['en','ja','zh','ru','fil','hi','es','pt','fr','de','id'];
 const release={date:'2026-12-26',version:'1.2.4',kind:'update',notes:'기존 검토 문구',translations:Object.fromEntries(langs.map(l=>[l,'Reviewed '+l]))};
 const item={store:'play',id:'com.kennethapp.deepdig',history:[structuredClone(release)]};
 const before={listings:[structuredClone(item)]};
 assert(completeReleaseCopy(release));
 addPlayEntry(item,{date:'2026-12-26',version:'1.2.4',notes:'새로운 문구'},null,false);
 recordLocale(item.history[0],'hi','한국어 대체 문구');
 recordLocale(item.history[0],'ja','Different Japanese');
 recordLocale(item.history[0],'fr',release.translations.en);
 assert.deepEqual(item.history,[release]);
 addPlayEntry(item,{date:'2026-12-26',version:'1.2.5',notes:'새 버전'},null,false);
 assertPreservedHistory(before,[item]);
 assert.equal(item.history.length,2);
 delete item.history[1].translations.hi;
 assert.throws(()=>assertPreservedHistory(before,[item]),/Lost or changed prior locale/);
});
test('partial locale coverage can grow but never deletes previously saved copy',()=>{
 const e={date:'2026-12-26',version:'1.0.0',kind:'update',notes:'기존',translations:{en:'English',ja:'日本語'}};
 const item={store:'play',id:'test',history:[e]};
 const before={listings:[structuredClone(item)]};
 addPlayEntry(item,{date:e.date,version:e.version,notes:'새로 가져온 문구'},null,false);
 recordLocale(e,'ja','한국어 fallback');
 recordLocale(e,'fr','English');
 recordLocale(e,'de','Deutsch');
 assert.equal(e.notes,'기존'); assert.equal(e.translations.ja,'日本語');assert(!e.translations.fr);assert.equal(e.translations.de,'Deutsch');
 assertPreservedHistory(before,[item]);
});
