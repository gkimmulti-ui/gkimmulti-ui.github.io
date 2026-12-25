/* Upcoming app previews; consented release alerts are managed by release-alert-client.js. */
(()=>{'use strict';
const appData={
  "bdayori": {
    "icon": "/upcoming/media/bdayori-icon.png",
    "test": "https://play.google.com/store/apps/details?id=com.kennethapp.bdayori",
    "releasedAndroid": true,
    "titles": [
      "Bdayori 비데이오리 - 생일 알림",
      "Bdayori: Birthday Reminders",
      "Bdayori - 誕生日リマインダー",
      "Bdayori - 生日提醒与贺卡",
      "Bdayori: Дни рождения",
      "Bdayori: Birthday Reminder"
    ],
    "shorts": [
      "소중한 생일을 기억하고, 사진 카드·케이크·음악으로 마음을 전해요.",
      "Remember birthdays and celebrate with personal photo cards, cake and music.",
      "大切な人の誕生日を覚えて、写真カードやケーキ、音楽でお祝いしよう。",
      "记住重要的生日，用照片贺卡、蛋糕和音乐传递真挚祝福。",
      "Помните о днях рождения: фотокарточки, торт и праздничная музыка.",
      "Alalahanin ang kaarawan at bumati gamit ang photo card, cake at musika."
    ],
    "screens": [
      [
        "/upcoming/media/bdayori/ko/01-home.png",
        "/upcoming/media/bdayori/ko/04-card.png"
      ],
      [
        "/upcoming/media/bdayori/en/01-home.png",
        "/upcoming/media/bdayori/en/04-card.png"
      ],
      [
        "/upcoming/media/bdayori/ja/01-home.png",
        "/upcoming/media/bdayori/ja/04-card.png"
      ],
      [
        "/upcoming/media/bdayori/zh/01-home.png",
        "/upcoming/media/bdayori/zh/04-card.png"
      ],
      [
        "/upcoming/media/bdayori/en/01-home.png",
        "/upcoming/media/bdayori/en/04-card.png"
      ],
      [
        "/upcoming/media/bdayori/en/01-home.png",
        "/upcoming/media/bdayori/en/04-card.png"
      ]
    ],
    "fallback": [
      false,
      false,
      false,
      false,
      true,
      true
    ]
  },
  "christ-miles": {
    "icon": "/upcoming/media/christ-miles-icon.png",
    "test": "https://play.google.com/apps/testing/com.kennethapp.christmiles",
    "titles": [
      "Christ Miles: 예수님과 걷기",
      "Christ Miles: Walk with Jesus",
      "Christ Miles: イエスと歩く",
      "Christ Miles：与耶稣同行",
      "Christ Miles: путь с Иисусом",
      "Christ Miles: Lakad kay Jesus"
    ],
    "shorts": [
      "걸음을 기록하고 성경 이야기와 음성 묵상으로 순례의 시간을 가져보세요.",
      "Record your steps and explore Bible stories with quiet spoken reflections.",
      "日々の歩数を記録し、聖書の物語と音声の黙想で静かな巡礼の時間を。",
      "记录日常步数，阅读圣经故事，用语音默想开启安静的虚拟朝圣之旅。",
      "Шаги, библейские истории и озвученные размышления для вашего пути.",
      "Itala ang mga hakbang at magnilay sa mga kuwento ng Bibliya at gabay na tinig."
    ],
    "screens": [
      [
        "/christ-miles/store/promo/ko/1-home.png",
        "/christ-miles/store/promo/ko/2-journey.png"
      ],
      [
        "/christ-miles/store/promo/en/1-home.png",
        "/christ-miles/store/promo/en/2-journey.png"
      ],
      [
        "/christ-miles/store/promo/ja/1-home.png",
        "/christ-miles/store/promo/ja/2-journey.png"
      ],
      [
        "/christ-miles/store/promo/zh/1-home.png",
        "/christ-miles/store/promo/zh/2-journey.png"
      ],
      [
        "/christ-miles/store/promo/ru/1-home.png",
        "/christ-miles/store/promo/ru/2-journey.png"
      ],
      [
        "/christ-miles/store/promo/tl/1-home.png",
        "/christ-miles/store/promo/tl/2-journey.png"
      ]
    ],
    "fallback": [
      false,
      false,
      false,
      false,
      false,
      false
    ]
  }
};
Object.assign(appData,{
  "wearsays": {
    "icon": "/upcoming/media/wearsays-icon.png",
    "test": null,
    "previewOnly": true,
    "titles": [
      "Wear Says: 날씨·옷차림",
      "Wear Says: Weather & Outfit",
      "Wear Says: 天気と服装",
      "Wear Says：天气穿搭",
      "Wear Says: Погода и одежда",
      "Wear Says: Weather at Damit"
    ],
    "shorts": [
      "오늘 날씨에 맞는 옷과 준비물, 가족 캐릭터의 다정한 한마디",
      "Weather-based outfit and gear suggestions with a friendly family character.",
      "天気に合った服装・持ち物と、家族キャラクターからの優しい一言。",
      "根据天气推荐服装和随身用品，听听家人角色的暖心提醒。",
      "Советы по одежде и вещам по погоде от доброго семейного персонажа.",
      "Mga mungkahi sa damit at gamit ayon sa panahon mula sa karakter ng pamilya."
    ],
    "screens": [
      "/upcoming/media/wearsays/ko/01.png",
      "/upcoming/media/wearsays/ko/02.png"
    ]
  },
  "pausepip": {
    "icon": "/upcoming/media/pausepip-icon.png",
    "test": null,
    "previewOnly": true,
    "titles": [
      "PausePip: 스트레칭·휴식",
      "PausePip: Stretch & Breaks",
      "PausePip: ストレッチ・休憩",
      "PausePip：拉伸与休息",
      "PausePip: Растяжка и перерывы",
      "PausePip: Stretch at Pahinga"
    ],
    "shorts": [
      "짧은 스트레칭, 물 마시기, 눈 휴식과 자세 알림으로 나만의 쉬는 습관",
      "Gentle stretch, water, eye-rest and posture reminders for everyday breaks.",
      "軽いストレッチ、水分補給、目の休憩、姿勢の通知で毎日の休憩習慣。",
      "轻柔拉伸、饮水、眼睛休息及姿势提醒，培养日常休息习惯。",
      "Мягкие напоминания о растяжке, воде, отдыхе глаз и осанке в течение дня.",
      "Banayad na stretch, tubig, pahinga ng mata at postura para sa araw-araw."
    ],
    "screens": [
      "/upcoming/media/pausepip/ko/01.png",
      "/upcoming/media/pausepip/ko/02.png"
    ]
  },
  "questmio": {
    "icon": "/upcoming/media/questmio-icon.png",
    "test": null,
    "previewOnly": true,
    "titles": [
      "QuestMio: 하루 미션",
      "QuestMio: Daily Missions",
      "QuestMio: 毎日ミッション",
      "QuestMio：每日小任务",
      "QuestMio: Задания дня",
      "QuestMio: Daily Missions"
    ],
    "shorts": [
      "매일 작은 미션을 선택하고 기록하며 나만의 캐릭터와 컬렉션을 모아요",
      "Choose a small daily mission, reflect and collect character rewards.",
      "小さな日替わりミッションを選び、振り返りとキャラクター収集を楽しもう。",
      "选择每日小任务，记录感想并收集角色奖励。",
      "Выбирайте небольшие задания дня, записывайте мысли и собирайте персонажей.",
      "Pumili ng munting daily mission, mag-reflect at mangolekta ng character reward."
    ],
    "screens": [
      "/upcoming/media/questmio/ko/01.png",
      "/upcoming/media/questmio/ko/02.png"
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
