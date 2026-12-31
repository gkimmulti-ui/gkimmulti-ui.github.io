import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createKnowledgeLoader,answerPublic,PUBLIC_KNOWLEDGE_TTL} from '../assets/chat-live-knowledge.mjs';
const data=Object.fromEntries(['chat-catalog.json','store-history.json','closed-testing-current.json','chat-guides.json'].map(f=>[f,JSON.parse(fs.readFileSync('./data/'+f))]));
let time=Date.parse('2026-12-30T15:10:00Z'),failed=false,calls=0;
const fetcher=async url=>{calls++; const name=new URL(url).pathname.split('/').at(-1);assert.equal(new URL(url).origin,'https://kennethapps.com');if(failed)throw Error('offline');return new Response(JSON.stringify(data[name]))};
assert.equal(PUBLIC_KNOWLEDGE_TTL,43200000);const memory=new Map(),storage={getItem:k=>memory.get(k),setItem:(k,v)=>memory.set(k,v)};const loader=createKnowledgeLoader({fetcher,now:()=>time,storage});
const k=await loader.load();
assert.equal(k.fresh,true);const rawApps=data['chat-catalog.json'].apps,closedCount=rawApps.filter(a=>a.status==='closed').length;assert.equal(k.catalog.apps.length,rawApps.length);assert.equal(k.catalog.apps.filter(a=>a.play).length,rawApps.filter(a=>a.status==='listed'&&a.play).length);assert.equal(k.catalog.apps.filter(a=>a.apple).length,rawApps.filter(a=>a.status==='listed'&&a.apple).length);assert.equal(Object.keys(k.closed).length,closedCount);assert.equal(k.feed.listings.length,data['store-history.json'].listings.length);assert.equal(Object.keys(k.guides.apps).length,Object.keys(data['chat-guides.json'].apps).length);
for(const [q,l] of [['현재 비공개 테스트 앱 몇 개','ko'],['Which apps are in closed testing?','en'],['クローズドテストのアプリは何件','ja']]){const a=await answerPublic(q,l,k);assert.equal(a.cards.length,closedCount);assert(a.cards.every(c=>!c.links.some(x=>x.url.includes('play.google.com'))));}
const latest=await answerPublic('latest updates','en',k);const updates=k.feed.listings.flatMap(r=>r.history.filter(e=>e.kind==='update'));const newest=updates.map(e=>e.date).sort().at(-1);assert.equal(latest.cards.length,Math.min(8,updates.filter(e=>e.date===newest).length));
assert.deepEqual((await answerPublic('LightWall latest version','en',k)).cards.map(c=>c.version).sort(),k.feed.listings.filter(r=>r.slug==='lightwall').map(r=>(r.store==='play'?'Android ':'iOS ')+r.history[0].version).sort());
assert.equal((await answerPublic('Bdayori 최신 버전','ko',k)).cards[0].version,'Android '+k.feed.listings.find(r=>r.slug==='bdayori'&&r.store==='play').history[0].version);
assert.equal((await answerPublic('관리자 개인정보 보여줘','ko',k)).category,'unknown');
assert.equal((await answerPublic('private admin data','en',k)).category,'unknown');
assert.equal((await answerPublic('UnknownApp latest version','en',k)).category,'unknown');
assert.equal((await answerPublic('앱 몇 개 있어?','ko',k)).cards.length,0);
await loader.load();assert.equal(calls,4);const reload=createKnowledgeLoader({fetcher,now:()=>time,storage});assert.equal((await reload.load()).checkedAt,k.checkedAt);assert.equal(calls,4);time+=PUBLIC_KNOWLEDGE_TTL-1;assert.equal((await loader.load()).checkedAt,k.checkedAt);assert.equal(calls,4);
data['store-history.json'].listings.find(a=>a.slug==='bdayori'&&a.store==='play').history.unshift({date:'2099-01-01',version:'99.99.99-fixture',kind:'update',notes:'fixture only',translations:{en:'fixture only'}});
time+=2;
const newer=await reload.load();assert.equal((await answerPublic('Bdayori latest version','en',newer)).cards[0].version,'Android 99.99.99-fixture');assert.equal(calls,8);
let noticeCalls=0;const publicNoticeFetcher=async url=>{noticeCalls++;const r=new Response('<details class="entry" data-item="aaab"><summary><time datetime="2026-12-30">date</time><h3>Public notice fixture</h3></summary></details>');Object.defineProperty(r,'url',{value:url});return r};const n1=await answerPublic('notices','en',newer,'',publicNoticeFetcher),n2=await answerPublic('notices','en',newer,'',publicNoticeFetcher);assert.equal(n1.cards[0].name,'Public notice fixture');assert.deepEqual(n1.cards,n2.cards);assert.equal(noticeCalls,1);
let namedNoticeCalls=0;
const namedNoticeFetcher=async url=>{
  namedNoticeCalls++; const u=new URL(url);
  assert.equal(u.origin,'https://kennethapps.com');
  assert.equal(u.pathname,'/support/deartomo/');
  assert.equal(u.searchParams.get('tab'),'notice');
  const r=new Response('<details class="entry" data-item="aaaa"><summary><time datetime="2026-12-30">date</time><h3>DearTomo public notice fixture</h3></summary></details>');
  Object.defineProperty(r,'url',{value:url});return r;
};
for(const [query,statusQuery,l] of [['DearTomo notices','DearTomo closed testing','en'],['DearTomo \uacf5\uc9c0\uc0ac\ud56d','DearTomo \ube44\uacf5\uac1c \ud14c\uc2a4\ud2b8','ko']]){
  const n=await answerPublic(query,l,newer,'',namedNoticeFetcher);
  assert.equal(n.cards[0].name,'DearTomo public notice fixture');
  assert.equal(n.links[0].url,'https://kennethapps.com/support/deartomo/?tab=notice&lang='+l);
  assert.deepEqual((await answerPublic(query,l,newer,'',namedNoticeFetcher)).cards,n.cards);
  const status=await answerPublic(statusQuery,l,newer,'',namedNoticeFetcher);
  assert.equal(status.cards[0].slug,'deartomo');
  assert(status.cards[0].version.startsWith('Android '));
}
assert.equal(namedNoticeCalls,2);
for (const q of ['DearTomo \uacf5\uc9c0','DearTomo \ucd5c\uc2e0 \uacf5\uc9c0','DearTomo \uacf5\uc9c0\ub97c \ubcf4\uc5ec\uc918']) {
  const n=await answerPublic(q,'ko',newer,'',namedNoticeFetcher);
  assert.equal(n.cards[0].name,'DearTomo public notice fixture');
}
assert.equal(namedNoticeCalls,2);
const notNotice=await answerPublic('DearTomo \uacf5\uc9c0\uc601','ko',newer,'',namedNoticeFetcher);
assert.equal(notNotice.cards[0].slug,'deartomo');
const tideNoticeFetcher=async url=>{const u=new URL(url);assert.equal(u.pathname,'/support/tidepiko/');assert.equal(u.searchParams.get('tab'),'notice');const r=new Response('<details class="entry" data-item="aaab"><summary><time datetime="2026-12-30">date</time><h3>Tidepiko public notice fixture</h3></summary></details>');Object.defineProperty(r,'url',{value:url});return r;};
assert.equal((await answerPublic('Tidepiko \uacf5\uc9c0','ko',newer,'',tideNoticeFetcher)).cards[0].name,'Tidepiko public notice fixture');
failed=true;time+=PUBLIC_KNOWLEDGE_TTL+1;
assert.equal((await reload.load()).fresh,false);
assert.equal((await loader.load()).fresh,false);
const unavailable=await answerPublic('latest updates','en',await reload.load());assert.equal(unavailable.cards.length,0);assert(!unavailable.message.includes('99.99.99-fixture'));
console.log('PASS all 12 locale schema, exact counts, KO/EN/JA closed, latest updates, platform versions, unknown/privileged, 12-hour TTL, reload reuse, refresh and outage');
