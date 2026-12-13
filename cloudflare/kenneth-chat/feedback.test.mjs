
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {DatabaseSync} from 'node:sqlite';
import {BASE} from '../../assets/kenneth-chat-core.mjs';
import {feedbackEvent,ownerAnalytics,record} from './analytics.mjs';
import handler from './worker.mjs';

function testDb(){
 const sqlite=new DatabaseSync(':memory:');
 sqlite.exec(fs.readFileSync(new URL('./schema-v2.sql',import.meta.url),'utf8'));
 return {
  close:()=>sqlite.close(),
  prepare(sql){const stmt=sqlite.prepare(sql);const bound=(...params)=>({
   first:async()=>stmt.get(...params),
   run:async()=>stmt.run(...params),
   all:async()=>({results:stmt.all(...params)})
  });return {...bound(),bind:bound};},
  batch:async(list)=>Promise.all(list.map(x=>x.all()))
 };
}
const allowed='2026-12-13';
const rate={limit:async()=>({success:true})};
const body=(payload,origin=BASE)=>new Request('https://example.test/event',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json','CF-Connecting-IP':'test-only'},body:JSON.stringify(payload)});
test('response rating payload is a strict pair of fixed categorical keys',()=>{
 assert.deepEqual(feedbackEvent({kind:'answer_helpful',category:'availability'}),{metric:'click',key:'answer-helpful:availability'});
 for(const rejected of [{kind:'answer_unhelpful',category:'raw chat'}, {kind:'answer_helpful',category:'guide',message:'sensitive'}, {kind:'answer_helpful',category:'guide',slug:'lightled'}, {kind:'toString',category:'unknown'}, {kind:'answer_other',category:'guide'}, null])assert.equal(feedbackEvent(rejected),null);
});
test('actual SQLite schema: response ratings increment daily and never inflate storefront click metrics',async()=>{
 const db=testDb();
 try{
  assert.equal(await record(db,[feedbackEvent({kind:'answer_unhelpful',category:'guide'}),feedbackEvent({kind:'answer_unhelpful',category:'guide'}),feedbackEvent({kind:'answer_helpful',category:'availability'}),{metric:'click',key:'lightled:play'}],allowed),true);
  const stats=await ownerAnalytics(db,7,new Date(allowed+'T12:00:00Z'));
  assert.deepEqual(stats.feedback,{totals:{helpful:1,unhelpful:2},byCategory:[{category:'guide',helpful:0,unhelpful:2},{category:'availability',helpful:1,unhelpful:0}]});
  assert.equal(stats.totals.clicks,1);
  assert.deepEqual(stats.clicks,[{slug:'lightled',kind:'play',count:1}]);
  assert.equal(stats.daily.at(-1).clicks,1);
  const old=await ownerAnalytics(db,7,new Date('2026-12-30T00:00:00Z'));
  assert.deepEqual(old.feedback,{totals:{helpful:0,unhelpful:0},byCategory:[]});
 }finally{db.close();}
});
test('POST feedback denies browser-origin/rate/extra text and returns success only after real increment',async()=>{
 const db=testDb();
 try{
  const env={BUDGET:db,EVENT_RATE:rate},event={kind:'answer_helpful',category:'compare'};
  assert.equal((await handler.fetch(body(event,'https://bad.invalid'),env)).status,403);
  assert.equal((await handler.fetch(body(event),{BUDGET:db})).status,429);
  assert.equal((await handler.fetch(body({...event,text:'arbitrary'}),env)).status,400);
  assert.equal((await handler.fetch(body(event),{...env,BUDGET:undefined})).status,503);
  const r=await handler.fetch(body(event),env);
  assert.equal(r.status,200);assert.deepEqual(await r.json(),{ok:true});
  const secret='x'.repeat(64);
  const statsReq=new Request('https://example.test/owner/analytics?days=7',{headers:{Authorization:'Bearer '+secret}});
  const stats=await handler.fetch(statsReq,{...env,CHATBOT_OWNER_SECRET:secret});
  assert.equal(stats.status,200);assert.equal(stats.headers.get('Access-Control-Allow-Origin'),null);
  assert.deepEqual((await stats.json()).feedback,{totals:{helpful:1,unhelpful:0},byCategory:[{category:'compare',helpful:1,unhelpful:0}]});
 }finally{db.close();}
});
