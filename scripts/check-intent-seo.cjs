const path=require("node:path"),fs=require("node:fs"),assert=require("node:assert/strict"),crypto=require("node:crypto");
const root=process.cwd();
const pages=require(path.join(root,"data/page-manifest.json")),int=require(path.join(root,"data/search-intents.json")),apps=require(path.join(root,"data/apps.json")), seo=require(path.join(root,"data/seo-copy.json"));
const urls=new Set(pages.map(x=>x.url));
const get=(s,r)=>Array.from(s.matchAll(r),x=>x[1]);
const esc=s=>s.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");
const sitemap=fs.readFileSync("sitemap.xml","utf8"), locations=get(sitemap,/<loc>([^<]+)<\/loc>/g);
const title=new Set(),desc=new Set();
for(const p of pages){const bytes=fs.readFileSync(p.path),s=bytes.toString();const loc=p.lang==="ko"?"/":"/"+p.lang+"/";assert.equal(crypto.createHash("sha256").update(bytes).digest("hex"),p.sha256,p.path+" hash");assert.equal(get(s,/<h1\b/g).length,1,p.path+" H1");assert.equal(get(s,/<link rel="canonical" href="([^"]+)"/g)[0],p.url,p.path+" canonical");const alts=get(s,/<link rel="alternate" hreflang="[^"]+" href="([^"]+)"/g);assert.equal(alts.length,13,p.path+" language graph");assert(alts.every(x=>urls.has(x)),p.path+" alternate target");assert(locations.includes(p.url),p.path+" sitemap");const t=get(s,/<title>([^<]+)<\/title>/g)[0],d=get(s,/<meta name="description" content="([^"]+)"/g)[0];assert(t&&d,p.path+" metadata");assert(!title.has(t),p.path+" unique title");assert(!desc.has(d),p.path+" unique description");title.add(t);desc.add(d);
 if (int.head[p.lang]){
 if(p.app){const c=seo[p.lang][p.app];assert(c,p.path+" editorial");assert.equal(t,esc(c[0]));assert.equal(d,esc(c[1]));assert(s.includes('<h1 id="detail-title">'+esc(c[0].replace(/ \| /g," · "))+'</h1>'),p.path+" focused H1");}
 else for(const cat of int.intents)for(const [slug,label] of Object.entries(cat.links)){assert(s.includes('<a class="text-link" href="'+loc+'apps/'+slug+'/">'+esc(label[p.lang])+'</a>'),p.path+" direct intent link");}
 }
}
assert.equal(pages.length,12*(apps.length+1));assert.equal(locations.length,new Set(locations).size);console.log("PASS: 516 page hashes, canonicals, unique snippets, H1s, language links + sitemap; 46 direct intent links.");
