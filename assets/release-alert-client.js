/* Public Web Push UI. The Worker controls availability. */
(()=>{
'use strict';
const base='https://kenneth-release-alerts.kenneth-app-omk.workers.dev';
const translations={
ko:['출시 알림 받기','알림 신청 취소','이 앱의 Google Play 공개 출시 알림을 한 번 받습니다. 브라우저 알림 허용이 필요하며 언제든 취소할 수 있습니다.','이 환경에서는 웹 알림을 사용할 수 없습니다.','알림 설정에 실패했습니다. 다시 시도해 주세요.','알림 신청 완료','알림 신청 취소 완료','Google Play 다운로드','App Store 다운로드'],
en:['Notify me on release','Cancel alert','Receive one alert when this app is publicly available on Google Play. Browser notification permission is required; cancel anytime.','Web notifications are not supported in this environment.','Could not update your alert. Try again.','Alert subscribed','Alert canceled','Download on Google Play','Download on App Store'],
ja:['公開通知を受け取る','通知を解除','Google Play で一般公開されたとき、一度だけ通知します。ブラウザの通知許可が必要で、いつでも解除できます。','この環境はウェブ通知に対応していません。','通知設定に失敗しました。再試行してください。','通知を登録しました','通知を解除しました','Google Play でダウンロード','App Store でダウンロード'],
'zh-CN':['订阅发布提醒','取消提醒','应用在 Google Play 正式公开时提醒一次。需要浏览器通知权限，可随时取消。','当前环境不支持网页通知。','无法更新提醒，请重试。','已订阅提醒','已取消提醒','在 Google Play 下载','在 App Store 下载'],
ru:['Уведомить о выпуске','Отменить уведомление','Одно уведомление о публичном выпуске в Google Play. Требуется разрешение браузера; отменить можно в любое время.','Веб-уведомления не поддерживаются в этой среде.','Не удалось изменить уведомление. Повторите попытку.','Подписка оформлена','Подписка отменена','Скачать в Google Play','Скачать в App Store'],
fil:['Abisuhan ako sa release','Kanselahin ang abiso','Isang abiso kapag pampublikong available sa Google Play. Kailangan ang pahintulot sa browser; puwedeng kanselahin anumang oras.','Hindi suportado ang web notifications dito.','Hindi na-update ang abiso. Subukan ulit.','Naka-subscribe ang abiso','Nakansela ang abiso','I-download sa Google Play','I-download sa App Store']};
const availability={
 ko:['지금은 새 출시 알림을 받지 않습니다. 기존 신청은 이 브라우저에서 취소할 수 있습니다.','브라우저 알림 권한이 필요합니다. 설정에서 허용한 뒤 다시 시도해 주세요.','출시 알림 상태를 확인하지 못했습니다. 새로고침 후 다시 시도해 주세요.','이 브라우저에서 신청을 취소할 수 있도록 브라우저 저장을 허용해 주세요.'],
 en:['New release alerts are currently off. Existing alerts can be canceled in this browser.','Allow notifications in browser settings, then try again.','Could not check alert availability. Reload and try again.','Allow browser storage so you can cancel alerts from this browser.'],
 ja:['現在、新規の公開通知は受け付けていません。登録済みの通知はこのブラウザで解除できます。','ブラウザの設定で通知を許可してから再試行してください。','通知の利用状況を確認できませんでした。ページを再読み込みしてください。','このブラウザで通知を解除できるよう、ブラウザの保存を許可してください。'],
 'zh-CN':['暂不接受新的发布提醒订阅，已有订阅仍可在此浏览器取消。','请在浏览器设置中允许通知后重试。','无法确认提醒是否可用，请刷新页面后重试。','请允许浏览器存储，以便之后能在此浏览器取消提醒。'],
 ru:['Новые подписки пока отключены. Действующие подписки можно отменить в этом браузере.','Разрешите уведомления в настройках браузера и повторите попытку.','Не удалось проверить доступность уведомлений. Обновите страницу.','Разрешите браузеру сохранять данные, чтобы здесь можно было отменить подписку.'],
 fil:['Hindi tumatanggap ng bagong abiso ngayon. Puwedeng kanselahin dito ang kasalukuyang abiso.','Payagan ang notifications sa settings ng browser at subukan ulit.','Hindi masuri kung magagamit ang mga abiso. I-reload ang page at subukan ulit.','Payagan ang browser storage para makansela rito ang mga abiso.']
};
const copy=()=>translations[document.documentElement.lang]||translations.en;
const info=()=>availability[document.documentElement.lang]||availability.en;
const select=document.getElementById('language');
const note=document.getElementById('note');
const cards=[...document.querySelectorAll('.coming-card:not([data-local-interest])')];
const modal=document.getElementById('interest-dialog');
const androidOnlyApps=new Set(['pairbrief','norisnightmart','veilraid','tidepiko','mewveranda','boomhillcleanup','deartomo']);
const modalApps=new Set(['christ-miles','wearsays','pausepip','questmio',...androidOnlyApps]);
const apps=new Set([...cards.map(card=>card.dataset.app),...modalApps,'bdayori']);
const alertCopy={ko:['출시 알림 받기','선택한 플랫폼 정식 출시 시 브라우저 알림 1회. 동의 시 푸시 주소·암호화 키·취소 토큰 해시와 앱/플랫폼/언어를 저장하고 신청은 180일 유효합니다(만료 기록은 운영 정리 시 삭제). 이메일은 받지 않습니다. 언제든 취소할 수 있습니다. 공식 스토어 예약은 아닙니다.','iPhone 자체에서 받으려면 iOS 16.4 이상: Safari 공유 → 홈 화면에 추가 → 홈 화면에서 열기 → 알림 신청. 지원 브라우저에서는 다른 기기로 알림을 받을 수도 있습니다.','알림 개인정보 안내'],en:['Release notification','One browser notification after public release on the chosen platform. With consent, the push endpoint, encryption keys, cancellation token hash and app/platform/language are stored; registration is active for 180 days and expired records are removed during maintenance. No email is collected. Cancel anytime. Not official store pre-order.','To receive alerts on iPhone itself: iOS 16.4+; Safari Share → Add to Home Screen → open from Home Screen → request alerts. A supported browser on another device can also receive alerts.','Alert privacy notice'],ja:['リリース通知','選択したプラットフォームで正式公開後、ブラウザ通知を1回送信します。同意によりプッシュ先・暗号鍵・取消トークンのハッシュ・アプリ/プラットフォーム/言語を保存します。登録は180日有効で、期限切れは整理時に削除します。メール取得なし。いつでも取消可能。ストアの公式予約ではありません。','iPhoneで受信するにはiOS 16.4以上。Safariの共有 → ホーム画面に追加 → ホーム画面から開く → 通知を申し込む。他の対応ブラウザでも受信できます。','通知のプライバシー'], 'zh-CN':['发布通知','所选平台正式发布后发送一次浏览器通知。经同意，保存推送地址、加密密钥、取消令牌的哈希和应用/平台/语言，注册有效期180天，过期记录在维护时删除，不收集邮箱。随时取消。不是商店官方预约。','在iPhone接收需iOS 16.4以上：Safari分享 → 添加到主屏幕 → 从主屏幕打开 → 申请通知。也可在其他设备的受支持浏览器接收。','通知隐私说明'],ru:['Уведомление о выпуске','Одно уведомление браузера после публичного выпуска на выбранной платформе. С вашего согласия хранятся адрес push, ключи шифрования, хеш токена отмены и приложение/платформа/язык. Регистрация действует 180 дней, просроченные записи удаляются при обслуживании. Электронная почта не собирается. Отмена в любое время. Это не предзаказ магазина.','Для получения на iPhone нужны iOS 16.4+, Safari → Поделиться → На экран «Домой» → открыть с экрана «Домой» → запросить уведомления. Получать их можно и в другом поддерживаемом браузере.','Конфиденциальность уведомлений'],fil:['Abiso sa release','Isang notification sa browser pagkatapos ng public release sa piniling platform. Sa pahintulot mo, iniimbak ang push address, encryption keys, hash ng cancellation token, app/platform/wika; aktibo sa loob ng 180 araw at inaalis ang expired records sa maintenance; walang kinokolektang email. Kanselahin anumang oras. Hindi opisyal na store pre-order.','Para makatanggap sa iPhone: iOS 16.4+; Safari Share → Add to Home Screen → buksan mula sa Home Screen → humiling ng abiso. Maaari ring gumamit ng ibang suportadong browser.','Privacy ng abiso']};
Object.assign(alertCopy,{"hi":["रिलीज़ सूचना","चुने हुए प्लेटफ़ॉर्म पर सार्वजनिक रिलीज़ के बाद एक ब्राउज़र सूचना। सहमति पर पुश पता, एन्क्रिप्शन कुंजियाँ, रद्द करने के टोकन का हैश और ऐप/प्लेटफ़ॉर्म/भाषा सहेजे जाते हैं। पंजीकरण 180 दिन वैध है; समाप्त रिकॉर्ड रखरखाव में हटाए जाते हैं। ईमेल नहीं लिया जाता। कभी भी रद्द करें। यह आधिकारिक स्टोर पूर्व-पंजीकरण नहीं है। सूचना अंग्रेज़ी में आएगी।","","सूचना गोपनीयता (अंग्रेज़ी)"],"es":["Aviso de lanzamiento","Una notificación del navegador tras el lanzamiento público en la plataforma elegida. Con consentimiento se guardan la dirección push, las claves de cifrado, el hash del token de cancelación y app/plataforma/idioma durante 180 días; los registros caducados se eliminan en mantenimiento. No recogemos correo electrónico. Cancela cuando quieras. No es prerregistro oficial. El aviso se enviará en inglés.","","Privacidad de avisos (inglés)"],"pt":["Aviso de lançamento","Uma notificação do navegador após lançamento público na plataforma escolhida. Com consentimento, armazenamos o endereço push, chaves de criptografia, hash do token de cancelamento e app/plataforma/idioma por 180 dias; registros expirados são removidos na manutenção. Não coletamos e-mail. Cancele quando quiser. Não é pré-registro oficial. O aviso será em inglês.","","Privacidade de avisos (inglês)"],"fr":["Alerte de sortie","Une notification du navigateur après publication sur la plateforme choisie. Avec votre accord, l’adresse push, les clés de chiffrement, l’empreinte du jeton d’annulation et app/plateforme/langue sont conservés pour une inscription de 180 jours ; les enregistrements expirés sont supprimés en maintenance. Aucun e-mail collecté. Annulation à tout moment. Pas une préinscription officielle. L’alerte sera en anglais.","","Confidentialité des alertes (anglais)"],"de":["Release-Benachrichtigung","Eine Browserbenachrichtigung nach öffentlicher Veröffentlichung auf der gewählten Plattform. Bei Einwilligung werden Push-Adresse, Verschlüsselungsschlüssel, Hash des Kündigungstokens und App/Plattform/Sprache für eine 180-tägige Anmeldung gespeichert; abgelaufene Datensätze werden bei Wartung gelöscht. Keine E-Mail-Erfassung. Jederzeit kündbar. Keine offizielle Vorregistrierung. Die Benachrichtigung erfolgt auf Englisch.","","Datenschutz für Hinweise (Englisch)"],"id":["Notifikasi rilis","Satu notifikasi browser setelah rilis publik di platform terpilih. Dengan persetujuan, alamat push, kunci enkripsi, hash token pembatalan dan aplikasi/platform/bahasa disimpan untuk pendaftaran 180 hari; catatan kedaluwarsa dihapus saat pemeliharaan. Tidak mengumpulkan email. Batalkan kapan saja. Bukan prapendaftaran resmi. Notifikasi dikirim dalam bahasa Inggris.","","Privasi notifikasi (Inggris)"]});
const extraLabels={"hi":["रिलीज़ सूचना","रद्द करें"],"es":["Avisarme","Cancelar aviso"],"pt":["Avise-me","Cancelar aviso"],"fr":["M’avertir","Annuler l’alerte"],"de":["Benachrichtigen","Hinweis abbestellen"],"id":["Beri tahu saya","Batalkan notifikasi"]};
for(const [lang,words] of Object.entries(extraLabels)){translations[lang]=[...translations.en];translations[lang][0]=words[0];translations[lang][1]=words[1];}
const alertLang=()=>['ko','en','ja','zh-CN','ru','fil'].includes(document.documentElement.lang)?document.documentElement.lang:'en';
const stateKey='kenneth.release.alerts.v1';
const pending=new Set();
const serialize=fn=>navigator.locks?.request?navigator.locks.request('kenneth-release-alert-change',fn):fn();
let config=null,releases=[{"app":"wearsays","platform":"android","store_url":"https://play.google.com/store/apps/details?id=com.kennethapp.wearsays"},{"app":"pausepip","platform":"android","store_url":"https://play.google.com/store/apps/details?id=com.kennethapp.pausepip"},{"app":"questmio","platform":"android","store_url":"https://play.google.com/store/apps/details?id=com.kennethapp.questmio"},{app:"christ-miles",platform:"android",store_url:"https://play.google.com/store/apps/details?id=com.kennethapp.christmiles"},{app:"bdayori",platform:"android",store_url:"https://play.google.com/store/apps/details?id=com.kennethapp.bdayori"}],availabilityKnown=false,configFailed=false,pushSetup=null;
let statusMessage=null;
const read=()=>{
 try{
  const v=JSON.parse(localStorage.getItem(stateKey)||'null');
  if(/^[A-Za-z0-9_-]{43}$/.test(v?.token||'')&&Array.isArray(v.apps))return {token:v.token,apps:[...new Set(v.apps.filter(s=>typeof s==='string'&&/^[a-z0-9-]+:(android|ios)$/.test(s)))]};
 }catch{}
 return {token:'',apps:[]};
};
let memory=read();
function current(){
 const v=read();
 if(v.token)memory=v;
 return memory;
}
function store(v){
 memory=v;
 try{localStorage.setItem(stateKey,JSON.stringify(v));return read().token===v.token}catch{return false}
}
function b64(bytes){return btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function decode(s){const v=atob(s.replace(/-/g,'+').replace(/_/g,'/')+'='.repeat((4-s.length%4)%4));return Uint8Array.from(v,c=>c.charCodeAt(0))}
const supported=()=>window.isSecureContext&&'serviceWorker'in navigator&&'PushManager'in window&&'Notification'in window&&'crypto'in window;
function usableKey(s){
 if(typeof s!=='string'||!/^[A-Za-z0-9_-]{87}$/.test(s))return false;
 try{const k=decode(s);return k.length===65&&k[0]===4}catch{return false}
}
const enabled=()=>supported()&&config?.enabled===true&&usableKey(config.publicKey);
async function api(path,data){
 const ctrl=new AbortController();
 const timeout=setTimeout(()=>ctrl.abort(),10000);
 try{
  const url=new URL(path,base);
  const opt={method:data?'POST':'GET',headers:data?{'Content-Type':'application/json'}:{},credentials:'omit',cache:'no-store',redirect:'error',signal:ctrl.signal,...(data?{body:JSON.stringify(data)}:{})};
  const response=await fetch(url,opt);
  if(!response.ok)throw new Error('unavailable');
  return await response.json();
 }finally{clearTimeout(timeout)}
}
function urlFor(value,platform,app){
 try{
  const u=new URL(value);
  if(u.protocol!=='https:'||u.username||u.password||u.port||u.hash)return null;
  if(platform==='android'&&u.hostname==='play.google.com'&&u.pathname==='/store/apps/details'&&u.searchParams.get('id')===(app==='christ-miles'?'com.kennethapp.christmiles':'com.kennethapp.'+app)&&u.searchParams.getAll('id').length===1)return 'https://play.google.com/store/apps/details?id='+u.searchParams.get('id');
  if(platform==='ios'&&u.hostname==='apps.apple.com'&&/^\/[a-z]{2}\/app\/(?:[a-zA-Z0-9_%.-]+\/)?id[0-9]+$/.test(u.pathname))return u.origin+u.pathname;
 }catch{}
 return null;
}
function release(r){
 if(!r||!apps.has(r.app)||!urlFor(r.store_url,r.platform,r.app))return;
 const i=releases.findIndex(x=>x.app===r.app&&x.platform===r.platform);
 if(i>=0)releases[i]=r;else releases.push(r);
}
function renderModal(t,i,v){
 const app=modal?.dataset.alertApp;if(!modalApps.has(app))return;
 const a=alertCopy[document.documentElement.lang]||alertCopy.en;
 document.getElementById('interest-alert-heading').textContent=a[0];
 document.getElementById('interest-alert-disclosure').textContent=a[1];
 const iosGuide=document.getElementById('interest-alert-ios-guide');
 iosGuide.textContent=a[2];
 iosGuide.hidden=androidOnlyApps.has(app);
 const privacy=document.getElementById('interest-alert-privacy');privacy.textContent=a[3];privacy.href='/upcoming/alert-privacy.html#'+encodeURIComponent(alertLang());
 const msg=document.getElementById('interest-alert-status');
 msg.textContent=statusMessage?(statusMessage[0]==='info'?i:t)[statusMessage[1]]:configFailed?i[2]:availabilityKnown&&config?.enabled!==true?i[0]:availabilityKnown&&!supported()?t[3]:'';
 for(const btn of modal.querySelectorAll('[data-alert-platform]')){const platform=btn.dataset.alertPlatform,key=app+':'+platform,selected=v.apps.includes(key),changing=pending.has(key),r=releases.find(x=>x.app===app&&x.platform===platform);
 btn.disabled=changing||(!selected&&!r&&!enabled());btn.setAttribute('aria-busy',String(changing));btn.setAttribute('aria-pressed',String(selected));
 const name=platform==='android'?'Android':'iPhone';btn.textContent=name+' · '+(selected?t[1]:r?t[platform==='android'?7:8]:t[0]);
 }
}
function render(){
 const t=copy(),i=info(),v=current();
 if(statusMessage)note.textContent=(statusMessage[0]==='info'?i:t)[statusMessage[1]];
 else if(configFailed)note.textContent=i[2];
 else if(availabilityKnown&&config?.enabled!==true)note.textContent=i[0];
 else if(availabilityKnown)note.textContent=supported()?(enabled()?t[2]:i[2]):t[3];
 cards.forEach(card=>{
  const app=card.dataset.app,btn=card.querySelector('button'),key=app+':android',selected=v.apps.includes(key);
  card.querySelectorAll('a.release-download').forEach(a=>a.remove());
  const appReleases=card.dataset.publicPending==='true'?releases.filter(x=>x.app===app&&x.platform!=='android'):releases.filter(x=>x.app===app);
  for(const r of appReleases){
   const href=urlFor(r.store_url,r.platform,app);
   const link=document.createElement('a');link.className='release-download';link.href=href;link.textContent=t[r.platform==='android'?7:8];link.rel='noopener';card.append(link);
  }
  btn.hidden=appReleases.some(r=>r.platform==='android')&&!selected;
  const changing=pending.has(key);
  btn.disabled=changing||(!enabled()&&!selected);
  btn.setAttribute('data-alert-state',changing?'working':selected?'subscribed':'new');
  btn.setAttribute('aria-busy',String(changing));
  if(availabilityKnown||configFailed||selected)btn.textContent=selected?(t[5]+' · '+t[1]):t[0];
  btn.setAttribute('aria-label',btn.textContent+' · '+card.querySelector('h2').textContent);
  btn.setAttribute('aria-describedby','note');
 });
 // Keep cancellation available on the original subscribing browser after delisting.
 for(const releasedApp of ["bdayori","christ-miles","wearsays","pausepip","questmio"]){
 const released=document.querySelector('[data-released-app="'+releasedApp+'"][data-release-platform="play"]');
 if(!released)continue;
  for(const platform of ['android','ios']){
   const key=releasedApp+':'+platform;
   let button=released.querySelector('[data-cancel-platform="'+platform+'"]');
   if(!v.apps.includes(key)){button?.remove();continue;}
   if(!button){button=document.createElement('button');button.type='button';button.dataset.cancelPlatform=platform;button.className='interest-open';button.addEventListener('click',()=>{if(current().apps.includes(key))toggle(releasedApp,platform)});released.append(button)}
   button.textContent=(platform==='ios'?'iPhone':'Android')+' · '+t[1];button.disabled=pending.has(key);
  }
 }
 renderModal(t,i,v);
}
function ensureToken(){
 const v=current();
 if(v.token){if(read().token!==v.token)throw Error('storage');return v.token}
 const token=b64(crypto.getRandomValues(new Uint8Array(32)));
 if(!store({token,apps:[]}))throw Error('storage');
 return token;
}
async function browserPush(){
 // Invoke synchronously from the user's click before any asynchronous setup.
 if(!pushSetup){
  const permission=Notification.permission==='granted'?Promise.resolve('granted'):Notification.requestPermission();
  pushSetup=(async()=>{
   if(await permission!=='granted')throw Error('permission');
   const reg=await navigator.serviceWorker.register('/upcoming/sw.js',{scope:'/upcoming/'});
   const ready=await Promise.race([navigator.serviceWorker.ready,new Promise((_,reject)=>{const timer=setTimeout(()=>reject(Error('worker')),10000);navigator.serviceWorker.ready.then(()=>clearTimeout(timer),()=>clearTimeout(timer));})]);
   if(ready.scope!==reg.scope)throw Error('worker');
   let subscription=await ready.pushManager.getSubscription();
   // Renew an obsolete key only during an explicit subscription on this scope.
   const priorKey=subscription?.options?.applicationServerKey;
   if(priorKey&&b64(new Uint8Array(priorKey))!==config.publicKey){
    if(!await subscription.unsubscribe())throw Error('renew');
    subscription=null;
   }
   if(!subscription)subscription=await ready.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:decode(config.publicKey)});
   return subscription;
  })().finally(()=>{pushSetup=null});
 }
 return pushSetup;
}
async function toggle(app,platform){
 const key=app+':'+platform;
 const initial=current();
 if(['bdayori','christ-miles','wearsays','pausepip','questmio'].includes(app)&&!initial.apps.includes(key))return;
 if(androidOnlyApps.has(app)&&platform!=='android')return;
 if(pending.has(key)||(!initial.apps.includes(key)&&(!enabled()||releases.some(r=>r.app===app&&r.platform===platform))))return;
 pending.add(key);statusMessage=null;render();
 try{
  const cancel=initial.apps.includes(key);
  // Preserve the user gesture when asking permission; serialize subscription state changes across tabs.
  const browser=cancel?null:browserPush();
  if(browser)browser.catch(()=>{});
  await serialize(async()=>{
   const before=current();
   if(cancel){
    if(!before.apps.includes(key)){statusMessage=['copy',6];return}
    const x=await api('/v1/unsubscribe',{app,platform,token:before.token});
    if(x.status!=='unsubscribed')throw Error('not confirmed');
    const next=current();store({token:next.token,apps:next.apps.filter(x=>x!==key)});
    statusMessage=['copy',6];return;
   }
   if(before.apps.includes(key)){statusMessage=['copy',5];return}
   const token=ensureToken();
   const subscription=await browser;
   const x=await api('/v1/subscribe',{app,platform,lang:alertLang(),token,consent:true,subscription:subscription.toJSON()});
   if(x.status==='released'&&urlFor(x.url,platform,app)){release({app,platform,store_url:x.url});return}
   if(x.status!=='subscribed')throw Error('not confirmed');
   const next=current();store({token,apps:[...new Set([...next.apps,key])]});
   statusMessage=['copy',5];
  });
 }catch(e){statusMessage=e.message==='permission'?['info',1]:e.message==='storage'?['info',3]:['copy',4]}
 finally{pending.delete(key);render()}
}
for(const card of cards)card.querySelector('button').addEventListener('click',()=>toggle(card.dataset.app,'android'));
for(const btn of modal?.querySelectorAll('[data-alert-platform]')||[]){btn.addEventListener('click',()=>{const app=modal.dataset.alertApp,platform=btn.dataset.alertPlatform;if(!modalApps.has(app))return;const r=releases.find(x=>x.app===app&&x.platform===platform);if(r&&!current().apps.includes(app+':'+platform)){const url=urlFor(r.store_url,platform,app);if(url)window.open(url,'_blank','noopener,noreferrer');return;}toggle(app,platform);});}
window.addEventListener('kenneth-alert-render',()=>{statusMessage=null;render()});
select?.addEventListener('change',render);
window.addEventListener('storage',e=>{if(e.key===stateKey||e.key===null){memory=read();render()}});
render();
api('/v1/config').then(c=>{config=c;availabilityKnown=true;render()}).catch(()=>{configFailed=true;render()});
api('/v1/releases').then(r=>{if(Array.isArray(r.releases)){r.releases.forEach(release);render()}}).catch(()=>{});
})();
