/* Upcoming app previews; consented release alerts are managed by release-alert-client.js. */
(()=>{'use strict';
const appData={};
Object.assign(appData,{
  "pairbrief": {
    "icon": "/upcoming/media/pairbrief-icon.png",
    "test": null,
    "previewOnly": true,
    "titles": [
      "PairBrief",
      "PairBrief",
      "PairBrief",
      "PairBrief",
      "PairBrief",
      "PairBrief"
    ],
    "shorts": [
      "구역별 작업 전후 사진을 정리해 PDF 또는 JPG 보고서로 공유하세요.",
      "Pair before and after photos by area and share a PDF or JPG report.",
      "作業前後の写真を場所別に整理してPDFやJPGで共有。",
      "按区域整理施工前后照片并共享 PDF 或 JPG 报告。",
      "Сопоставляйте фотографии до и после по зонам и делитесь отчётом PDF или JPG.",
      "Ipares ang mga larawan bago at pagkatapos ayon sa lugar at ibahagi ang PDF o JPG."
    ],
    "screens": [
      "/upcoming/media/pairbrief-preview-1.png",
      "/upcoming/media/pairbrief-preview-2.png"
    ]
  },
  "norisnightmart": {
    "icon": "/upcoming/media/norisnightmart-icon.png",
    "test": null,
    "previewOnly": true,
    "titles": [
      "노리의 새벽편의점",
      "Nori’s Night Mart",
      "ノリの深夜コンビニ",
      "诺里的深夜便利店",
      "Ночной магазин Нори",
      "Nori’s Night Mart"
    ],
    "shorts": [
      "새벽 3시의 엉뚱한 주문을 풀고, 노리와 밤새 편의점을 운영하세요.",
      "Solve quirky 3 a.m. orders and run a night mart with Nori.",
      "午前3時の変わった注文に応え、ノリと夜のコンビニを運営。",
      "解决凌晨三点的奇特订单，与诺里一起经营便利店。",
      "Выполняйте необычные заказы в три часа ночи и управляйте магазином вместе с Нори.",
      "Tuparin ang kakaibang mga order sa alas-tres ng madaling araw at patakbuhin ang tindahan kasama si Nori."
    ],
    "screens": [
      "/upcoming/media/norisnightmart-preview-1.png",
      "/upcoming/media/norisnightmart-preview-2.png"
    ]
  },
  "veilraid": {
    "icon": "/upcoming/media/veilraid-icon.png",
    "test": null,
    "previewOnly": true,
    "titles": [
      "VeilRaid",
      "VeilRaid",
      "VeilRaid",
      "VeilRaid",
      "VeilRaid",
      "VeilRaid"
    ],
    "shorts": [
      "던전에서 얻은 철로 성벽을 세우고, 비밀기지에 숨긴 기병으로 역습하세요.",
      "Mine iron, build a fortress and send hidden cavalry on a counterattack.",
      "ダンジョンで鉄を集めて城壁を築き、隠した騎兵で反撃。",
      "开采铁矿、修建堡垒，并派出隐藏骑兵反击。",
      "Добывайте железо, стройте крепость и контратакуйте скрытой конницей.",
      "Magmina ng bakal, magtayo ng kuta, at gumanti gamit ang nakatagong kabalyerya."
    ],
    "screens": [
      "/upcoming/media/veilraid-preview-1.png",
      "/upcoming/media/veilraid-preview-2.png"
    ]
  }
});
const draftCopy=[["Android 비공개 테스트 중","앱 소개","한국어 화면 2장입니다.","출시 알림은 아직 신청할 수 없습니다."],["Android closed testing","App preview","Two Korean screenshots are shown.","Release notifications are not yet available."],["Android クローズドテスト中","アプリ紹介","韓国語の画面を2枚表示しています。","リリース通知はまだ申し込めません。"],["Android 正在进行封闭测试","应用介绍","此处展示两张韩语截图。","暂未开放发布提醒。"],["Закрытое тестирование Android","Обзор приложения","Показаны два снимка на корейском языке.","Уведомления о выпуске пока недоступны."],["Kasalukuyang Android closed test","Preview ng app","Dalawang Korean screenshot ang ipinapakita.","Hindi pa available ang mga abiso sa release."]];
const copy=[
  {
    "badge": "Android 비공개 테스트",
    "open": "앱 소개 · 사전예약",
    "android": "Android · 비공개 테스트 중",
    "ios": "iPhone · 출시 예정, 공식 사전 주문 미확인",
    "test": "Google Play 비공개 테스트 참여 (초대 테스터 전용)",
    "preview": "Google Play 등록용 Android 화면 미리보기",
    "rendered": "Bdayori: 실제 앱 UI를 예시 데이터로 렌더링한 등록용 이미지입니다.",
    "fallback": "영어 화면이 제공됩니다.",
    "close": "닫기",
    "alt": "등록용 Android 화면",
    "note": "앱 소개에서 지원되는 플랫폼의 정식 출시 알림을 신청할 수 있습니다. 공식 스토어 사전 등록은 아닙니다."
  },
  {
    "badge": "Android closed testing",
    "open": "App preview · pre-reservation",
    "android": "Android · closed testing",
    "ios": "iPhone · planned, official pre-order unconfirmed",
    "test": "Join Google Play closed test (invited testers only)",
    "preview": "Android Google Play listing screenshots",
    "rendered": "Bdayori: listing images rendered from the app UI with example data.",
    "fallback": "English screenshots are shown.",
    "close": "Close",
    "alt": "Android listing screenshot",
    "note": "Request release alerts for available platforms inside each app preview. This is not official store pre-registration."
  },
  {
    "badge": "Android クローズドテスト",
    "open": "アプリ紹介・事前予約",
    "android": "Android・クローズドテスト中",
    "ios": "iPhone・公開予定、公式予約注文は未確認",
    "test": "Google Play クローズドテストに参加（招待されたテスターのみ）",
    "preview": "Google Play 掲載用 Android 画面",
    "rendered": "Bdayori：サンプルデータを使用して実際のアプリ UI をレンダリングした掲載画像です。",
    "fallback": "英語の画面を表示しています。",
    "close": "閉じる",
    "alt": "Android 掲載用画面",
    "note": "対応するプラットフォームのリリース通知は各アプリの紹介ページから申し込めます。ストアの公式予約ではありません。"
  },
  {
    "badge": "Android 封闭测试",
    "open": "应用介绍 · 预约",
    "android": "Android · 封闭测试中",
    "ios": "iPhone · 计划推出，官方预订未确认",
    "test": "参加 Google Play 封闭测试（仅限受邀测试者）",
    "preview": "Google Play 上架用 Android 界面预览",
    "rendered": "Bdayori：使用示例数据渲染的实际应用界面上架图片。",
    "fallback": "显示英文界面。",
    "close": "关闭",
    "alt": "Android 上架截图",
    "note": "可在应用介绍中申请支持平台的正式发布通知。这不是商店官方预约。"
  },
  {
    "badge": "Закрытое тестирование Android",
    "open": "Обзор · предварительная запись",
    "android": "Android · закрытое тестирование",
    "ios": "iPhone · планируется, официальный предзаказ не подтверждён",
    "test": "Закрытый тест Google Play (только приглашённые тестировщики)",
    "preview": "Снимки Android для Google Play",
    "rendered": "Bdayori: изображения интерфейса приложения с демонстрационными данными.",
    "fallback": "Показаны снимки на английском языке.",
    "close": "Закрыть",
    "alt": "Снимок интерфейса Android",
    "note": "На странице приложения можно подписаться на уведомления о выпуске для доступных платформ. Это не официальный предзаказ магазина."
  },
  {
    "badge": "Android closed testing",
    "open": "Preview ng app · pre-reservation",
    "android": "Android · closed testing",
    "ios": "iPhone · nakaplano, hindi kumpirmado ang opisyal na pre-order",
    "test": "Sumali sa Google Play closed test (mga imbitadong tester lamang)",
    "preview": "Mga Android screenshot para sa Google Play listing",
    "rendered": "Bdayori: mga larawan ng tunay na UI ng app na ni-render gamit ang sample data.",
    "fallback": "Mga English screenshot ang ipinapakita.",
    "close": "Isara",
    "alt": "Android listing screenshot",
    "note": "Humiling ng abiso sa release para sa mga suportadong platform sa preview ng bawat app. Hindi ito opisyal na store reservation."
  }
];
const bdayoriRelease=[["Android 출시 완료 · iPhone 출시 예정","앱 소개 · iPhone 출시 알림","Android · Google Play 출시 완료","Google Play 다운로드"],["Android released · iPhone coming soon","App preview · iPhone release alert","Android · Released on Google Play","Get it on Google Play"],["Android 公開済み · iPhone 公開予定","アプリ紹介・iPhone リリース通知","Android · Google Play で公開済み","Google Play で入手"],["Android 已发布 · iPhone 即将推出","应用介绍 · iPhone 发布提醒","Android · 已在 Google Play 发布","从 Google Play 下载"],["Android выпущен · iPhone ожидается","Обзор · уведомление о выпуске iPhone","Android · Выпущено в Google Play","Скачать в Google Play"],["Android inilabas · paparating ang iPhone","Preview · alert sa release ng iPhone","Android · Inilabas sa Google Play","I-download sa Google Play"]];
const cards=[...document.querySelectorAll('.coming-card[data-local-interest]')];
const select=document.getElementById('language'),dialog=document.getElementById('interest-dialog');
if(!select||!dialog)return;
const requestedApp=document.documentElement.dataset.upcomingApp||new URLSearchParams(location.search).get('app');
const catalog=[...document.querySelectorAll('#grid .coming-card[data-app]')];
const focusedCard=catalog.find(card=>card.dataset.app===requestedApp)||null;
const directApp=focusedCard?.dataset.app||null;
const directDetail=directApp!==null&&Object.prototype.hasOwnProperty.call(appData,directApp);
const allCopy=['전체 출시 예정 앱 보기','View all upcoming apps','リリース予定アプリ一覧','查看全部即将推出的应用','Все будущие приложения','Tingnan ang lahat ng paparating na app'];
let currentApp=null,opener=null;
const index=()=>Math.max(0,Math.min(copy.length-1,Number(select.value)||0));
const t=()=>copy[index()];
const elem=id=>document.getElementById(id);
function renderCards(){
 const n=index(),words=t();
 elem('local-interest-note').textContent=words.note;
 cards.forEach(card=>{
  const app=appData[card.dataset.app];if(!app)return;
  const label=app.releasedAndroid?bdayoriRelease[n][1]:words.open;
  card.querySelector('.coming-badge').textContent=app.releasedAndroid?bdayoriRelease[n][0]:app.previewOnly?draftCopy[n][0]:words.badge;
  if(app.releasedAndroid){const link=card.querySelector('a.release-detail');if(link)link.textContent=bdayoriRelease[n][3];}
  card.querySelector('h2').textContent=app.titles[n];
  card.querySelector('p').textContent=app.shorts[n];
  const b=card.querySelector('.interest-open');
  b.textContent=label;b.disabled=false;
  b.setAttribute('aria-label',label+' · '+app.titles[n]);
 });
}
function renderDialog(){
 if(!currentApp||!appData[currentApp])return;
 const app=appData[currentApp],n=index(),words=t(),previewOnly=app.previewOnly===true;
 dialog.dataset.alertApp=currentApp;
 const unavailable=elem('interest-alert-unavailable'),choices=elem('interest-alert-choices');
 if(unavailable){unavailable.hidden=true;unavailable.textContent='';}
 if(choices){choices.hidden=false;choices.querySelector('[data-alert-platform="ios"]').hidden=previewOnly;}
 elem('interest-icon').src=app.icon;elem('interest-title').textContent=app.titles[n];
 elem('interest-short').textContent=app.shorts[n];
 elem('interest-android').textContent=app.releasedAndroid?bdayoriRelease[n][2]:previewOnly?draftCopy[n][0]:words.android;
 elem('interest-ios').hidden=previewOnly;elem('interest-ios').textContent=previewOnly?'':words.ios;
 elem('interest-preview-title').textContent=words.preview;
 const previewNotes=previewOnly?[draftCopy[n][2]]:[currentApp==='bdayori'?words.rendered:'',app.fallback[n]?words.fallback:''].filter(Boolean);
 elem('interest-preview-note').textContent=previewNotes.join(' ');
 elem('interest-preview-note').hidden=!previewNotes.length;
 const gallery=elem('interest-gallery');
 gallery.replaceChildren(...(previewOnly?app.screens:app.screens[n]).map((src,i)=>{
  const img=document.createElement('img');
  img.src=src;img.alt=app.titles[n]+' · '+words.alt+' '+(i+1);img.width=1080;img.height=1920;
  img.decoding='async';return img;
 }));
 const test=elem('interest-test');
 test.parentElement.hidden=!app.test;
 test.textContent=app.test?(app.releasedAndroid?bdayoriRelease[n][3]:words.test):'';
 if(app.test)test.href=app.test;else test.removeAttribute('href');
 elem('interest-close').textContent=words.close;
 window.dispatchEvent(new Event('kenneth-alert-render'));
}
for(const card of cards){
 const button=card.querySelector('.interest-open');
 button.addEventListener('click',()=>{
  currentApp=card.dataset.app;opener=button;renderDialog();
  if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');
  elem('interest-close').focus();
 });
}
function listUrl(){const url=new URL(location.href);url.pathname='/upcoming/';url.searchParams.delete('app');url.hash='';const lang=document.documentElement.lang;if(lang)url.searchParams.set('lang',lang);return url.href;}
function focusDirect(){
 if(!focusedCard)return;
 const n=index(),name=directDetail?appData[directApp].titles[n]:focusedCard.querySelector('h2').textContent;
 document.title=name+' | Kenneth App';
 elem('title').textContent=name;
 elem('intro').style.display='none';
 elem('local-interest-note').style.display='none';
 elem('released').style.display='none';
 const jump=elem('history-jump');jump.href=listUrl();jump.textContent=allCopy[n];
 catalog.forEach(card=>{if(card!==focusedCard)card.style.display='none';});
 if(!directDetail)return;
 elem('note').style.display='none';elem('grid').style.display='none';
 currentApp=directApp;renderDialog();
 dialog.setAttribute('open','');
 Object.assign(dialog.style,{position:'static',inset:'auto',width:'100%',maxWidth:'760px',maxHeight:'none',margin:'0 auto 32px',overflow:'visible',boxShadow:'none'});
 elem('interest-close').textContent=allCopy[n];
}
function closeDialog(){
 if(directDetail){location.assign(listUrl());return;}
 if(typeof dialog.close==='function'&&dialog.open)dialog.close();
 else {dialog.removeAttribute('open');currentApp=null;opener?.focus();}
}
elem('interest-close').addEventListener('click',closeDialog);
dialog.addEventListener('close',()=>{currentApp=null;opener?.focus()});
dialog.addEventListener('click',event=>{if(!directDetail&&event.target===dialog)closeDialog()});
select.addEventListener('change',()=>{renderCards();if(directApp){const url=new URL(location.href);url.searchParams.set('lang',document.documentElement.lang);history.replaceState(null,'',url.href);focusDirect();}else if(currentApp)renderDialog()});
renderCards();focusDirect();
})();
