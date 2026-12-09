/* Upcoming app previews and browser-local interest. No account, notification, or API submission. */
(()=>{'use strict';
const appData={
  "bdayori": {
    "icon": "/upcoming/media/bdayori-icon.png",
    "test": "https://play.google.com/apps/testing/com.kennethapp.bdayori",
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
    "interest": "홈페이지 관심 등록 (이 브라우저에만 저장)",
    "disclaimer": "정식 Google Play 사전 등록 또는 App Store 사전 주문이 아닙니다. 선택은 이 브라우저에만 저장되고 개발자에게 전달되지 않으며 출시 알림은 발송되지 않습니다.",
    "save": "관심 등록",
    "remove": "등록 취소",
    "saved": "이 브라우저에 저장했습니다.",
    "removed": "이 브라우저에서 취소했습니다.",
    "error": "브라우저에 저장할 수 없습니다. 저장 설정을 확인해 주세요.",
    "close": "닫기",
    "alt": "등록용 Android 화면",
    "note": "Bdayori와 Christ Miles는 Android/iPhone별 홈페이지 관심 등록을 지원합니다. 공식 스토어 사전 등록 또는 출시 알림은 아닙니다."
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
    "interest": "Website interest registration (this browser only)",
    "disclaimer": "This is not Google Play pre-registration or an App Store pre-order. Your selection is saved only in this browser, is not sent to the developer, and does not send a release alert.",
    "save": "Save interest",
    "remove": "Remove interest",
    "saved": "Saved in this browser.",
    "removed": "Removed from this browser.",
    "error": "Could not save in this browser. Check browser storage settings.",
    "close": "Close",
    "alt": "Android listing screenshot",
    "note": "Website interest can be saved separately for Android/iPhone for Bdayori and Christ Miles. This is not official store registration or a release alert."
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
    "interest": "サイト内の関心登録（このブラウザのみ）",
    "disclaimer": "Google Play の事前登録や App Store の予約注文ではありません。選択はこのブラウザだけに保存され、開発者には送信されず、公開通知も届きません。",
    "save": "関心登録",
    "remove": "登録解除",
    "saved": "このブラウザに保存しました。",
    "removed": "このブラウザから解除しました。",
    "error": "保存できません。ブラウザの保存設定をご確認ください。",
    "close": "閉じる",
    "alt": "Android 掲載用画面",
    "note": "Bdayori と Christ Miles は Android／iPhone 別にサイト内の関心を保存できます。公式ストア予約や公開通知ではありません。"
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
    "interest": "网站兴趣登记（仅限本浏览器）",
    "disclaimer": "这不是 Google Play 官方预注册或 App Store 预订。选择仅保存在当前浏览器，不会发送给开发者，也不会收到发布提醒。",
    "save": "登记兴趣",
    "remove": "取消登记",
    "saved": "已保存在本浏览器。",
    "removed": "已从本浏览器取消。",
    "error": "无法保存，请检查浏览器存储设置。",
    "close": "关闭",
    "alt": "Android 上架截图",
    "note": "Bdayori 和 Christ Miles 可分别保存 Android/iPhone 网站兴趣登记。这不是官方商店预注册或发布提醒。"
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
    "interest": "Отметка интереса на сайте (только в этом браузере)",
    "disclaimer": "Это не предрегистрация Google Play и не предзаказ App Store. Выбор хранится только в этом браузере, не передаётся разработчику и не отправляет уведомления о выпуске.",
    "save": "Сохранить интерес",
    "remove": "Отменить отметку",
    "saved": "Сохранено в этом браузере.",
    "removed": "Удалено из этого браузера.",
    "error": "Не удалось сохранить. Проверьте настройки хранилища браузера.",
    "close": "Закрыть",
    "alt": "Снимок интерфейса Android",
    "note": "Для Bdayori и Christ Miles можно отдельно отметить интерес к Android и iPhone. Это не официальная предрегистрация и не уведомление о выпуске."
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
    "interest": "Interes sa website (sa browser na ito lamang)",
    "disclaimer": "Hindi ito opisyal na Google Play pre-registration o App Store pre-order. Sa browser na ito lamang ise-save ang pinili, hindi ito ipapadala sa developer, at walang release notification.",
    "save": "I-save ang interes",
    "remove": "Alisin ang interes",
    "saved": "Nai-save sa browser na ito.",
    "removed": "Naalis sa browser na ito.",
    "error": "Hindi ma-save. Tingnan ang storage settings ng browser.",
    "close": "Isara",
    "alt": "Android listing screenshot",
    "note": "Maaaring i-save ang interes sa Bdayori at Christ Miles nang hiwalay para sa Android/iPhone. Hindi ito opisyal na preregistration o release alert."
  }
];
const cards=[...document.querySelectorAll('.coming-card[data-local-interest]')];
const select=document.getElementById('language'),dialog=document.getElementById('interest-dialog');
if(!cards.length||!select||!dialog)return;
const key='kenneth.upcoming.interest.v1';
const valid=new Set(Object.keys(appData).flatMap(app=>['android','ios'].map(p=>app+':'+p)));
let currentApp=null,opener=null;
const index=()=>Math.max(0,Math.min(copy.length-1,Number(select.value)||0));
const t=()=>copy[index()];
const elem=id=>document.getElementById(id);
function selected(){
 try{
  const raw=JSON.parse(localStorage.getItem(key)||'[]');
  return new Set(Array.isArray(raw)?raw.filter(x=>valid.has(x)):[]);
 }catch{return new Set()}
}
function saveSelection(next){
 try{
  const values=[...next].filter(x=>valid.has(x)).sort();
  if(values.length)localStorage.setItem(key,JSON.stringify(values));
  else localStorage.removeItem(key);
  const actual=[...selected()].sort();
  return actual.length===values.length&&actual.every((x,i)=>x===values[i]);
 }catch{return false}
}
function renderCards(){
 const n=index(),words=t();
 elem('local-interest-note').textContent=words.note + ' ' + ['별도 출시 알림은 앱 소개에서 신청할 수 있습니다.','You can also request a separate release alert inside the preview.','アプリ紹介から別途リリース通知を申し込めます。','在应用介绍中还可单独申请发布通知。','Отдельное уведомление о выпуске можно запросить в описании приложения.','Maaari ring humiling ng hiwalay na release alert sa preview.'][n];
 cards.forEach(card=>{
  const app=appData[card.dataset.app];if(!app)return;
  card.querySelector('.coming-badge').textContent=words.badge;
  card.querySelector('h2').textContent=app.titles[n];
  card.querySelector('p').textContent=app.shorts[n];
  const b=card.querySelector('.interest-open');
  b.textContent=words.open;b.disabled=false;
  b.setAttribute('aria-label',words.open+' · '+app.titles[n]);
 });
}
function renderButtons(){
 const words=t(),saved=selected();
 dialog.querySelectorAll('[data-interest-platform]').forEach(button=>{
  const platform=button.dataset.interestPlatform;
  const active=saved.has(currentApp+':'+platform);
  const name=platform==='android'?'Android':'iPhone';
  button.textContent=name+' · '+(active?words.remove:words.save);
  button.setAttribute('aria-pressed',String(active));
 });
}
function renderDialog(){
 if(!currentApp||!appData[currentApp])return;
 const app=appData[currentApp],n=index(),words=t();
 dialog.dataset.alertApp=currentApp;
 elem('interest-icon').src=app.icon;elem('interest-title').textContent=app.titles[n];
 elem('interest-short').textContent=app.shorts[n];
 elem('interest-android').textContent=words.android;elem('interest-ios').textContent=words.ios;
 elem('interest-preview-title').textContent=words.preview;
 const previewNotes=[currentApp==='bdayori'?words.rendered:'',app.fallback[n]?words.fallback:''].filter(Boolean);
 elem('interest-preview-note').textContent=previewNotes.join(' ');
 elem('interest-preview-note').hidden=!previewNotes.length;
 const gallery=elem('interest-gallery');
 gallery.replaceChildren(...app.screens[n].map((src,i)=>{
  const img=document.createElement('img');
  img.src=src;img.alt=app.titles[n]+' · '+words.alt+' '+(i+1);img.width=1080;img.height=1920;
  img.decoding='async';return img;
 }));
 elem('interest-heading').textContent=words.interest;elem('interest-disclaimer').textContent=words.disclaimer;
 elem('interest-test').href=app.test;elem('interest-test').textContent=words.test;
 elem('interest-close').textContent=words.close;elem('interest-status').textContent='';
 renderButtons();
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
function closeDialog(){
 if(typeof dialog.close==='function'&&dialog.open)dialog.close();
 else {dialog.removeAttribute('open');currentApp=null;opener?.focus();}
}
elem('interest-close').addEventListener('click',closeDialog);
dialog.addEventListener('close',()=>{currentApp=null;opener?.focus()});
dialog.addEventListener('click',event=>{if(event.target===dialog)closeDialog()});
dialog.querySelectorAll('[data-interest-platform]').forEach(button=>{
 button.addEventListener('click',()=>{
  const k=currentApp+':'+button.dataset.interestPlatform;if(!valid.has(k))return;
  const next=selected(),wasSelected=next.has(k);
  if(wasSelected)next.delete(k);else next.add(k);
  const words=t();
  elem('interest-status').textContent=saveSelection(next)?(wasSelected?words.removed:words.saved):words.error;
  renderButtons();
 });
});
select.addEventListener('change',()=>{renderCards();if(currentApp)renderDialog()});
window.addEventListener('storage',e=>{if((e.key===key||e.key===null)&&currentApp)renderButtons()});
renderCards();
})();
