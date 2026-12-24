export const KST=9*3600000;
function kst(ms=Date.now()){
 const iso=new Date(ms+KST).toISOString();
 return [iso.slice(0,10),Number(iso.slice(11,13))];
}
const limits={views:30000,blocks:3000};
async function reserveWrite(db,category,ms){
 const utc=new Date(ms).toISOString().slice(0,10);
 return !!await db.prepare('INSERT INTO web_meter(day,category,n) VALUES (?,?,1) ON CONFLICT(day,category) DO UPDATE SET n=n+1 WHERE n<? RETURNING n').bind(utc,category,limits[category]).first();
}
async function countPage(db,country,start,ms=Date.now()){
 if(!db||!await reserveWrite(db,'views',ms))return false;
 await db.prepare('INSERT INTO web_hour(day,hr,country,views,visits) VALUES (?,?,?,1,?) ON CONFLICT(day,hr,country) DO UPDATE SET views=views+1, visits=visits+excluded.visits')
 .bind(...kst(ms),country,start?1:0).run();
 return true;
}
async function countBlock(db,source,reason,ms=Date.now()){
 if(!db||!await reserveWrite(db,'blocks',ms))return false;
 await db.prepare('INSERT INTO web_block(day,hr,source,reason,n) VALUES (?,?,?,?,1) ON CONFLICT(day,hr,source,reason) DO UPDATE SET n=n+1')
 .bind(...kst(ms),source,reason).run();
 return true;
}
function background(ctx,work){
 const safe=work.catch(()=>false);
 if(ctx?.waitUntil)ctx.waitUntil(safe);
 else return safe;
}
function normalized(text){
 return text.normalize('NFKC').toLowerCase().replace(/[\p{Cf}\p{Cc}]/gu,'').trim();
}
function spamReason(text){
 if(typeof text!=='string'||text.length>1000)return '';
 const s=normalized(text);
 const compact=s.replace(/\s+/gu,'');
 if(/(?:https?:\/\/|www\.|(?:^|[^\p{L}\p{N}])(?:t\.me|wa\.me|bit\.ly|tinyurl\.com|discord\.gg|open\.kakao\.com)\/)/iu.test(s)
  ||/(?:https?:\/\/|www\.)/i.test(compact)
  ||/(?:^|[^\p{L}\p{N}])(?:[\w-]+\.)+(?:com|net|org|io|xyz|biz|info|click|top|site|ru|cn|co\.kr)(?=$|[^\w])/iu.test(s.replace(/\s*\.\s*/g,'.')))return 'link';
 if(/(.)\1{11,}/u.test(compact)||/(.{2,24})\1{4,}/u.test(compact))return 'repeat';
 if(/(?:수익보장|원금보장|카지노가입|토토총판|무료머니|고수익부업|텔레그램문의|카톡문의|오픈채팅문의|바카라총판|guaranteedprofits?|buyfollowers|freerobux|instantcashbonus|casinobonus|dmmeontelegram|100%guaranteedreturns)/i.test(compact))return 'ad';
 return '';
}
// Only submitted, consented proposals can reserve a deduplication key.
async function claimIdea(db,data){
 const body=normalized(data.text).replace(/[\p{P}\p{Z}\s]/gu,'');
 const key=JSON.stringify([data.kind,data.appSlug,body]);
 const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(key));
 const signature=Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('');
 await db.prepare('DELETE FROM idea_guard WHERE expires<=unixepoch()').run();
 const row=await db.prepare('INSERT OR IGNORE INTO idea_guard(signature,expires) VALUES (?,unixepoch()+86400) RETURNING signature').bind(signature).first();
 return row?.signature||null;
}
export {kst,limits,countPage,countBlock,background,spamReason,claimIdea};
