export const BASE='https://gkimmulti-ui.github.io';
const PUBLIC_SITE='https://kennethapps.com';
export const LOCALES=['ko','en','ja','zh','ru','fil','hi','es','pt','fr','de','id'];
export const LANG={
 ko:{title:'케네스 앱 도우미',sub:'앱 추천 · 다운로드 · 출시 소식',welcome:'안녕하세요! 어떤 앱을 찾고 계신가요? 앱 기능, 다운로드, 출시 예정 앱을 물어보세요.',placeholder:'어떤 앱이 필요하세요?',send:'보내기',close:'접기',open:'챗봇 열기',clear:'대화 지우기',thinking:'앱 정보를 찾는 중…',privacy:'개인정보·연락처·비밀번호를 입력하지 마세요. 대화는 자동 저장되지 않습니다. 직접 공유한 질문만 별도 보관합니다. AI 답변을 위해 Cloudflare로 질문을 전송할 수 있습니다.',recommend:'관련 앱을 찾았어요. 공식 홈페이지 정보를 확인해 보세요.',unknown:'공식 앱 목록에서 확인할 수 없는 질문이에요. 앱 이름이나 필요한 기능을 알려주세요.',upcoming:'출시 예정과 비공개 테스트 정보입니다. 정식 출시 일정은 확정되지 않았습니다.',alert:'출시 알림은 공식 출시 예정 페이지에서 신청할 수 있어요. 스토어 공식 사전 등록과는 다릅니다.',listed:'공개 스토어 등록',closed:'Android 비공개 테스트 · iPhone 예정',pending:'공개 확인 중',detail:'앱 소개',up:'출시 예정 · 알림',play:'Google Play',apple:'App Store',ai:'AI 추천 · 공식 앱 정보',faq:'기본 안내 · AI 미사용',input:'질문은 240자 이내로 입력해 주세요.',private:'개인정보로 보이는 내용을 지우고 다시 질문해 주세요.',chips:['앱 추천','출시 예정 앱','출시 알림']},
 en:{title:'Kenneth App assistant',sub:'Recommendations · downloads · releases',welcome:'Hi! Which app are you looking for? Ask about app features, download links, or upcoming releases.',placeholder:'What kind of app do you need?',send:'Send',close:'Collapse',open:'Open assistant',clear:'Clear conversation',thinking:'Searching official app information…',privacy:'Do not enter personal details, contacts or passwords. Only questions you choose to share are saved. Your question may be sent to Cloudflare for AI assistance.',recommend:'These apps match your request. Explore official app information below.',unknown:'I could not verify that in the official app catalog. Tell me an app name or a feature you need.',upcoming:'Upcoming and closed-test apps. Public release dates are not confirmed.',alert:'Request release alerts on our upcoming-app page. These are not official store pre-orders.',listed:'Public store listing',closed:'Android closed test · iPhone planned',pending:'Public availability pending',detail:'App details',up:'Upcoming · alerts',play:'Google Play',apple:'App Store',ai:'AI recommendation · official app data',faq:'Basic guidance · no AI',input:'Please keep your question within 240 characters.',private:'Remove information that appears personal and ask again.',chips:['Recommend an app','Upcoming apps','Release alerts']},
 ja:{title:'Kenneth App アシスタント',sub:'おすすめ・ダウンロード・公開情報',welcome:'こんにちは。アプリの機能、ダウンロード、公開予定について質問してください。',placeholder:'どんなアプリをお探しですか？',send:'送信',close:'折りたたむ',open:'アシスタントを開く',clear:'会話を消去',thinking:'公式アプリ情報を確認中…',privacy:'個人情報・連絡先・パスワードは入力しないでください。自分で共有した質問のみ保存します。AI回答のため質問がCloudflareに送信される場合があります。',recommend:'関連アプリはこちらです。公式情報をご確認ください。',unknown:'公式アプリ一覧から確認できません。アプリ名や必要な機能を教えてください。',upcoming:'公開予定・クローズドテスト。正式公開日は未確定です。',alert:'公開予定ページから通知を申請できます。ストアの公式予約ではありません。',listed:'公開ストア掲載',closed:'Android クローズドテスト・iPhone予定',pending:'公開確認中',detail:'アプリ紹介',up:'公開予定・通知',play:'Google Play',apple:'App Store',ai:'AIおすすめ・公式情報',faq:'基本案内・AI未使用',input:'240文字以内で入力してください。',private:'個人情報と思われる箇所を削除してください。',chips:['アプリおすすめ','公開予定アプリ','公開通知']},
 zh:{title:'Kenneth App 助手',sub:'推荐 · 下载 · 发布消息',welcome:'你好！欢迎询问应用功能、下载链接与即将发布的应用。',placeholder:'你需要什么应用？',send:'发送',close:'收起',open:'打开助手',clear:'清空对话',thinking:'正在查找官方应用信息…',privacy:'请勿输入个人信息、联系方式或密码。仅保存您主动分享的问题。问题可能发送给 Cloudflare 以提供 AI 协助。',recommend:'以下是相关应用，详情以官方信息为准。',unknown:'官方应用目录中无法确认此问题。请提供应用名称或所需功能。',upcoming:'即将推出及封闭测试应用；正式发布日期尚未确认。',alert:'可在发布预告页面申请通知，并非商店官方预订。',listed:'公开商店页面',closed:'Android 封闭测试 · iPhone 计划推出',pending:'正在确认公开状态',detail:'应用介绍',up:'发布预告 · 通知',play:'Google Play',apple:'App Store',ai:'AI 推荐 · 官方资料',faq:'基本指引 · 未使用 AI',input:'问题请限制在240字以内。',private:'请移除疑似个人信息后重试。',chips:['推荐应用','即将推出的应用','发布通知']},
 ru:{title:'Помощник Kenneth App',sub:'Рекомендации · загрузки · релизы',welcome:'Здравствуйте! Спросите о функциях, загрузках и будущих приложениях.',placeholder:'Какое приложение вам нужно?',send:'Отправить',close:'Свернуть',open:'Открыть помощник',clear:'Очистить диалог',thinking:'Ищем официальную информацию…',privacy:'Не вводите личные данные, контакты и пароли. Сохраняются только вопросы, которыми вы решили поделиться. Вопрос может передаваться Cloudflare для ответа ИИ.',recommend:'Подходящие приложения. Сведения из официального каталога.',unknown:'Не удалось подтвердить это в официальном каталоге. Назовите приложение или нужную функцию.',upcoming:'Будущие приложения и закрытые тесты. Даты публичного выпуска не подтверждены.',alert:'Уведомления можно запросить на странице будущих релизов. Это не официальный предзаказ магазина.',listed:'Публичная страница магазина',closed:'Закрытый тест Android · iPhone планируется',pending:'Публичная доступность уточняется',detail:'Об приложении',up:'Релизы · уведомления',play:'Google Play',apple:'App Store',ai:'Рекомендация ИИ · официальный каталог',faq:'Базовая справка · без ИИ',input:'До 240 символов, пожалуйста.',private:'Удалите вероятные личные данные и повторите запрос.',chips:['Посоветуйте приложение','Будущие приложения','Уведомления о выпуске']},
 fil:{title:'Kenneth App assistant',sub:'Mga rekomendasyon · download · release',welcome:'Kumusta! Magtanong tungkol sa gamit, download, o paparating na app.',placeholder:'Anong app ang kailangan mo?',send:'Ipadala',close:'Isara',open:'Buksan ang assistant',clear:'Burahin ang usapan',thinking:'Naghahanap ng opisyal na impormasyon…',privacy:'Huwag ilagay ang personal na impormasyon, contact o password. Mga tanong lang na pinili mong ibahagi ang ise-save. Maaaring ipadala ang tanong sa Cloudflare para sa AI.',recommend:'Narito ang mga app na tugma sa iyong tanong. Tingnan ang opisyal na detalye.',unknown:'Hindi ito nakumpirma sa opisyal na katalogo. Sabihin ang pangalan o tampok na kailangan mo.',upcoming:'Paparating at closed-test na app. Hindi pa kumpirmado ang petsa ng public release.',alert:'Humiling ng release alert sa upcoming page. Hindi ito opisyal na pre-order sa store.',listed:'Pampublikong store listing',closed:'Android closed test · planong iPhone',pending:'Kinukumpirma ang public availability',detail:'Detalye ng app',up:'Paparating · mga abiso',play:'Google Play',apple:'App Store',ai:'AI na rekomendasyon · opisyal na datos',faq:'Pangunahing gabay · walang AI',input:'Hanggang 240 character lamang.',private:'Alisin ang mukhang personal na impormasyon at magtanong muli.',chips:['Magrekomenda ng app','Paparating na app','Release alert']}
};
export const words=l=>LANG[l]||LANG.en;
export const norm=x=>String(x||'').normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim();
export function language(q,hint='en'){
 if(/[가-힣ㄱ-ㅎㅏ-ㅣ]/u.test(q))return'ko';
 if(/[ぁ-んァ-ヶ]/u.test(q))return'ja';
 if(/[А-Яа-яЁё]/u.test(q))return'ru';
 if(/[\u0900-\u097f]/u.test(q))return'hi';
 if(/[\u3400-\u9fff]/u.test(q))return'zh';
 if(/\b(ako|anong|aling|mga|gusto|para sa|kailangan|magrekomenda|paparating|salamat|paano|hanap)\b/i.test(q))return'fil';
 if(/\b(what|which|recommend|want|need|download|app for|how|where|please)\b/i.test(q))return'en';
 if(/^[\p{Script=Latin}\p{P}\p{N}\s]+$/u.test(q)&&q.trim().split(/\s+/).length>=2&&['ko','ja','zh','ru'].includes(hint))return'en';
 return LOCALES.includes(hint)?hint:'en';
}
export function privateText(q){return /[\w.+-]+@[\w.-]+\.[a-z]{2,}|(?:\+?\d[\s.-]?){9,}|https?:\/\/|password\s*[:=]|비밀번호\s*[:=]/iu.test(q)}
export function intent(q){
 const s=norm(q);
 if(/출시\s*알림|출시\s*통지|release\s*(alert|notification)|公開通知|发布通知|уведомлени|abiso|release alert/u.test(s))return'alert';
 if(/출시\s*예정|출시\s*준비|신작|upcoming|coming soon|closed test|公開予定|リリース予定|即将|封闭测试|будущ|скоро|paparating/u.test(s))return'upcoming';
 return'app';
}
const stop=new Set(['app','apps','recommend','need','want','find','for','the','you','and','what','with','download','a','an','is','can','me','please','앱','추천','어플','다운로드','하고','싶어요','해줘','싶어','어떤','앱을']);
function terms(q){return norm(q).split(/[\s.,!?;:()\-_/]+/u).filter(t=>t.length>1&&!stop.has(t)).slice(0,20);}
const groups={
 life:/일상|습관|친구|캐릭터|고양이|cat|companion|habit|diary|ペット|猫|кот|kaibigan|pusa/u,
 photo:/사진|카메라|photo|camera|사진첩|画像|相机|фото|larawan/u,
 faith:/기도|성경|예수|신앙|bible|jesus|faith|prayer|聖書|圣经|библи|panalangin/u,
 tools:/도구|계산|타이머|tool|timer|calculator|計算|计算|таймер|kalkula/u,
 play:/게임|game|遊び|游戏|игр|laro/u,
 design:/디자인|픽셀|가구|design|pixel|furniture|家具|дизайн/u,
 learning:/학습|여행|언어|learn|language|travel phrase|旅行|语言|学習|学习|учеб|wika/u
};
export function rank(q,catalog,l){
 const s=norm(q), ts=terms(q);
 return (catalog.apps||[]).map(a=>{
  const names=[a.slug,...Object.values(a.name||{})].map(norm).filter(Boolean);
  const exact=names.some(n=>n.length>=3&&s.includes(n));
  const hay=norm([a.slug,...Object.values(a.name||{}),a.description?.[l],a.description?.en,a.category?.[l],a.tag?.[l],a.tag?.en].join(' '));
  let score=exact?50:0;
  for(const t of ts){if(hay.includes(t))score+=Math.min(8,t.length+1);else if(t.length>=3&&/[가-힣ぁ-んァ-ヶ\u3400-\u9fff]/u.test(t)){for(let i=0;i<t.length-1;i++)if(hay.includes(t.slice(i,i+2)))score+=0.7;}}
  if(groups[a.group]?.test(s))score+=2;
  return {a,score,exact};
 }).filter(x=>x.score>=2).sort((a,b)=>b.score-a.score).slice(0,8);
}
function safeUrl(value,type){
 try{const u=new URL(value);if(u.protocol!=='https:'||u.username||u.password)return null;
  if(type==='detail'&&(u.origin===BASE||u.origin===PUBLIC_SITE)&&/^\/(?:apps|upcoming)\/[a-z0-9-]+\/$/.test(u.pathname)&&!u.search&&!u.hash)return PUBLIC_SITE+u.pathname;
  if(type==='play'&&u.hostname==='play.google.com'&&u.pathname==='/store/apps/details'&&/^[a-z0-9_.]+$/i.test(u.searchParams.get('id')||''))return 'https://play.google.com/store/apps/details?id='+u.searchParams.get('id');
  if(type==='apple'&&u.hostname==='apps.apple.com'&&/\/id\d+\/?$/.test(u.pathname))return u.origin+u.pathname;
 }catch{}return null;
}
export function safeCatalog(raw){if(raw?.schema!==1||!Array.isArray(raw.apps)||raw.apps.length>100)throw Error('catalog');return raw;}
export function responseFor(q,catalog,l,selected,mode='faq'){
 const tr=words(l),kind=intent(q), ranked=rank(q,catalog,l);
 let apps=[];let message=tr.unknown,links=[];
 if(kind==='alert'){message=tr.alert;links=[{label:tr.up,url:PUBLIC_SITE+'/upcoming/?lang='+encodeURIComponent(l)}];}
 else if(kind==='upcoming'){apps=catalog.apps.filter(a=>['closed','pending'].includes(a.status));message=tr.upcoming;links=[{label:tr.up,url:PUBLIC_SITE+'/upcoming/?lang='+encodeURIComponent(l)}];}
 else {
  if(selected)apps=selected.map(id=>catalog.apps.find(a=>a.slug===id)).filter(Boolean).slice(0,3);
  else if(ranked.length&&ranked[0].score>=2)apps=ranked.filter(x=>x.score>=Math.max(2,ranked[0].score*.45)).slice(0,3).map(x=>x.a);
  if(apps.length)message=tr.recommend;
 }
 const cards=apps.map(a=>({slug:a.slug,name:String(a.name?.[l]||a.name?.en||a.slug).slice(0,100),description:String(a.description?.[l]||a.description?.en||'').slice(0,360),status:tr[a.status]||tr.pending,links:[{label:tr.detail,url:safeUrl(a.detail,'detail')},{label:tr.play,url:a.status==='listed'?safeUrl(a.play,'play'):null},{label:tr.apple,url:a.status==='listed'?safeUrl(a.apple,'apple'):null}].filter(x=>x.url)}));
 return {mode,lang:l,message,cards,links,source:PUBLIC_SITE+'/data/public-app-catalog.json'};
}
