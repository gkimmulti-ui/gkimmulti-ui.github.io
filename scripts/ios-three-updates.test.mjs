import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import {events,featuredNews,releaseNote,validate} from '../assets/store-feed.mjs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('three verified December 29 App Store updates have complete localized news and detail histories',()=>{
 const feed=validate(JSON.parse(read('data/store-history.json'))),all=events(feed);
 const targets={lightwall:'1.1.5',lotto:'1.0.16',chaengkim:'1.0.7'};
 const fresh=all.filter(x=>x.listing.store==='ios'&&x.date==='2026-12-29'&&targets[x.listing.slug]===x.version);
 assert.equal(fresh.length,3);assert(fresh.every(e=>e.kind==='update'&&Number.isFinite(Date.parse(e.publishedAt))));
 const featured=featuredNews(all.filter(e=>e.date<='2026-12-29'));assert(fresh.every(e=>featured.some(f=>e.listing.slug===f.listing.slug&&f.version===e.version)));
 for(const e of fresh) for(const {code:l} of JSON.parse(read('data/languages.json'))){
  assert.equal(releaseNote(e,l),l==='ko'?e.notes:e.translations[l]);assert(releaseNote(e,l).length>50);
  assert(read((l==='ko'?'':l+'/')+'apps/'+e.listing.slug+'/index.html').includes('App Store '+e.version));
  assert(read('feeds/'+l+'.xml').includes('kenneth-release:ios:'+e.listing.id+':'+e.version+':2026-12-29'));
 }
});
