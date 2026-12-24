// Use only the address supplied by the Cloudflare edge. Ignore all forwarded chains.
const encoder=new TextEncoder(),keys=new WeakMap();
let cachedKey;
async function getKey(db){
 const row=await db.prepare('SELECT secret FROM security_key WHERE id=1').first();
 if(!/^[0-9a-f]{64}$/.test(row?.secret||''))throw Error('Access controls unavailable');
 return crypto.subtle.importKey('raw',encoder.encode(row.secret),{name:'HMAC',hash:'SHA-256'},false,['sign']);
}
function address(req){
 const ip=req.headers.get('CF-Connecting-IP')||'';
 if(ip.includes(':')&&/^[\da-f:.]{2,45}$/i.test(ip))return new URL('https://['+ip+']/').hostname.slice(1,-1);
 if(!/^(?:\d{1,3}\.){3}\d{1,3}$/.test(ip)||ip.split('.').some(n=>+n>255))throw Error('Missing edge address');
 return ip.split('.').map(Number).join('.');
}
async function identity(req,db){
 const ip=address(req);
 let key=keys.get(db);
 if(!key){
  if(req.cf&&cachedKey)key=cachedKey;
  else key=await getKey(db);
  if(req.cf)cachedKey=key;
  keys.set(db,key);
 }
 const mac=await crypto.subtle.sign('HMAC',key,encoder.encode('web-access-v1/'+ip));
 const digest=Array.from(new Uint8Array(mac),x=>x.toString(16).padStart(2,'0')).join('');
 const mask=ip.includes(':')?ip.split(':').slice(0,3).join(':')+':…':ip.replace(/\.\d+$/,'.×');
 const c=req.cf?.country;
 return {digest,mask,area:/^[A-Z]{2}$/.test(c||'')&&c!=='XX'?c:'ZZ'};
}
async function blockedAddress(req,db){
 const {digest}=await identity(req,db);
 return !!await db.prepare('SELECT 1 AS denied FROM access_lock WHERE digest=? AND failures=3').bind(digest).first();
}
async function failLogin(req,db){
 const {digest,mask,area}=await identity(req,db);
 // One atomic upsert, including concurrent attempts from different Cloudflare locations.
 const entry=await db.prepare(`INSERT INTO access_lock(digest,ref,area,mask,failures,first_at)
 VALUES (?,?,?,?,1,unixepoch())
 ON CONFLICT(digest) DO UPDATE SET failures=failures+1,
 second_at=CASE WHEN failures=1 THEN unixepoch() ELSE second_at END,
 blocked_at=CASE WHEN failures=2 THEN unixepoch() ELSE blocked_at END
 WHERE failures<3 RETURNING failures`).bind(digest,crypto.randomUUID(),area,mask).first();
 return entry?.failures||3;
}
async function releaseLock(db,ref){
 if(!/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(ref||''))return false;
 const result=await db.batch([
  db.prepare('INSERT INTO access_history(ref,area,first_at,second_at,blocked_at,released_at) SELECT ref,area,first_at,second_at,blocked_at,unixepoch() FROM access_lock WHERE failures=3 AND ref=?').bind(ref),
  db.prepare('DELETE FROM access_lock WHERE ref=? AND failures=3 RETURNING ref').bind(ref)
 ]);
 return result[1].results?.[0]?.ref===ref;
}
export {identity,blockedAddress,failLogin,releaseLock};
