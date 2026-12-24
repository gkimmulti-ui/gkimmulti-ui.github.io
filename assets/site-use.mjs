// Only fixed actions, public catalog keys and topics leave the browser automatically.
function optedOut(){
 try{return document.querySelector('meta[name="site-stats"]')?.content==='off'||/(?:^|;\s*)__Host-KennethNoStats=1(?:;|$)/.test(document.cookie)}
 catch{return true}
}
function enabled(){
 return typeof window!=='undefined'&&location.origin==='https://kennethapps.com'&&navigator.doNotTrack!=='1'&&!navigator.globalPrivacyControl&&window.doNotTrack!=='1'&&!optedOut();
}
async function send(kind,code,app='',shared){
 if(!enabled())return false;
 const body={kind,code,app};
 if(kind==='share')Object.assign(body,{text:shared,consent:true});
 if(kind==='action'&&['play','apple'].includes(code)&&shared)body.storeId=shared;
 try{
  const result=await fetch('/stats/record',{method:'POST',headers:{'Content-Type':'application/json','X-Site-Event':'2'},credentials:'same-origin',referrerPolicy:'no-referrer',keepalive:true,body:JSON.stringify(body)});
  return result.status===204;
 }catch{return false}
}
function topic(q,category,exact=false){
 const s=q.normalize('NFKC').toLowerCase();
 if(category==='social')return 'social';
 if(category==='troubleshoot'||category==='compare'||category==='alerts')return category;
 if(/환불|구독\s*취소|refund|cancel subscription|返金|退款/.test(s))return 'refund';
 if(/개인정보|권한|privacy|permission|プライバシー|隐私/.test(s))return 'privacy';
 if(/로그인|회원\s*탈퇴|계정|log ?in|sign ?in|account|ログイン|登录/.test(s))return 'account';
 if(/백업|데이터\s*복구|back[ -]?up|restore|バックアップ|备份/.test(s))return 'backup';
 if(/광고|no ads|ad.?free|remove ads|広告|广告/.test(s))return 'ads';
 if(/가격|무료|유료|얼마|결제|free|price|cost|無料|料金|免费|gratuit|gratis/.test(s))return 'price';
 if(/고객\s*센터|문의|연락처|support|contact|客服/.test(s))return 'contact';
 if(/업데이트|패치|변경\s*사항|새\s*소식|update|what.s new|アップデート|更新|actualiza|atualiza|mise à jour/.test(s))return 'update';
 if(/설치|다운로드|download|install|ダウンロード|下载|descarg|baixar/.test(s))return 'download';
 if(/새로\s*나온|신규\s*앱|새\s*앱|new apps?|新着|新应用/.test(s))return 'new';
 if(category==='guide'||category==='releases')return category;
 if(/아이폰|아이패드|아이오에스|iphone|ipad|\bios\b|app store/.test(s))return 'ios';
 if(/안드로이드|android|플레이스토어|google play/.test(s))return 'android';
 if(/아침|morning/.test(s))return 'morning';
 if(/점심|오후|noon|lunch/.test(s))return 'noon';
 if(/저녁|밤에|night|evening/.test(s))return 'night';
 if(exact)return 'app';
 return ['availability','recommend','unknown'].includes(category)?category:'unknown';
}
function recordQuestion(q,r,node,route){
 if(!enabled()||typeof q!=='string'||!q.trim())return;
 const code=topic(q,r.category,route?.exact);
 const card=r.cards?.length===1?r.cards[0]:null;
 const app=route?.app?.slug||(card&&['guide','troubleshoot','availability','app'].includes(code)?card.slug:'')||'';
 void send('question',code,app);
 if(code==='social'||!node)return;
 const ko=document.documentElement.lang.startsWith('ko');
 const button=document.createElement('button');
 button.className='kc-chip kc-share-question';button.type='button';
 button.textContent=ko?'이 질문을 운영자와 공유':'Share this question with the operator';
 button.addEventListener('click',async()=>{
  if(button.disabled||!enabled())return;
  const intro=ko?'아래 질문 한 건을 서비스 개선을 위해 운영자에게 공유할까요?\n질문 문구, 질문 주제, 관련 앱, 날짜·시간대와 접속 국가를 최대 30일간 보관합니다. 개인정보가 있으면 취소해 주세요.':'Share just this question with the operator to improve support?\nThe question, topic, related app, date, hour and network country are kept for up to 30 days. Cancel if it contains personal details.';
  if(!confirm(intro+'\n\n'+q))return;
  button.disabled=true;
  const ok=await send('share',code,app,q);
  button.textContent=ok?(ko?'질문 공유 완료':'Question shared'):(ko?'공유되지 않았습니다. 개인정보와 연결을 확인해 주세요.':'Not shared. Check for personal details or connection issues.');
  if(!ok)button.disabled=false;
 });
 node.append(button);
}
function clickInfo(el){
 if(!el)return;
 const a=el.closest('a[href]'),id=el.id;
 const slug=el.closest('.app-card')?.id?.replace(/^app-/,'')||document.body.dataset.app||'';
 if(el.matches('[data-save]'))return el.getAttribute('aria-pressed')==='true'?null:['action','bookmark',el.dataset.save];
 if(el.matches('[data-shot],.screen-link'))return ['action','screenshot',slug];
 if(el.matches('[data-slot]'))return ['menu',['morning','noon','night'][Number(el.dataset.slot)]];
 if(el.matches('[data-filter]'))return ['menu','category'];
 if(el.matches('[data-season]'))return ['menu','season'];
 if(el.matches('summary.news'))return el.parentElement.open?null:['action','release',el.parentElement.querySelector('a[href^="#app-"]')?.hash.slice(5)||''];
 if(id==='saved')return el.getAttribute('aria-expanded')==='true'?null:['menu','saved'];
 if(id==='all-news')return el.getAttribute('aria-expanded')==='true'?null:['menu','more'];
 if(id==='kenneth-idea-entry'||el.matches('.kc-idea-open'))return ['menu','idea'];
 if(!a)return;
 const url=new URL(a.href,location.href);
 if(url.protocol==='https:'&&url.hostname==='play.google.com'&&url.pathname==='/store/apps/details'){
  const pkg=url.searchParams.get('id')||'';
  if(/^[a-z][\w]*(?:\.[\w]+)+$/i.test(pkg)&&pkg.length<=160)return ['action','play','',pkg];
 }
 if(url.protocol==='https:'&&url.hostname==='apps.apple.com'){
  const apple=url.pathname.match(/\/id(\d{5,18})\/?$/)?.[1];
  if(apple)return ['action','apple','',apple];
 }
 if(url.origin!==location.origin)return;
 const path=url.pathname;
 if(path.startsWith('/support/'))return ['menu',url.searchParams.get('tab')==='inquiry'?'inquiry':'notice',path.split('/')[2]||''];
 if(path.startsWith('/upcoming/'))return ['menu',path.includes('alert')||url.hash.includes('alert')?'alert':'upcoming'];
 const found=path.match(/\/apps\/([a-z0-9_-]+)\/?$/i);
 if(found)return ['action','detail',found[1]];
 if(url.hash.startsWith('#app-'))return ['action','jump',url.hash.slice(5)];
 const target={'#ka':'home','#apps':'apps','#news':'news'}[url.hash];
 if(target)return ['menu',target];
}
if(enabled()){
 function observe(event){
  if(event.type==='auxclick'&&event.button!==1)return;
  try{
   const info=clickInfo(event.target.closest('a,button,summary'));
   if(info&&info[1]&&(event.type==='click'||['play','apple'].includes(info[1])))void send(...info);
  }catch{}
 }
 document.addEventListener('click',observe,true);
 document.addEventListener('auxclick',observe,true);
 document.addEventListener('change',event=>{
  const code={platform:'platform','app-search':'search','lang-picker':'language'}[event.target.id];
  if(code)void send('menu',code);
 },true);
}
export {topic,recordQuestion,clickInfo,send};
