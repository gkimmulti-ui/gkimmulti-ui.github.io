import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const pairs={
 deepdig:['deepdig.html','deepdig-terms.html'],
 lightled:['lightled-privacy.html','lightled-terms.html'],
 littleheroes:['littleheroes.html','littleheroes-terms.html'],
 lumascape:['lumascape.html','lumascape-terms.html'],
 nightmarket:['nightmarket.html','nightmarket-terms.html'],
 pocketdino:['pocketdino.html','pocketdino-terms.html'],
 pocketjesus:['pocketjesus.html','pocketjesus-terms.html'],
 pocketsanta:['pocketsanta-privacy.html','pocketsanta-terms.html'],
 snapclean:['snapclean.html','snapclean-terms.html'],
 snaplog:['snaplog.html','snaplog-terms.html'],
 ttirang:['ttirang.html','ttirang-terms.html'],
};
const docs=Object.values(pairs).flat();
const langs=['ko','en','ja','zh','ru','fil','hi','es','pt','fr','de','id'];
const read=f=>readFileSync(resolve(root,f),'utf8');
const ids=s=>new Set([...s.matchAll(/\bid\s*=\s*["']([^"']+)["']/gi)].map(m=>m[1]));
test('22 privacy and terms documents match the current services and operator contacts',()=>{
 for(const doc of docs){
   const s=read(doc);
   const snap=doc.startsWith("snaplog");
   if(snap)assert.doesNotMatch(s,/AdMob|advertis|\bads?\b|광고|广告|広告|\bGAID\b/i);
   for(const required of [snap?/1\.6\.16 \(10616\)/:/AdMob/i,/Google Play/i,/international-transfers\.html/i,/support@kennethapps\.com/i,/https:\/\/kennethapps\.com\//i]){
     assert.match(s,required,doc+' missing '+required);
   }
   assert.doesNotMatch(s,/https?:\/\/gkimmulti-ui\.github\.io(?:\/|["'])/i,doc+' old official host');
   assert.doesNotMatch(s,/\b(?:gkimmulti|speedqceo)@gmail\.com\b/i,doc+' old support address');
 }
});
test('132 localized app detail pages select the right legal documents and working anchors',()=>{
 for(const [slug,files] of Object.entries(pairs)) for(const lang of langs){
   const page=(lang==='ko'?'':lang+'/')+'apps/'+slug+'/index.html';
   const block=read(page).match(/<p class="store-notice app-legal-links">([\s\S]*?)<\/p>/)?.[1];
   assert.ok(block,page+' no legal links');
   const links=[...block.matchAll(/href="([^"]+)"/g)].map(m=>m[1].replaceAll('&amp;','&'));
   assert.equal(links.length,3,page);
   assert.equal(links[2],'mailto:support@kennethapps.com',page);
   links.slice(0,2).forEach((href,i)=>{
     const u=new URL(href,'https://kennethapps.com/');
     assert.equal(u.pathname,'/'+files[i],page);
     const text=read(files[i]); const hash=decodeURIComponent(u.hash.slice(1));
     assert.ok(hash,page+' missing anchor');
     if(slug==='littleheroes'&&i===1){
       const param=new URLSearchParams(hash);
       assert.ok(ids(text).has('policy-'+param.get('lang')),page+' language anchor not found');
     }else{
       assert.ok(ids(text).has(hash),page+' anchor '+hash+' missing in '+files[i]);
     }
   });
 }
});
test('common cross-border page covers eleven IAP apps, preserves named support scope, and discloses provider contacts',()=>{
 const s=read('international-transfers.html');
 const apps=['Deep Dig','Light LED','Little Heroes','Luma Scape','Moonmori: Night Market','Pocket Dino','Pocket Jesus','Pocket Santa','Snap Clean','SnapLog','Ttirang: Zodiac Friends'];
 for(const lang of ['ko','en','ja','zh','ru','fil']){
  const block=s.match(new RegExp('<article id="'+lang+'"[^>]*>([\\s\\S]*?)</article>'))?.[1];
  assert.ok(block,'missing '+lang);
  for(const app of apps)assert.ok(block.includes(app),'missing '+app+' in '+lang);
  for(const item of ['180','Cloudflare','Google LLC','Apple','support@kennethapps.com']) assert.ok(block.includes(item),lang+' missing '+item);
 }
 assert.ok(ids(s).has('sources'));
});

test('Snap LOG 1.6.16 policies separate past releases and keep the applicable disclosures',()=>{
 for(const path of pairs.snaplog){
  const old=path.replace('.html','-through-1.6.15.html');
  const archive=read(old);
  assert.match(archive,/AdMob/);
  const current=read(path);
  for(const lang of ['ko','en','ja','zh']){
   const block=current.split('<section id="'+lang+'"')[1].split('<a class="top"')[0];
   assert.ok(block.includes('href="/'+old+'#'+lang+'"'));
   assert.ok(ids(archive).has(lang));
   for(const key of ['1.6.16 (10616)','Google Play','googlekrsupport@google.com','Google LLC','GPK','support@kennethapps.com','support/snaplog/?lang='+lang,'PDF']){
    assert.ok(block.includes(key),path+' '+lang+' missing '+key);
   }
   if(path==='snaplog.html')for(const key of ['Google ML Kit','180','Cloudflare','ml-kit/android-data-disclosure']){
    assert.ok(block.includes(key),path+' '+lang+' missing '+key);
   }
  }
 }
 const transfer=read('international-transfers.html');
 assert.equal(transfer.match(/SnapLog \(Android ≤ 1\.6\.15\)/g)?.length,6);
});
test('Snap LOG detail pages have the new localized feature set without obsolete billing copy',()=>{
 const copy=JSON.parse(read('data/snaplog-release.json'));
 for(const lang of langs){
  const page=read((lang==='ko'?'':lang+'/')+'apps/snaplog/index.html');
  const app=page.split('id="app-snaplog"')[1].split('</article>')[0];
  for(const key of ['Android 1.6.16+', 'Google Play', 'PRO', '365', 'PDF', '7', ...copy[lang]]){
   assert.ok(app.includes(key),lang+' missing '+key);
  }
  assert.doesNotMatch(app,/AdMob|advertis|\bads?\b|광고|广告|広告|реклам|विज्ञापन|Werbung|Anzeigen|iklan|publicité|annonce|anuncios?|anúncios?|patalastas|1\.6\.8\b/i);
 }
});
