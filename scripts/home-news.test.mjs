import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {preserveHistory,events,latestTwoDays,releaseNote} from '../assets/store-feed.mjs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const fresh=JSON.parse(read('data/store-history.json'));
const stale={schema:1,listings:fresh.listings.filter(x=>x.slug!=='bdayori').map(x=>({...x,history:x.history.filter(e=>e.date<'2026-12-25').map(e=>({...e,translations:undefined}))})).filter(x=>x.history.length)};
test('stale browser cache cannot erase recent events or translated notes',()=>{
 const merged=preserveHistory(fresh,stale);const current=latestTwoDays(events(merged));assert.deepEqual(current.map(x=>x.listing.slug+"/"+x.listing.store+"/"+x.version+"/"+x.date),latestTwoDays(events(fresh)).map(x=>x.listing.slug+"/"+x.listing.store+"/"+x.version+"/"+x.date));for(const e of current)for(const l of ['ko','en','ja','zh','ru','fil','hi','es','pt','fr','de','id'])assert.equal(releaseNote(e,l),releaseNote(events(fresh).find(v=>v.date===e.date&&v.version===e.version&&v.listing.slug===e.listing.slug),l));assert.equal(new Set(events(merged).map(x=>x.listing.slug+'/'+x.listing.store+'/'+x.version+'/'+x.date)).size,events(merged).length);
});
test('remote later version survives while static confirmed versions remain available',()=>{const next=structuredClone(fresh);next.listings.find(x=>x.slug==='snaplog').history.unshift({date:'2099-01-01',version:'999.0.0',notes:'Next',kind:'update'});const e=events(preserveHistory(fresh,next));assert.equal(e[0].version,'999.0.0');assert(e.some(x=>x.version==='1.6.14'&&x.listing.slug==='snaplog'));});
test('homepage recent feed has localized expansion and release/app sections for all twelve locales',()=>{const a=JSON.parse(read('data/apps.json'));const source=read('assets/home-season.mjs');assert(source.includes('preserveHistory(feed,data)'));assert(source.includes('expanded?entries.length:3'));assert(source.includes('data-event-version'));for(const l of Object.keys(a[0].name)){const p=l==='ko'?'index.html':l+'/index.html';const html=read(p);assert(html.includes('id="all-news"'));assert(html.includes('id="latest-releases"'));assert(html.includes('data-release-app="bdayori"'));assert(html.includes('id="app-bdayori"'));assert(html.includes('home-season.mjs?v=news-20261225'));}});
