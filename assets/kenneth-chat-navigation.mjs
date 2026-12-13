import {BASE,norm,responseFor,words} from './kenneth-chat-core.mjs';
import {classify,enriched} from './kenneth-chat-plus.mjs';
const copy={"ko":["{store}에서 정식으로 다운로드할 수 있어요.","{store} 정식 출시가 아직 확인되지 않았어요.","Android 비공개 테스트 중이에요. 정식 다운로드는 아직 열리지 않았어요.","정식 출시를 아직 확인하지 못했어요.","출시 알림 받기","해결됐어요","아직 안 돼요","의견 고마워요!","의견을 저장하지 못했어요. 다시 시도해 주세요."],"en":["Available on {store}.","Public availability on {store} is not confirmed yet.","It’s in Android closed testing. Public downloads are not open yet.","Public release hasn’t been confirmed.","Get launch alerts","Solved it","Still not working","Thanks for the feedback!","Couldn’t save the feedback. Please try again."],"ja":["{store} から正式にダウンロードできます。","{store} での一般公開はまだ確認できません。","Android のクローズドテスト中です。一般向け配信はまだです。","一般公開はまだ確認できません。","リリース通知を受け取る","解決しました","まだ解決していません","ご意見ありがとうございます！","保存できませんでした。もう一度お試しください。"],"zh":["可在 {store} 正式下载。","尚未确认在 {store} 公开发布。","正在进行 Android 封闭测试，尚未开放公开下载。","尚未确认正式发布。","接收发布通知","已解决","仍未解决","感谢反馈！","未能保存反馈，请重试。"],"ru":["Приложение доступно в {store}.","Публичный выпуск в {store} пока не подтверждён.","Идёт закрытый тест Android. Общедоступной загрузки пока нет.","Публичный выпуск пока не подтверждён.","Уведомить о выпуске","Помогло","Пока не помогло","Спасибо за отзыв!","Не удалось сохранить отзыв. Попробуйте ещё раз."],"fil":["Available na sa {store}.","Hindi pa kumpirmado ang public release sa {store}.","Nasa Android closed test pa ito. Hindi pa bukas ang public download.","Hindi pa kumpirmado ang public release.","Kumuha ng abiso sa release","Ayos na","Hindi pa gumagana","Salamat sa feedback!","Hindi na-save ang feedback. Subukan ulit."],"hi":["{store} पर उपलब्ध है।","{store} पर सार्वजनिक रिलीज़ की पुष्टि अभी नहीं हुई है।","Android क्लोज़्ड टेस्ट चल रहा है। सार्वजनिक डाउनलोड अभी उपलब्ध नहीं है।","सार्वजनिक रिलीज़ की पुष्टि नहीं हुई है।","रिलीज़ अलर्ट पाएँ","समस्या हल हुई","अभी काम नहीं कर रहा","फ़ीडबैक के लिए धन्यवाद!","फ़ीडबैक सहेजा नहीं जा सका। दोबारा कोशिश करें।"],"es":["Ya está en {store}.","El lanzamiento público en {store} aún no está confirmado.","Está en pruebas cerradas de Android. La descarga pública aún no está abierta.","El lanzamiento público aún no está confirmado.","Recibir avisos de lanzamiento","Resuelto","Sigue sin funcionar","¡Gracias por tu opinión!","No se pudo guardar. Inténtalo de nuevo."],"pt":["Disponível na {store}.","O lançamento público na {store} ainda não foi confirmado.","Está em teste fechado no Android. O download público ainda não está disponível.","O lançamento público ainda não foi confirmado.","Receber avisos de lançamento","Resolvido","Ainda não funciona","Obrigado pelo retorno!","Não foi possível salvar. Tente novamente."],"fr":["Disponible sur {store}.","La disponibilité publique sur {store} n’est pas encore confirmée.","Le test fermé Android est en cours. Le téléchargement public n’est pas encore ouvert.","La sortie publique n’est pas encore confirmée.","Recevoir les alertes de sortie","Problème résolu","Ça ne marche toujours pas","Merci pour votre retour !","Impossible d’enregistrer votre retour. Réessayez."],"de":["Verfügbar im {store}.","Die öffentliche Freigabe im {store} ist noch nicht bestätigt.","Der geschlossene Android-Test läuft. Öffentliche Downloads sind noch nicht verfügbar.","Die öffentliche Veröffentlichung ist noch nicht bestätigt.","Benachrichtigung zum Start erhalten","Gelöst","Geht noch nicht","Danke für dein Feedback!","Speichern fehlgeschlagen. Bitte erneut versuchen."],"id":["Sudah tersedia di {store}.","Rilis publik di {store} belum terkonfirmasi.","Sedang dalam uji tertutup Android. Unduhan publik belum tersedia.","Rilis publik belum terkonfirmasi.","Dapatkan notifikasi rilis","Sudah teratasi","Masih belum berfungsi","Terima kasih atas masukannya!","Masukan gagal disimpan. Coba lagi."]};
export const chatLabels=l=>copy[l]||copy.en;
const aliases={
 lightled:['라이트엘이디','라이트엘디','라이트led','라이트 에어이디','ligit led','light-led'],
 lightwall:['라이트월','라이트 월'],
 boopiri:['부피리','부피리새','부피리 새'],
 'christ-miles':['Christ Miles','크라이스트 마일즈','예수님 만보기','예수님과 걷기'],
 bdayori:['비데이오리','비데이 오리'],
 wearsays:['웨어 세이즈','웨어세이즈'],
 pausepip:['포즈핍','포즈 핍','포즈팁'],
 questmio:['퀘스트미오','퀘스트 미오']
};
const apple=/아이\s*(?:폰|패드)|앱\s*스토어|\biphone\b|\bipad\b|\bios\b|app\s*store|苹果手机|苹果商店|айфон|айпад/iu;
const android=/안드로이드|플레이\s*스토어|구글\s*플레이|\bandroid\b|google\s*play|play\s*store|安卓|андроид/iu;
const getPlatform=q=>apple.test(q)===android.test(q)?null:apple.test(q)?'apple':'play';
const download=/다운\s*로드|설치|링크|받을\s*수|다운받|어디서\s*받|\bdownload\b|\binstall\b|store\s*link|ダウンロード|入手|下载|安装|ссылк|скач|i-download|descarga|bajar|baixar|télécharg|herunterladen|unduh/iu;
const release=/출시|나왔|나온|나와|공개|언제부터|사전예약|정식|스토어에\s*(?:있|올)|\b(?:release[d]?|launch(?:ed)?|availability|available)\b|公開|配信|发布|上线|выпуск|доступен|lanzamiento|lançamento|sortie|verfügbar|rilis/iu;
const general=/(?:다른|어떤|목록|전체|추천|비교|둘\s*다|\b(?:which|other|recommend|compare|list|all apps)\b)/iu;
const shortFollow=/^(?:그\s*앱(?:은|도|에서)?|이\s*앱(?:은|도|에서)?|그건|그거|그럼|그러면|그\s*중|그중|얘는|이건|그\s*기능|혹시|what about|how about|does it|can i|does that|and\b)/iu;
const followSupport=/^.{0,2}(?:어떻게\s*(?:써|사용|켜)|문제\s*해결|왜\s*안|안\s*(?:돼|되|나와)|오류|버전|사용법|광고|무료|유료|how\s+to|doesn.t\s+work|version|ads?|free)/iu;
const fold=s=>norm(s).replace(/[^\p{L}\p{N}]+/gu,'');
const clean=s=>norm(s).replace(/[\u2010-\u2015-]/g,' ').replace(/\s+/g,' ');
export function namedApps(q,catalog){
 const text=fold(q);
 return catalog.apps.filter(app=>[app.slug,...(aliases[app.slug]||[]),...Object.values(app.name||{}).map(n=>n.split(/[:：|—]/u)[0])].some(name=>{const token=fold(name);return token.length>=3&&text.includes(token);}));
}
export function routeQuestion(q,catalog,lastApp){
 const text=clean(q),explicit=namedApps(q,catalog);
 const platform=getPlatform(text);
 const both=apple.test(text)&&android.test(text);
 const kind=classify(text);
 if(explicit.length>1||kind==='compare'||(!explicit.length&&general.test(text)))return null;
 const askAvailability=!!platform||both||release.test(text)||download.test(text);
 let app=explicit[0]||null;
 const follow=!!lastApp && (shortFollow.test(text)||followSupport.test(text)||((platform||download.test(text)||release.test(text))&&[...text].length<=36));
 if(!app&&follow)app=catalog.apps.find(a=>a.slug===lastApp)||null;
 if(!app)return null;
 if(kind==='alerts'&&app.status==='listed')return {app,platform,availability:true,q};
 if(askAvailability&&kind!=='guide'&&kind!=='troubleshoot')return {app,platform,availability:true,q};
 if(!explicit.length&&follow){
  if(!['guide','troubleshoot'].includes(kind))return {app,platform:null,availability:false,q:app.slug,exact:true};
  return {app,platform:null,availability:false,q:app.slug+' '+q};
 }
 if(kind==='recommend')return {app,platform:null,availability:false,q:app.slug,exact:true};
 return null;
}
export function contextualAnswer(route,catalog,guides,lang){
 const {app,platform,q,availability,exact}=route;
 const card=responseFor(app.slug,catalog,lang,[app.slug]).cards[0];
 const tr=words(lang),copy=chatLabels(lang);
 if(!availability){
  if(!exact)return enriched(q,catalog,guides,lang,null,'faq');
  const listed=card.links.filter(x=>x.label===tr.apple||x.label===tr.play);
  const message=listed.length?copy[0].replace('{store}',listed.map(x=>x.label).join(' / ')):app.status==='closed'?copy[2]:copy[3];
  return {mode:'faq',lang,message,cards:[{...card,status:''}],links:!listed.length?[{label:copy[4],url:app.detail}]:[],category:'recommend'};
 }
 const platformLabel=platform==='apple'?tr.apple:tr.play;
 const stores=card.links.filter(x=>[tr.play,tr.apple].includes(x.label)&&(!platform||x.label===platformLabel));
 const message=stores.length?copy[0].replace('{store}',stores.map(x=>x.label).join(' / ')):platform==='apple'?copy[1].replace('{store}',platformLabel):app.status==='closed'?copy[2]:platform?copy[1].replace('{store}',platformLabel):copy[3];
 const filtered={...card,status:'',links:[...card.links.filter(z=>z.label===tr.detail),...stores]};
 if(stores.length&&!platform){
  const dates=[...new Set((catalog.recent||[]).filter(x=>x.slug===app.slug).filter(x=>stores.some(z=>z.label===(x.platform==='appstore'?tr.apple:tr.play))).map(x=>x.releasedOn))];
  if(dates.length===1)filtered.releasedOn=dates[0];
 }
 // Keep release alerts scoped to apps with a real upcoming page.
 const links=!stores.length&&app.status!=='listed'?[{label:copy[4],url:app.detail}]:[];
 return {mode:'faq',lang,message,cards:[filtered],links,category:'availability'};
}
