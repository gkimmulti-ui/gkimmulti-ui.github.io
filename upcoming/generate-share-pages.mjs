/* Generate static share pages from the canonical upcoming catalog.
   Usage from repo root: node upcoming/generate-share-pages.mjs
   Every app card needs a public representative local image. If a card uses an inline data icon,
   prepare its rights-cleared share PNG at upcoming/media/<app-id>-share.png before generating. */
import {readFileSync, writeFileSync, mkdirSync, existsSync} from 'node:fs';
import {dirname, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const source=readFileSync(resolve(root,'upcoming/index.html'),'utf8');
const origin='https://gkimmulti-ui.github.io';
const cards=[...source.matchAll(/<article class="coming-card" data-app="([a-z0-9-]+)"[^>]*>[\s\S]*?<\/article>/g)];
if(!cards.length)throw Error('No upcoming catalog cards');
function attr(s){return s.replace(/"/g,'&quot;');}
function exact(h,a,b){if(h.split(a).length!==2)throw Error('Missing or duplicate template marker: '+a);return h.replace(a,b);}
export function renderPage(template,entry){
 const [card,slug]=entry;
 const title=card.match(/<h2>([^<]+)<\/h2>/)?.[1],desc=card.match(/<p>([^<]+)<\/p>/)?.[1],src=card.match(/<img[^>]+src="([^"]+)"/)?.[1];
 if(!title||!desc||!src)throw Error('Missing title, short description, or icon: '+slug);
 const image=src.startsWith('data:image/')?'/upcoming/media/'+slug+'-share.png':src;
 if(!image.startsWith('/')||image.startsWith('//')||image.includes('..'))throw Error('Use a public repo-local representative image: '+slug);
 const imageFile=resolve(root,image.slice(1));
 if(!existsSync(imageFile))throw Error('Missing public image: '+image);
 const bytes=readFileSync(imageFile);
 const png=bytes.length>=24&&bytes.readUInt32BE(0)===0x89504e47&&bytes.readUInt32BE(4)===0x0d0a1a0a;
 const dimensions=png?'<meta property="og:image:type" content="image/png"><meta property="og:image:width" content="'+bytes.readUInt32BE(16)+'"><meta property="og:image:height" content="'+bytes.readUInt32BE(20)+'">':'';
 const canonical=origin+'/upcoming/'+slug+'/', fullTitle=title+' | Kenneth App';
 let h=exact(template,'<html lang="ko">','<html lang="ko" data-upcoming-app="'+slug+'">');
 h=h.replace(/<meta name="description" content="[^"]*">/,'<meta name="description" content="'+attr(desc)+'">');
 h=exact(h,'<link rel="canonical" href="'+origin+'/upcoming/">','<link rel="canonical" href="'+canonical+'">');
 h=h.replace(/<title>[^<]*<\/title>/,'<title>'+fullTitle+'</title>');
 const metas='<meta property="og:type" content="website"><meta property="og:site_name" content="Kenneth App"><meta property="og:locale" content="ko_KR"><meta property="og:title" content="'+attr(fullTitle)+'"><meta property="og:description" content="'+attr(desc)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+origin+image+'">'+dimensions+'<meta property="og:image:alt" content="'+attr(title+' 앱 아이콘')+'"><meta name="twitter:card" content="summary"><meta name="twitter:title" content="'+attr(fullTitle)+'"><meta name="twitter:description" content="'+attr(desc)+'"><meta name="twitter:image" content="'+origin+image+'">';
 h=exact(h,'<link rel="stylesheet" href="/assets/home.css">',metas+'<link rel="stylesheet" href="/assets/home.css">');
 h=h.replace(/<h1 id="title">[^<]*<\/h1>/,'<h1 id="title">'+title+'</h1>').replace(/<p id="intro">[^<]*<\/p>/,'<p id="intro">'+desc+'</p>');
 h=h.replace(/<a class="history-jump" id="history-jump" href="#released">[^<]*<\/a>/,'<a class="history-jump" id="history-jump" href="/upcoming/?lang=ko">전체 출시 예정 앱 보기</a>');
 h=h.replace('id="local-interest-note"','id="local-interest-note" style="display:none"');
 h=h.replace(/<article class="coming-card" data-app="([a-z0-9-]+)"[^>]*>[\s\S]*?<\/article>/g,(match,key)=>key===slug?match:'');
 h=h.replace('class="release-history" id="released"','class="release-history" id="released" style="display:none"');
 h=h.replace(/<!-- BEGIN RELEASE HISTORY -->[\s\S]*?<!-- END RELEASE HISTORY -->/,'<!-- Release history is on the common catalog. -->');
 return {html:h,slug,image,canonical};
}
for(const entry of cards){
 const page=renderPage(source,entry);
 const path=resolve(root,'upcoming',page.slug,'index.html');mkdirSync(dirname(path),{recursive:true});writeFileSync(path,page.html,'utf8');
 console.log(page.canonical+' '+page.image);
}
