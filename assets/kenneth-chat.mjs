import {platformCatalog,imageURL} from './store-feed.mjs?v=quarter1';
import {BASE,language,privateText,safeCatalog,words} from './kenneth-chat-core.mjs';
import {classify,enriched,cleanIdea,extra} from './kenneth-chat-plus.mjs';
import {socialReply,welcomeCopy} from './kenneth-chat-greeting.mjs';
import {chatLabels,routeQuestion,contextualAnswer} from './kenneth-chat-navigation.mjs';
// This preference never grants access and no site cookie goes to the chatbot.
function noMetrics(){
 try{return location.pathname.startsWith('/support/')||document.querySelector('meta[name="site-stats"]')?.content==='off'||navigator.doNotTrack==='1'||navigator.globalPrivacyControl===true||window.doNotTrack==='1'||/(?:^|;\s*)__Host-KennethNoStats=1(?:;|$)/.test(document.cookie)}
 catch{return true}
}
const usage=noMetrics()?Promise.resolve(null):import('./site-use.mjs?v=4').catch(()=>null);
const measure=fn=>{void usage.then(m=>m&&fn(m)).catch(()=>{})};
const API='https://kenneth-app-chat.kenneth-app-omk.workers.dev';
const $=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;};
const rawHint=(document.documentElement.dataset.locale||document.documentElement.lang||'en').split('-')[0],hint=rawHint==='tl'?'fil':rawHint,tr=words(hint),x=extra(hint);
if(document.getElementById('chat-host')&&!document.getElementById('kenneth-chat'))mount();
function mount(){
 const css=document.createElement('link');css.rel='stylesheet';css.href='/assets/kenneth-chat.css?v=24d';document.head.append(css);
 const panel=$('aside');panel.id='kenneth-chat';panel.setAttribute('aria-label',tr.title);
 const head=$('div','kc-head'),brand=$('span','kc-brand','k'),heading=$('div','kc-heading'),title=$('h2','',tr.title);title.id='kenneth-chat-title';brand.setAttribute('aria-hidden','true');heading.append(title,$('p','',tr.sub));
 const toggle=$('button','kc-toggle');toggle.type='button';toggle.setAttribute('aria-controls','kc-body');head.append(brand,heading,toggle);
 const body=$('div','kc-body');body.id='kc-body';const tools=$('div','kc-tools'),clear=$('button','kc-clear',tr.clear),ideaButton=$('button','kc-clear kc-idea-open',x.ideas);clear.type=ideaButton.type='button';tools.append(ideaButton,clear);
 const log=$('div','kc-log');log.setAttribute('role','log');log.setAttribute('aria-live','polite');log.setAttribute('aria-relevant','additions');
 const bottom=$('div','kc-bottom'),form=document.getElementById('ask-kenneth');
 const localized={ko:['챗봇 · 건의사항','케네스에게 질문하기','보내기','대화 닫기'],en:['Chat & feedback','Ask Kenneth','Send','Close chat'],ja:['チャット・ご意見','Kenneth に質問','送信','閉じる'],zh:['聊天与建议','向 Kenneth 提问','发送','关闭对话'],ru:['Чат и отзывы','Спросить Kenneth','Отправить','Закрыть чат'],fil:['Chat at suhestiyon','Magtanong kay Kenneth','Ipadala','Isara'],hi:['चैट और सुझाव','Kenneth से पूछें','भेजें','बंद करें'],es:['Chat y sugerencias','Pregunta a Kenneth','Enviar','Cerrar chat'],pt:['Chat e sugestões','Pergunte a Kenneth','Enviar','Fechar chat'],fr:['Chat et suggestions','Demander à Kenneth','Envoyer','Fermer le chat'],de:['Chat und Feedback','Kenneth fragen','Senden','Chat schließen'],id:['Chat dan saran','Tanya Kenneth','Kirim','Tutup chat']};
 const ui=localized[hint]||localized.en, launcher=$('button','kc-launcher'), launchText=$('span','kc-launch-label',ui[0]);
 launcher.type='button';launcher.setAttribute('aria-controls','kenneth-chat');launcher.setAttribute('aria-label',ui[0]);launcher.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20 11.5a8 8 0 0 1-8.5 8H8l-4 2v-5a8 8 0 1 1 16-5Z" stroke-linejoin="round"/><path d="M8 11h8M8 14h5" stroke-linecap="round"/></svg>';launcher.append(launchText);
 const dockForm=$('form','kc-form'),dockInput=$('textarea','kc-input'),dockSend=$('button','kc-send',ui[2]);dockInput.rows=1;dockInput.maxLength=240;dockInput.placeholder=ui[1];dockInput.setAttribute('aria-label',ui[1]);dockSend.type='submit';dockForm.append(dockInput,dockSend);bottom.append(dockForm);const input=form?.querySelector('input')||dockInput,send=form?.querySelector('button')||dockSend;
  const privacy=$('p','kc-privacy',tr.privacy+' '+x.analytics+' '),privacyLink=$('a','', 'Privacy / 개인정보');privacyLink.href='/chat-privacy.html';privacyLink.rel='noopener noreferrer';privacyLink.target='_blank';privacy.append(privacyLink);bottom.append(privacy);body.append(tools,log,bottom);panel.append(head,body);document.getElementById('chat-host').append(panel,launcher);
 const desktop=matchMedia('(min-width:1050px)');let manual=false,open=false,busy=false,localData=null,localGuides=null,lastApp='',ideaBox=null,ideaSending=false;
 function setOpen(v){if(v&&!open)measure(m=>m.send('menu','chat'));open=v;panel.dataset.open=String(v);toggle.textContent='×';toggle.setAttribute('aria-expanded',String(v));toggle.setAttribute('aria-label',ui[3]);panel.hidden=!v;launcher.hidden=v;launcher.setAttribute('aria-expanded',String(v));input.setAttribute('aria-expanded',String(v));}
 setOpen(open);launcher.addEventListener('click',()=>{manual=true;setOpen(true);dockInput.focus({preventScroll:true});});toggle.addEventListener('click',()=>{manual=true;setOpen(false);launcher.focus({preventScroll:true});});
 document.querySelectorAll('#ka [data-q]').forEach(b=>b.addEventListener('click',()=>ask(b.textContent.trim())));
 panel.addEventListener('keydown',e=>{if(e.key==='Escape'){setOpen(false);launcher.focus({preventScroll:true});}});
  function scroll(){log.scrollTop=log.scrollHeight;}
 function bubble(text,isUser=false){const n=$('div','kc-msg'+(isUser?' kc-user':''));n.textContent=text;log.append(n);scroll();return n;}
 function eventClick(slug,kind){if(noMetrics())return;fetch(API+'/event',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'omit',referrerPolicy:'no-referrer',keepalive:true,body:JSON.stringify({slug,kind})}).catch(()=>{});}
 function link(parent,item,slug='site',category=''){
  try{const u=new URL(item.url);if(u.protocol!=='https:'||!['gkimmulti-ui.github.io','kennethapps.com','play.google.com','apps.apple.com'].includes(u.hostname)||u.username||u.password)return;
   const a=$('a','',String(item.label||u.hostname));a.href=u.hostname==='gkimmulti-ui.github.io'||u.hostname==='kennethapps.com'?u.pathname+u.search+u.hash:u.href;a.rel='noopener noreferrer';
   const kind=u.hostname==='play.google.com'?'play':u.hostname==='apps.apple.com'?'apple':slug==='site'?(category==='alerts'?'alerts':'upcoming'):'detail';
   a.addEventListener('click',()=>eventClick(slug,kind));parent.append(a);}catch{}
 }
 let feedbackCapability;
 function canRate(){return feedbackCapability??=fetch(API+'/health',{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(4000)}).then(async response=>response.ok&&(await response.json()).answerFeedback===true).catch(()=>false);}
 async function answerFeedback(parent,r){
  if(noMetrics()||!await canRate()||!parent.isConnected)return;
  const labels=chatLabels(r.lang),group=$('div','kc-chips kc-feedback');
  const status=$('span','kc-feedback-status');status.setAttribute('role','status');
  const allowed=['recommend','compare','guide','troubleshoot','releases','alerts','unknown','availability'];
  const category=allowed.includes(r.category)?r.category:'unknown';
  const buttons=[['answer_helpful',labels[5]],['answer_unhelpful',labels[6]]].map(([kind,label])=>{
   const b=$('button','kc-chip',label);b.type='button';
   b.addEventListener('click',async()=>{
    if(noMetrics()){group.remove();return}
    for(const option of buttons)option.disabled=true;status.textContent='';
    try{
     const res=await fetch(API+'/event',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'omit',referrerPolicy:'no-referrer',keepalive:true,body:JSON.stringify({kind,category})});
     if(!res.ok)throw Error('feedback');
     status.textContent=labels[7];measure(m=>m.send('feedback',kind==='answer_helpful'?'yes':'no'));
    }catch{status.textContent=labels[8];for(const option of buttons)option.disabled=false;}
   });
   return b;
  });
  group.append(...buttons,status);parent.append(group);
  if(parent===log.lastElementChild&&!r.cards?.length)scroll();
 }
 function list(parent,label,items,ordered=false){if(!Array.isArray(items)||!items.length)return;parent.append($('p','kc-section-label',label));const list=$(ordered?'ol':'ul','kc-steps');for(const item of items.slice(0,4))list.append($('li','',String(item)));parent.append(list);}
 function purposeChips(l){const T=extra(l),b=$('div','kc-purpose');b.append($('p','kc-section-label',T.purpose));const chips=$('div','kc-chips');for(const p of T.purposes){const c=$('button','kc-chip',p);c.type='button';c.addEventListener('click',()=>ask(T.purposePrompt+p));chips.append(c);}b.append(chips);return b;}
 function render(r,node){
  node.replaceChildren();const w=words(r.lang),T=extra(r.lang);node.append($('span','kc-mode',r.mode==='ai'?w.ai:w.faq),$('p','',String(r.message||w.unknown)));
  const cards=Array.isArray(r.cards)?r.cards.slice(0,8):[],holder=$('div',r.comparison?'kc-compare':'kc-card-stack');
  for(const c of cards){
   const article=$('article','kc-card');article.append($('h3','',String(c.name||'')),$('p','kc-status',String(c.status||'')),$('p','',String(c.description||'')));
   if(Array.isArray(c.screenshots)){
    const strip=$('div','kc-screenshots');
    for(const url of c.screenshots.filter(imageURL).slice(0,5)){
     const img=$('img');img.loading='lazy';img.src=url;img.alt=c.name;img.referrerPolicy='no-referrer';strip.append(img);
    }
    article.append(strip);
   }
   list(article,T.steps,c.steps,true);list(article,T.limit,c.limits);
   if(c.releasedOn)article.append($('p','kc-section-label',T.date+': '+c.releasedOn));
   if(c.version)article.append($('p','kc-version',String(c.version)));
   const links=$('div','kc-links');for(const z of (c.links||[]).slice(0,3))link(links,z,c.slug,r.category);article.append(links);holder.append(article);
  }
  if(cards.length)node.append(holder);
  const links=$('div','kc-links');for(const z of (r.links||[]).slice(0,3))link(links,z,'site',r.category);if(links.childElementCount)node.append(links);
  if(r.purpose)node.append(purposeChips(r.lang));if(cards.length===1)lastApp=cards[0].slug;else if(cards.length>1)lastApp='';answerFeedback(node,r);scroll();
  if(cards.length){log.scrollTop+=node.getBoundingClientRect().top-log.getBoundingClientRect().top-10;}
  /* The dock remains in the viewport; never move the underlying page. */
 }
 function prompt(prefix){setOpen(true);dockInput.value=prefix;dockInput.focus({preventScroll:true});}
 function welcome(){
  log.replaceChildren();ideaBox=null;bubble(welcomeCopy(hint));log.append(purposeChips(hint));const tools=$('div','kc-chips');
  const actions=[[x.compare,()=>prompt(x.comparePrompt)],[x.guide,()=>prompt(x.guidePrompt)],[x.trouble,()=>prompt(x.troublePrompt)],[x.releases,()=>ask(x.releasePrompt)],[tr.chips[1],()=>ask(tr.chips[1])],[tr.chips[2],()=>ask(tr.chips[2])],[x.ideas,()=>showIdea()]];
  for(const [label,fn] of actions){const b=$('button','kc-chip',label);b.type='button';b.addEventListener('click',fn);tools.append(b);}log.append(tools);log.scrollTop=0;
 }
 async function getCatalog(){if(!localData){const r=await fetch('/data/chat-catalog.json?v=20261213-v3',{credentials:'omit',cache:'default'});if(!r.ok)throw Error();localData=safeCatalog(await r.json());}return window.kennethStores?.(localData)||localData;}
 async function getGuides(){if(!localGuides){const r=await fetch('/data/chat-guides.json',{credentials:'omit',cache:'default'});if(!r.ok)throw Error();const d=await r.json();if(d?.schema!==1||!d.apps)throw Error();localGuides=d;}return localGuides;}
 welcome();
 async function fallback(q,l){
  try{const d=await getCatalog(),g=['guide','troubleshoot','releases'].includes(classify(q))?await getGuides().catch(()=>({apps:{}})):{apps:{}};return enriched(q,classify(q)==='recommend'?platformCatalog(d,q):d,g,l,null,'faq');}
  catch{return {mode:'faq',lang:l,message:words(l).unknown,cards:[],links:[{label:words(l).detail,url:BASE+'/'}],category:'unknown'};}
 }
 async function ask(value){
  setOpen(true);
  const raw=String(value).trim(),l=language(raw,hint);if(busy||!raw)return;if([...raw].length>240){bubble(words(l).input);return;}
  input.value='';dockInput.value='';if(privateText(raw)){bubble(words(l).private);return;}
  bubble(raw,true);const social=socialReply(raw,l);if(social){bubble(social);measure(m=>m.recordQuestion(raw,{category:'social'}));return;}const q=raw;
  busy=true;send.disabled=dockSend.disabled=true;clear.disabled=true;
  const waiting=bubble(words(l).thinking),controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),9000);
  const show=(r,route)=>{render(r,waiting);measure(m=>m.recordQuestion(q,r,waiting,route))};
  try{
   const result=window.kennethAnswer?.(q,l,lastApp);if(result){show(result);return;}
   const catalog=await getCatalog().catch(()=>null);
   const route=catalog&&routeQuestion(q,catalog,lastApp);
   if(route){
    const guides=route.availability||route.exact?{}:await getGuides().catch(()=>({}));
    show(contextualAnswer(route,catalog,guides,l),route);return;
   }
   const r=await fetch(API+'/ask',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'omit',referrerPolicy:'no-referrer',body:JSON.stringify({question:q,lang:l,...(noMetrics()?{metrics:false}:{})}),signal:controller.signal});
   if(!r.ok)throw Error('unavailable');const data=await r.json();if(!['ai','faq'].includes(data.mode)||typeof data.message!=='string')throw Error('invalid response');show(data);
  }catch{show(await fallback(q,l));}
  finally{clearTimeout(timeout);busy=false;send.disabled=dockSend.disabled=false;clear.disabled=ideaSending;}
 }
 async function showIdea(){
  manual=true;setOpen(true);
  if(ideaBox){ideaBox.querySelector('textarea')?.focus({preventScroll:true});ideaBox.scrollIntoView({block:'nearest'});return;}
  const T=x,n=$('div','kc-msg kc-idea');ideaBox=n;n.append($('h3','',T.ideaTitle));const f=$('form','kc-idea-form');
  f.noValidate=true;
  const website=$('input');website.type='text';website.name='website';website.autocomplete='off';website.hidden=true;website.tabIndex=-1;website.setAttribute('aria-hidden','true');website.style.display='none';f.append(website);
  const label=(name,control)=>{const l=$('label','kc-field');l.append($('span','',name),control);return l;};
  const kind=$('select');for(const [v,name] of [['feature',T.feature],['new-app',T.newApp]]){const option=$('option','',name);option.value=v;kind.append(option);}
  const app=$('select'),empty=$('option','',T.none);empty.value='';app.append(empty);
  const draft=$('textarea');draft.rows=4;draft.maxLength=400;draft.minLength=20;draft.placeholder=T.ideaPlaceholder;draft.setAttribute('aria-label',T.ideaPlaceholder);draft.required=true;
  const help=$('p','kc-idea-count');help.id='kc-idea-count';draft.setAttribute('aria-describedby',help.id+' kc-idea-status');
  const consent=$('input');consent.type='checkbox';consent.required=true;const consentLabel=$('label','kc-consent');consentLabel.append(consent,$('span','',T.consent));
  const actions=$('div','kc-idea-actions'),submit=$('button','kc-send',T.submit),cancel=$('button','kc-chip',T.cancel);submit.type='submit';cancel.type='button';actions.append(submit,cancel);
  const status=$('p','kc-idea-status');status.id='kc-idea-status';status.setAttribute('role','status');
  f.append(label(T.ideaType,kind),label(T.app,app),label(T.ideaPlaceholder,draft),help,consentLabel,actions,status);n.append(f);log.append(n);scroll();
  let data={apps:[]},sending=false;
  const candidate=(agree=consent.checked)=>cleanIdea({kind:kind.value,appSlug:app.value,text:draft.value,consent:agree},data);
  const count=()=>[...draft.value.normalize('NFKC').replace(/[\u0000-\u001f\u007f]/gu,' ').replace(/\s+/g,' ').trim()].length;
  const detail={
   ko:['제안을 20자 이상 적어 주세요.','검토용 저장에 동의해 주세요.','지금은 요청이 많아요. 잠시 후 다시 눌러 주세요. 작성 내용은 남겨뒀어요.'],
   en:['Enter at least 20 characters.','Agree to save the idea for review.','Too many requests. Wait a moment and try again. Your draft is still here.']
  }[hint];
  function validate(clearError=false){
   const n=count(),problem=n<20?(detail?.[0]||T.ideaPlaceholder):!consent.checked?(detail?.[1]||T.consent):!candidate()?T.ideaBad:'';help.textContent=n+' / 400'+(problem?' · '+problem:'');
   if(clearError&&!sending)status.textContent='';
   submit.disabled=sending||!candidate();
   return !submit.disabled;
  }
  for(const el of [kind,app,draft,consent]){el.addEventListener('input',()=>validate(true));el.addEventListener('change',()=>validate(true));}
  draft.addEventListener('compositionend',()=>validate(true));validate();
  cancel.addEventListener('click',()=>{if(sending)return;n.remove();ideaBox=null;ideaButton.focus({preventScroll:true});});
  f.addEventListener('submit',async event=>{
   event.preventDefault();if(sending)return;
   const proposal=candidate();
   if(!proposal){status.textContent=count()<20?(detail?.[0]||T.ideaPlaceholder):!consent.checked?(detail?.[1]||T.consent):T.ideaBad;(consent.checked||count()<20?draft:consent).focus();validate();return;}
   sending=ideaSending=true;clear.disabled=true;for(const el of [kind,app,draft,consent,cancel])el.disabled=true;
   validate();status.textContent=tr.thinking;
   const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),12000);
   try{
    const response=await fetch(API+'/idea',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'omit',referrerPolicy:'no-referrer',body:JSON.stringify({...proposal,consent:true,website:website.value,...(noMetrics()?{metrics:false}:{})}),signal:controller.signal});
    if(response.status===409){status.textContent=hint==='ko'?'24시간 이내에 같은 제안이 접수됐습니다. 추가 의견이 있다면 내용을 수정해 주세요.':'This suggestion was already received in the last 24 hours.';return;}
    if(response.status===429){status.textContent=detail?.[2]||T.ideaUnavailable;return;}
    if(response.status===400){status.textContent=T.ideaBad;return;}
    if(!response.ok||!(await response.json()).ok)throw Error('unavailable');
    n.replaceChildren($('p','',T.submitted));n.setAttribute('role','status');ideaBox=null;
   }catch{status.textContent=T.ideaUnavailable;}
   finally{clearTimeout(timeout);sending=ideaSending=false;clear.disabled=busy;for(const el of [kind,app,draft,consent,cancel])el.disabled=false;if(ideaBox===n)validate();scroll();}
  });
  void getCatalog().then(catalog=>{if(ideaBox!==n)return;data=catalog;for(const a of data.apps){const option=$('option','',a.name?.[hint]||a.name?.en||a.slug);option.value=a.slug;app.append(option);}validate();}).catch(()=>{});
  draft.focus({preventScroll:true});n.scrollIntoView({block:'nearest'});
 }
 document.getElementById('kenneth-idea-entry')?.addEventListener('click',event=>{event.preventDefault();void showIdea();});
 const openLinkedIdea=()=>{if(location.hash==='#kenneth-chat')void showIdea();else if(location.hash==='#kenneth-chat-open'){setOpen(true);dockInput.focus({preventScroll:true});}};
 window.addEventListener('hashchange',openLinkedIdea);openLinkedIdea();
 ideaButton.addEventListener('click',showIdea);
 form?.addEventListener('submit',e=>{e.preventDefault();ask(input.value);});
 dockForm.addEventListener('submit',e=>{e.preventDefault();ask(dockInput.value);});
 dockInput.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();ask(dockInput.value);}});
 if(form)input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();ask(input.value);}});
 clear.addEventListener('click',()=>{if(!busy&&!ideaSending){lastApp='';input.value=dockInput.value='';welcome();}});
}
