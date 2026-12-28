import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {preserveHistory,events,latestTwoDays,featuredNews,releaseNote} from '../assets/store-feed.mjs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const fresh=JSON.parse(read('data/store-history.json'));
const stale={schema:1,listings:fresh.listings.filter(x=>x.slug!=='bdayori').map(x=>({...x,history:x.history.filter(e=>e.date<'2026-12-25').map(e=>({...e,translations:undefined}))})).filter(x=>x.history.length)};
test('stale browser cache cannot erase recent events or translated notes',()=>{
 const merged=preserveHistory(fresh,stale);const current=latestTwoDays(events(merged));assert.deepEqual(current.map(x=>x.listing.slug+"/"+x.listing.store+"/"+x.version+"/"+x.date),latestTwoDays(events(fresh)).map(x=>x.listing.slug+"/"+x.listing.store+"/"+x.version+"/"+x.date));for(const e of current)for(const l of ['ko','en','ja','zh','ru','fil','hi','es','pt','fr','de','id'])assert.equal(releaseNote(e,l),releaseNote(events(fresh).find(v=>v.date===e.date&&v.version===e.version&&v.listing.slug===e.listing.slug),l));assert.equal(new Set(events(merged).map(x=>x.listing.slug+'/'+x.listing.store+'/'+x.version+'/'+x.date)).size,events(merged).length);
});
test('remote later version survives while static confirmed versions remain available',()=>{const next=structuredClone(fresh);next.listings.find(x=>x.slug==='snaplog').history.unshift({date:'2099-01-01',version:'999.0.0',notes:'Next',kind:'update'});const e=events(preserveHistory(fresh,next));assert.equal(e[0].version,'999.0.0');assert(e.some(x=>x.version==='1.6.14'&&x.listing.slug==='snaplog'));});
test('homepage recent feed has localized expansion and release/app sections for all twelve locales',()=>{const a=JSON.parse(read('data/apps.json'));const source=read('assets/home-season.mjs');assert(source.includes('preserveHistory(feed,data)'));assert(source.includes('expanded?entries:featuredNews(entries)'));assert(source.includes('data-event-version'));for(const l of Object.keys(a[0].name)){const p=l==='ko'?'index.html':l+'/index.html';const html=read(p);assert(html.includes('id="all-news"'));assert(html.includes('id="latest-releases"'));assert(html.includes('data-release-app="wearsays"')&&html.includes('data-release-app="pausepip"')&&html.includes('data-release-app="questmio"'));assert(html.includes('id="app-bdayori"'));assert(html.includes('home-season.mjs?v=ui-20261228-production-copy'));}});

test('Korean display translation preserves original verified English source',()=>{const e=fresh.listings.find(x=>x.slug==='maeum'&&x.store==='play').history.find(x=>x.version==='1.0.19');assert.equal(e.notes,'Improved app stability and Android compatibility for managing your records.');assert.match(e.translations.ko,/기록을 관리할 때/);assert.equal(releaseNote(e,'ko'),e.translations.ko);assert.equal(releaseNote(e,'en'),e.translations.en);const normal=fresh.listings.find(x=>x.slug==='snaplog'&&x.store==='play').history.find(x=>x.version==='1.6.14');assert.equal(releaseNote(normal,'ko'),normal.notes);assert(read('feeds/ko.xml').includes(e.translations.ko));});

test('first launches are promoted without using unrelated version numbers, while all news remains intact',()=>{
 const fixture={listings:[
  {slug:'old-app',store:'play',history:[{kind:'update',date:'2026-12-27',version:'999.0.0'}]},
  {slug:'launch-a',store:'play',history:[{kind:'release',date:'2026-12-27',publishedAt:'2026-12-27T01:00:00Z',version:'99'}]},
  {slug:'launch-b',store:'play',history:[{kind:'release',date:'2026-12-27',publishedAt:'2026-12-27T02:00:00Z',version:'1'}]},
  {slug:'launch-c',store:'play',history:[{kind:'release',date:'2026-12-26',version:'1'}]},
  {slug:'older-launch',store:'play',history:[{kind:'release',date:'2026-12-25',version:'1000'}]}
 ]};
 const full=events(fixture);
 assert.deepEqual(featuredNews(full).map(e=>e.listing.slug),['launch-b','launch-a','launch-c']);
 assert.equal(latestTwoDays(full).length,4);
 assert.equal(full.length,5);
 assert.equal(featuredNews(events(fresh))[0].listing.slug,'wearsays');
});
test('latest initial launch has first real carousel screenshot in all twelve languages',async()=>{
 const {default:home}=await import('../assets/home.js');
 const locales=Object.keys(JSON.parse(read('data/translations.json')));
 for(const lang of locales){
  const items=home.heroEntries(lang);
  assert.equal(items[0].app.slug,'wearsays');
  assert(items[0].shot.src.includes('wearsays'));
  assert(items.length>=40);
  const html=read(lang==='ko'?'index.html':lang+'/index.html');
  const first=html.match(/<li[^>]*class="hero-slide[^"]*"[^>]*>[\s\S]*?<\/li>/)?.[0];
  assert(first?.includes('#app-wearsays'));
  assert(first?.includes('fetchpriority="high"'));
 }
});
