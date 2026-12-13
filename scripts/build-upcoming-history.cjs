/* Generated from verified public storefront records by the normal site build. */
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const {escape}=require('../assets/home.js');
const {records,releaseShots}=require('./release-records.cjs');
const site=path.join(__dirname,'../upcoming/index.html');
const markers=['<!-- BEGIN RELEASE HISTORY -->','<!-- END RELEASE HISTORY -->'];
const releasedAndroid=new Set(records.filter(record=>record.platform==='play').map(record=>record.slug));
const releasedApple=new Set(records.filter(record=>record.platform==='appstore').map(record=>record.slug));
const cards=records.map(record=>{
 const {slug,app,releasedOn,dateLabel,platform,store,storeUrl}=record;
 const screenshots=record.screenshots.length?`<div class="release-links">${releaseShots(record,'ko').map((src,i)=>`<a href="${escape(src)}" target="_blank" rel="noopener noreferrer"><img src="${escape(src)}" width="54" height="100" loading="lazy" referrerpolicy="no-referrer" alt="${escape(app.name.en)} ${i+1}"></a>`).join('')}</div>`:'';
 return `<article class="release-record" data-released-app="${slug}" data-release-platform="${platform}"${dateLabel&&dateLabel!=='출시일'?' data-date-basis="verified"':''}><img src="/${escape(app.icon)}" alt="" width="48" height="48" loading="lazy"><div class="release-record-main"><h3>${escape(app.name.en)}</h3><p class="release-meta"><span class="release-badge">출시 완료</span><span>${store}</span><span><span class="release-date-label">${escape(dateLabel||'출시일')}</span> <time datetime="${releasedOn}">${releasedOn.replaceAll('-','.')}</time> <span class="release-zone">(KST)</span></span></p><div class="release-links"><a class="release-detail" href="/apps/${slug}/">앱 소개</a><a class="release-store" href="${escape(storeUrl)}" target="_blank" rel="noopener noreferrer">${store}에서 다운로드</a></div>${screenshots}</div></article>`;
});
let html=fs.readFileSync(site,'utf8').replace(/^<article class="coming-card" data-app="([a-z0-9-]+)"[^\n]*\n/gm,(all,slug)=>releasedAndroid.has(slug)&&(!['bdayori','christ-miles'].includes(slug)||releasedApple.has(slug))?'':all);
const start=html.indexOf(markers[0]), end=html.indexOf(markers[1]);
assert.ok(start>=0&&end>start,'History markers missing');
html=html.slice(0,start+markers[0].length)+'\n'+cards.join('\n')+'\n'+html.slice(end);
assert.equal([...html.matchAll(/data-released-app="/g)].length,records.length);

fs.writeFileSync(site,html);
console.log('Release history:',records.length,'; upcoming:',[...html.matchAll(/class="coming-card" data-app=/g)].length);
