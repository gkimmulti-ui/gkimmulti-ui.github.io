// Anonymous aggregate counters only. Optional ideas use separate explicit consent and no identity fields.
const CATEGORIES=['recommend','compare','guide','troubleshoot','releases','alerts','unknown','availability'];
const OUTCOMES={answer_helpful:'helpful',answer_unhelpful:'unhelpful'};
const FEEDBACK_KEY=/^answer-(helpful|unhelpful):([a-z]+)$/;
const PLATFORMS=['detail','play','apple','upcoming','alerts'];
const ANALYTICS_CAP=1200,IDEA_CAP=30;
const utcDay=()=>new Date().toISOString().slice(0,10);
const slugOk=s=>typeof s==='string'&&/^[a-z0-9-]{1,40}$/.test(s);
const dayOk=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s);
const tableCap=(table,cap)=>({analytics_budget:ANALYTICS_CAP,idea_budget:IDEA_CAP}[table]===cap);
async function reserve(db,table,cap,increment,day=utcDay()){
 if(!db||!tableCap(table,cap)||!dayOk(day)||!Number.isInteger(increment)||increment<1||increment>8)return false;
 try{const out=await db.prepare('INSERT INTO '+table+'(day,used) VALUES (?,?) ON CONFLICT(day) DO UPDATE SET used=used+excluded.used WHERE used+excluded.used<=? RETURNING used').bind(day,increment,cap).first();return Number.isInteger(out?.used)&&out.used<=cap;}catch{return false;}
}
export async function record(db,events,day=utcDay()){
 const allowed=events.filter(e=>e&&['question','unresolved','recommend','click','idea'].includes(e.metric)&&typeof e.key==='string'&&/^[a-z0-9-]{1,40}(?::[a-z]+)?$/.test(e.key)).slice(0,8);
 if(!allowed.length||!await reserve(db,'analytics_budget',ANALYTICS_CAP,allowed.length,day))return false;
 try{await db.batch(allowed.map(e=>db.prepare('INSERT INTO analytics_daily(day,metric,key,n) VALUES (?,?,?,1) ON CONFLICT(day,metric,key) DO UPDATE SET n=n+1').bind(day,e.metric,e.key)));return true;}catch{return false;}
}
export const questionEvents=r=>{
 const c=CATEGORIES.includes(r.category)?r.category:'unknown';
 const rows=[{metric:'question',key:c}];
 if(c==='unknown'||(['compare','guide','troubleshoot'].includes(c)&&!r.cards?.length))rows.push({metric:'unresolved',key:'all'});
 if(c==='recommend'||c==='compare')for(const a of (r.cards||[]).slice(0,3))if(slugOk(a.slug))rows.push({metric:'recommend',key:a.slug});
 return rows;
};
export function clickEvent(input,data){
 const slug=input?.slug,kind=input?.kind;
 if(!slugOk(slug)||!PLATFORMS.includes(kind))return null;
 if(slug==='site')return ['upcoming','alerts'].includes(kind)?{metric:'click',key:'site:'+kind}:null;
 const a=data.apps.find(x=>x.slug===slug);
 if(!a||!['detail','play','apple'].includes(kind))return null;
 if(kind==='play'&&(a.status!=='listed'||!a.play)||kind==='apple'&&(a.status!=='listed'||!a.apple))return null;
 return {metric:'click',key:slug+':'+kind};
}
// A response rating is a click in the existing anonymous schema. Its reserved key cannot come from clickEvent().
export function feedbackEvent(input){
 if(!input||typeof input!=='object'||Array.isArray(input)||Object.keys(input).length!==2||!Object.hasOwn(input,'category')||!Object.hasOwn(OUTCOMES,input.kind)||!CATEGORIES.includes(input.category))return null;
 return {metric:'click',key:'answer-'+OUTCOMES[input.kind]+':'+input.category};
}
export async function saveIdea(db,data,day=utcDay(),countUsage=true){
 if(!await reserve(db,'idea_budget',IDEA_CAP,1,day))return null;
 const id=crypto.randomUUID();
 try{await db.prepare('INSERT INTO ideas(id,day,kind,app_slug,text,status) VALUES (?,?,?,?,?,\'pending\')').bind(id,day,data.kind,data.appSlug,data.text).run();if(countUsage)await record(db,[{metric:'idea',key:data.kind}],day);return id;}catch{return null;}
}
const resultRows=o=>Array.isArray(o?.results)?o.results:[];
const emptyDay=day=>({day,questions:0,unresolved:0,ideas:0,clicks:0});
export async function ownerAnalytics(db,days,now=new Date()){
 if(!db||![7,30].includes(days))throw Error('invalid');
 const end=now.toISOString().slice(0,10),start=new Date(now.valueOf()-(days-1)*86400000).toISOString().slice(0,10);
 const results=await db.batch([
  db.prepare('SELECT day,metric,SUM(n) AS n FROM analytics_daily WHERE day BETWEEN ? AND ? AND NOT (metric=\'click\' AND (key LIKE \'answer-helpful:%\' OR key LIKE \'answer-unhelpful:%\')) GROUP BY day,metric').bind(start,end),
  db.prepare('SELECT key,SUM(n) AS n FROM analytics_daily WHERE day BETWEEN ? AND ? AND metric=\'question\' GROUP BY key ORDER BY n DESC').bind(start,end),
  db.prepare('SELECT key,SUM(n) AS n FROM analytics_daily WHERE day BETWEEN ? AND ? AND metric=\'recommend\' GROUP BY key ORDER BY n DESC').bind(start,end),
  db.prepare('SELECT key,SUM(n) AS n FROM analytics_daily WHERE day BETWEEN ? AND ? AND metric=\'click\' AND key NOT LIKE \'answer-helpful:%\' AND key NOT LIKE \'answer-unhelpful:%\' GROUP BY key ORDER BY n DESC').bind(start,end),
  db.prepare('SELECT status,COUNT(*) AS n FROM ideas GROUP BY status'),
  db.prepare('SELECT key,SUM(n) AS n FROM analytics_daily WHERE day BETWEEN ? AND ? AND metric=\'click\' AND (key LIKE \'answer-helpful:%\' OR key LIKE \'answer-unhelpful:%\') GROUP BY key').bind(start,end)
 ]);
 const daily=Array.from({length:days},(_,i)=>emptyDay(new Date(now.valueOf()-(days-1-i)*86400000).toISOString().slice(0,10)));
 const map=new Map(daily.map(x=>[x.day,x])),fields={question:'questions',unresolved:'unresolved',idea:'ideas',click:'clicks'};
 for(const r of resultRows(results[0])){const o=map.get(r.day),field=fields[r.metric];if(o&&field)o[field]=Number(r.n)||0;}
 const totals={questions:0,unresolved:0,ideas:0,clicks:0};for(const d of daily)for(const k of Object.keys(totals))totals[k]+=d[k];
 const ideaCounts={pending:0,reviewed:0,dismissed:0};for(const r of resultRows(results[4]))if(r.status in ideaCounts)ideaCounts[r.status]=Number(r.n)||0;
 const ratingTotals={helpful:0,unhelpful:0};
 const ratingRows=new Map();
 for(const r of resultRows(results[5])){
  const found=FEEDBACK_KEY.exec(r.key),n=Number(r.n);
  if(!found||!CATEGORIES.includes(found[2])||!Number.isSafeInteger(n)||n<1)continue;
  const [,outcome,category]=found;
  const counts=ratingRows.get(category)||{category,helpful:0,unhelpful:0};
  counts[outcome]+=n;ratingTotals[outcome]+=n;ratingRows.set(category,counts);
 }
 const feedback={totals:ratingTotals,byCategory:[...ratingRows.values()].sort((a,b)=>b.unhelpful-a.unhelpful||b.helpful-a.helpful||a.category.localeCompare(b.category))};
 return {schema:1,range:{days,start,end},totals,daily,feedback,categories:resultRows(results[1]).map(r=>({category:r.key,count:Number(r.n)||0})),recommendations:resultRows(results[2]).map(r=>({slug:r.key,count:Number(r.n)||0})),clicks:resultRows(results[3]).map(r=>{const [slug,kind]=r.key.split(':');return {slug,kind,count:Number(r.n)||0}}),ideaCounts};
}
export async function ownerIdeas(db,status,limit=50){
 if(!['pending','reviewed','dismissed'].includes(status)||!Number.isInteger(limit)||limit<1||limit>50)throw Error('invalid');
 const rows=await db.prepare('SELECT id,day,kind,app_slug,text,status FROM ideas WHERE status=? ORDER BY day DESC,id DESC LIMIT ?').bind(status,limit).all();
 return {schema:1,status,items:resultRows(rows).map(r=>({id:r.id,day:r.day,kind:r.kind,appSlug:r.app_slug,text:r.text,status:r.status}))};
}
export async function ownerStatus(db,id,status){
 if(!/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(id)||!['reviewed','dismissed'].includes(status))throw Error('invalid');
 const row=await db.prepare('UPDATE ideas SET status=? WHERE id=? RETURNING id,status').bind(status,id).first();return row?{schema:1,id:row.id,status:row.status}:null;
}
export async function authorizedOwner(req,env){
 const expected=env.CHATBOT_OWNER_SECRET,h=req.headers.get('Authorization');
 if(req.headers.has('Origin')||typeof expected!=='string'||expected.length<40||!h?.startsWith('Bearer ')||h.length>160)return false;
 const supplied=h.slice(7);
 const hash=async s=>new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)));
 const x=await hash(expected),y=await hash(supplied);let diff=0;for(let i=0;i<x.length;i++)diff|=x[i]^y[i];return diff===0;
}
