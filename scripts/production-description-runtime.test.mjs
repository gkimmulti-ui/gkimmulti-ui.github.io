import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import {createRequire} from 'node:module';import {publishedDescription,obsolete,merge} from '../assets/store-feed.mjs';
const req=createRequire(import.meta.url);const build=req('./production-description.cjs');
test('runtime storefront refresh applies the same scoped correction as the static build',()=>{
  assert.deepEqual( JSON.parse(JSON.stringify(obsolete)),JSON.parse(JSON.stringify(build.obsolete)));
  const read=p=>JSON.parse(fs.readFileSync(new URL('../'+p,import.meta.url),'utf8'));
  const feed=read('data/store-history.json');const row=feed.listings.find(o=>o.slug==='christ-miles'&&o.store==='play');
  for(const [l,phrase] of Object.entries(obsolete)){
   const a=read('data/apps.json');const raw=read('data/store-media/'+l+'.json');const m=raw[row.id];assert.ok(!m.description.includes(phrase));
   assert.equal(publishedDescription('christ-miles',l,m.description+' '+phrase).trim(),m.description.trim());
   let selected=a.find(x=>x.slug==='christ-miles');const expected=build.publishedDescription('christ-miles',l,m.description);
   assert.equal(publishedDescription('christ-miles',l,m.description),expected);
   merge(a,{listings:[row]},l,raw,null);
   assert.equal(selected.playDescription[l],expected);
   assert.equal(publishedDescription('x',l,m.description),m.description);
   assert.equal(publishedDescription('christ-miles',l,'New store copy.'),'New store copy.');
  }
  const detail=fs.readFileSync(new URL('../assets/store-detail.mjs',import.meta.url),'utf8');
  assert.ok(detail.includes('apple?m.description:publishedDescription(slug,lang,m.description)'));
});
