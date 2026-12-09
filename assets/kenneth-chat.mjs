import {BASE,language,privateText,responseFor,safeCatalog,words} from './kenneth-chat-core.mjs';
const ENDPOINT='https://kenneth-app-chat.lds-cd5.workers.dev/ask';
const $=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;};
const hint=document.documentElement.dataset.locale||document.documentElement.lang||'en',tr=words(hint.split('-')[0]);
if(document.querySelector('#app-grid')&&!document.getElementById('kenneth-chat'))mount();
function mount(){
 const css=document.createElement('link');css.rel='stylesheet';css.href='/assets/kenneth-chat.css?v=20261209';document.head.append(css);
 const panel=$('aside');panel.id='kenneth-chat';panel.setAttribute('aria-label',tr.title);
 const head=$('div','kc-head'),brand=$('span','kc-brand','k'),heading=$('div','kc-heading'),title=$('h2','',tr.title);title.id='kenneth-chat-title';brand.setAttribute('aria-hidden','true');heading.append(title,$('p','',tr.sub));
 const toggle=$('button','kc-toggle');toggle.type='button';toggle.setAttribute('aria-controls','kc-body');head.append(brand,heading,toggle);
 const body=$('div','kc-body');body.id='kc-body';const tools=$('div','kc-tools'),clear=$('button','kc-clear',tr.clear);clear.type='button';tools.append(clear);
 const log=$('div','kc-log');log.setAttribute('role','log');log.setAttribute('aria-live','polite');log.setAttribute('aria-relevant','additions');
 const bottom=$('div','kc-bottom'),form=$('form','kc-form'),input=$('textarea','kc-input'),send=$('button','kc-send',tr.send);input.rows=2;input.maxLength=240;input.placeholder=tr.placeholder;input.setAttribute('aria-label',tr.placeholder);send.type='submit';form.append(input,send);
 const privacy=$('p','kc-privacy',tr.privacy+' '),privacyLink=$('a','', 'Privacy / 개인정보');privacyLink.href='/chat-privacy.html';privacyLink.rel='noopener noreferrer';privacyLink.target='_blank';privacy.append(privacyLink);bottom.append(form,privacy);body.append(tools,log,bottom);panel.append(head,body);document.body.append(panel);document.body.classList.add('kc-mounted');
 const desktop=matchMedia('(min-width:1050px)');let manual=false,open=desktop.matches,busy=false,activeController=null,localData=null,lastApp='';
 function setOpen(v){open=v;panel.dataset.open=String(v);toggle.textContent=v?'−':'+';toggle.setAttribute('aria-expanded',String(v));toggle.setAttribute('aria-label',v?tr.close:tr.open);document.body.classList.toggle('kc-open',v);}
 setOpen(open);toggle.addEventListener('click',()=>{manual=true;setOpen(!open);if(open)input.focus({preventScroll:true});});desktop.addEventListener('change',()=>{if(!manual)setOpen(desktop.matches);});
 function scroll(){log.scrollTop=log.scrollHeight;}
 function bubble(text,isUser=false){const n=$('div','kc-msg'+(isUser?' kc-user':''));n.textContent=text;log.append(n);scroll();return n;}
 function link(parent,item){
  try{const u=new URL(item.url);if(u.protocol!=='https:'||!['gkimmulti-ui.github.io','play.google.com','apps.apple.com'].includes(u.hostname)||u.username||u.password)return;
   const a=$('a','',String(item.label||u.hostname));a.href=u.href;a.rel='noopener noreferrer';a.target='_blank';parent.append(a);}catch{}
 }
 function render(r,node){
  node.replaceChildren();const w=words(r.lang);node.append($('span','kc-mode',r.mode==='ai'?w.ai:w.faq),$('p','',String(r.message||w.unknown)));
  const cards=Array.isArray(r.cards)?r.cards.slice(0,8):[];
  for(const c of cards){const article=$('article','kc-card');article.append($('h3','',String(c.name||'')),$('p','kc-status',String(c.status||'')),$('p','',String(c.description||'')));const links=$('div','kc-links');for(const x of (c.links||[]).slice(0,3))link(links,x);article.append(links);node.append(article);}
  const links=$('div','kc-links');for(const x of (r.links||[]).slice(0,3))link(links,x);if(links.childElementCount)node.append(links);
  if(cards.length===1)lastApp=cards[0].slug;scroll();
 }
 function welcome(){log.replaceChildren();bubble(tr.welcome);const chips=$('div','kc-chips');for(const [i,s] of tr.chips.entries()){const b=$('button','kc-chip',s);b.type='button';b.addEventListener('click',()=>{if(i===0){input.focus();return;}ask(s);});chips.append(b);}log.append(chips);}
 welcome();
 async function fallback(q,l){try{if(!localData){const r=await fetch('/data/chat-catalog.json',{credentials:'omit',cache:'default'});if(!r.ok)throw Error();localData=safeCatalog(await r.json());}return responseFor(q,localData,l,null,'faq');}catch{return {mode:'faq',lang:l,message:words(l).unknown,cards:[],links:[{label:words(l).detail,url:BASE+'/'}]};}}
 async function ask(value){
  const raw=String(value).trim(),l=language(raw,hint.split('-')[0]);if(busy||!raw)return;
  if([...raw].length>240){bubble(words(l).input);return;}
  bubble(raw,true);input.value='';
  if(privateText(raw)){bubble(words(l).private);return;}
  let q=raw;
  if(lastApp&&/^(다운로드|링크|download|link|ダウンロード|下载|скачать|i-download)[?!. ]*$/iu.test(raw))q=lastApp+' '+raw;
  busy=true;send.disabled=true;clear.disabled=true;
  const waiting=bubble(words(l).thinking);
  const controller=new AbortController();activeController=controller;
  const timeout=setTimeout(()=>controller.abort(),9000);
  try{
   const r=await fetch(ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},credentials:'omit',referrerPolicy:'no-referrer',body:JSON.stringify({question:q,lang:l}),signal:controller.signal});
   if(!r.ok)throw Error('unavailable');const data=await r.json();if(!['ai','faq'].includes(data.mode)||typeof data.message!=='string')throw Error('invalid response');render(data,waiting);
  }catch{render(await fallback(q,l),waiting);}
  finally{clearTimeout(timeout);activeController=null;busy=false;send.disabled=false;clear.disabled=false;}
 }
 form.addEventListener('submit',e=>{e.preventDefault();ask(input.value);});
 input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();ask(input.value);}});
 clear.addEventListener('click',()=>{if(!busy){lastApp='';input.value='';welcome();}});
}
