import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import {events,featuredNews,releaseNote,preserveHistory,validate} from '../assets/store-feed.mjs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('Maeum iOS update is the fourth default news beside three launches, not a release',()=>{
const feed=validate(JSON.parse(read('data/store-history.json'))),all=events(feed).filter(x=>x.date<='2026-12-28');
const ios=all.find(x=>x.listing.slug==='maeum'&&x.listing.store==='ios'&&x.version==='1.1.0');
assert.equal(ios.date,'2026-12-28');assert.equal(ios.publishedAt,'2026-12-28T01:45:13Z');assert.equal(ios.kind,'update');
assert.deepEqual(featuredNews(all).map(x=>x.listing.slug),['wearsays','pausepip','questmio','maeum']);assert.equal(featuredNews(all)[3].listing.store,'ios');
assert.equal(all.find(x=>x.listing.slug==='maeum'&&x.listing.store==='play').version,'1.0.19');assert(all.some(x=>x.listing.slug==='maeum'&&x.listing.store==='ios'&&x.version==='1.0.13'));
for(const lang of ['ko','en','ja','zh','ru','fil','hi','es','pt','fr','de','id']){
const note=releaseNote(ios,lang);assert.equal(note,lang==='ko'?ios.notes:ios.translations[lang]);assert(note.includes('16.4'));assert(note.includes('iCloud Drive'));
for(const p of [lang==='ko'?'index.html':lang+'/index.html',lang==='ko'?'apps/maeum/index.html':lang+'/apps/maeum/index.html']){
const html=read(p);if(p.includes('apps/'))assert(html.includes('App Store 1.1.0'));else assert(html.includes('id="app-maeum"')&&html.includes('"version":"1.1.0"'));assert(html.includes('iCloud Drive'));
}
assert(read('feeds/'+lang+'.xml').includes('1.1.0'));assert(read('feeds/'+lang+'.xml').includes('iCloud Drive'));
}
const stale=structuredClone(feed);stale.listings.find(x=>x.slug==='maeum'&&x.store==='ios').history.shift();assert.equal(featuredNews(events(preserveHistory(feed,stale)).filter(x=>x.date<='2026-12-28'))[3].version,'1.1.0');});
