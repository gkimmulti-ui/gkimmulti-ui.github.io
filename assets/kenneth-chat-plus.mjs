import {BASE,words,norm,rank,intent,responseFor,privateText} from './kenneth-chat-core.mjs';
const E={
 ko:{purpose:'어떤 용도로 앱을 찾으세요?',purposes:['일상·습관 기록','사진·영상 정리','게임·캐릭터','신앙·성경','계산·실용 도구','언어 학습'],compare:'앱 비교',guide:'사용 방법',trouble:'문제 해결',releases:'최근 출시·업데이트',ideas:'개선 제안',compareMsg:'공개 기능과 지원 스토어를 기준으로 비교합니다. 더 궁금한 앱 이름을 입력하세요.',guideMsg:'공개 앱 설명에 기재된 사용 동작입니다. 정확한 화면과 버튼은 앱 버전에 따라 달라질 수 있습니다.',troubleMsg:'앱을 먼저 종료 후 다시 열고, 공식 스토어에서 업데이트 여부를 확인하세요. 데이터 삭제·재설치는 기록 손실 위험이 있어 권하지 않습니다.',troubleAsk:'기기 종류(Android/iPhone), OS 버전, 정확한 증상을 알려주세요. 확인된 설명 외에는 해결을 보장하지 않습니다.',limit:'공식 안내의 관련 조건',releaseMsg:'홈페이지에 공개된 출시·버전 안내입니다. 실제 최신 버전과 국가별 배포 여부는 스토어에서 확인하세요.',noGuide:'이 앱의 구체적인 사용 순서는 아직 공개 자료에서 확인되지 않았습니다. 앱 소개를 확인해 주세요.',features:'공개 기능',stores:'확인된 스토어',steps:'사용 동작',date:'공개 확인일',ideaTitle:'앱 개선 또는 새 앱 아이디어',ideaType:'제안 종류',feature:'기존 앱 개선',newApp:'새 앱 아이디어',app:'관련 앱 (선택)',none:'미선택',ideaPlaceholder:'개선할 기능이나 새 앱 아이디어만 적어주세요 (20~400자).',consent:'이 제안을 검토용으로 저장하는 데 동의합니다. 이름, 연락처, 비밀번호 등 개인 정보는 포함하지 않았습니다.',submit:'제안 보내기',cancel:'취소',submitted:'제안이 검토 목록에 저장됐습니다. 답변이나 실제 반영을 보장하지 않습니다.',ideaBad:'20~400자의 개인 정보 없는 제안을 작성하고 동의해 주세요.',ideaUnavailable:'현재 제안을 저장할 수 없습니다. 잠시 후 다시 시도해주세요.',analytics:'익명 질문 유형·추천 앱·링크 클릭 수만 집계합니다. 선택 동의한 제안은 별도 검토용으로 저장됩니다.',purposePrompt:'앱 추천: ',comparePrompt:'앱 비교: ',guidePrompt:'사용 방법: ',troublePrompt:'문제 해결: ',releasePrompt:'최근 출시·업데이트'},
 en:{purpose:'What do you need an app for?',purposes:['Daily life & habits','Photo/video organization','Games & characters','Faith & Bible','Calculators & practical tools','Language learning'],compare:'Compare apps',guide:'How to use',trouble:'Troubleshooting',releases:'Recent releases & updates',ideas:'Send an idea',compareMsg:'Compare published features and confirmed store listings. Ask about an app by name for details.',guideMsg:'These actions come from the published app description. Exact screens and buttons may vary by app version.',troubleMsg:'Close and reopen the app, then check the official store for available updates. Avoid deleting data or reinstalling if you need to preserve records.',troubleAsk:'Tell me your device (Android/iPhone), OS version and exact symptom. A solution outside verified guidance is not guaranteed.',limit:'Relevant official conditions',releaseMsg:'Release and version information published on this site. Check the store for the actual latest version and availability in your region.',noGuide:'Detailed usage steps have not been verified in public information. See the app details.',features:'Published features',stores:'Confirmed stores',steps:'Usage actions',date:'Public verification date',ideaTitle:'App improvement or new app idea',ideaType:'Suggestion type',feature:'Improve an existing app',newApp:'New app idea',app:'Related app (optional)',none:'None',ideaPlaceholder:'Describe only the feature or app idea (20–400 characters).',consent:'I agree to save this suggestion for review. It contains no name, contact details, passwords or other personal information.',submit:'Submit idea',cancel:'Cancel',submitted:'Your suggestion was saved for review. A reply or implementation is not promised.',ideaBad:'Write 20–400 characters without personal information and give consent.',ideaUnavailable:'The suggestion could not be saved. Please try again later.',analytics:'Only anonymous question categories, recommended app IDs and link-click counts are aggregated. Consented ideas are stored separately for review.',purposePrompt:'Recommend apps for ',comparePrompt:'Compare apps: ',guidePrompt:'How to use ',troublePrompt:'Troubleshooting: ',releasePrompt:'Recent releases and updates'},
 ja:{purpose:'どんな用途のアプリをお探しですか？',purposes:['日常・習慣記録','写真・動画整理','ゲーム・キャラクター','信仰・聖書','計算・便利ツール','言語学習'],compare:'アプリ比較',guide:'使い方',trouble:'問題解決',releases:'最近の公開・更新',ideas:'改善提案',compareMsg:'公開されている機能・ストア情報を比較します。詳しくはアプリ名を入力してください。',guideMsg:'公開説明に記載された操作です。画面やボタンはバージョンによって異なります。',troubleMsg:'アプリを閉じて開き直し、公式ストアで更新を確認してください。記録を残すにはデータ削除や再インストールを避けてください。',troubleAsk:'端末（Android/iPhone）、OSバージョン、症状を教えてください。確認済み情報以外の解決は保証しません。',limit:'関連する公式条件',releaseMsg:'このサイトの公開・更新情報です。最新バージョンや地域別提供はストアで確認してください。',noGuide:'具体的な手順は公開資料で確認できません。アプリ紹介を参照してください。',features:'公開機能',stores:'確認済みストア',steps:'操作内容',date:'公開確認日',ideaTitle:'改善案・新しいアプリ案',ideaType:'提案の種類',feature:'既存アプリの改善',newApp:'新しいアプリ',app:'関連アプリ（任意）',none:'未選択',ideaPlaceholder:'機能やアプリの提案だけを入力（20〜400文字）。',consent:'検討用に提案を保存することに同意します。氏名、連絡先、パスワードなどの個人情報は含めません。',submit:'提案を送信',cancel:'取消',submitted:'提案を検討用に保存しました。返信や実装は保証しません。',ideaBad:'個人情報を除いた20〜400文字の提案を入力し、同意してください。',ideaUnavailable:'保存できませんでした。後でお試しください。',analytics:'質問の種類、推薦アプリID、リンククリックの匿名件数を集計します。任意の提案は別途保存します。',purposePrompt:'おすすめアプリ：',comparePrompt:'アプリ比較：',guidePrompt:'使い方：',troublePrompt:'問題解決：',releasePrompt:'最近の公開・更新'},
 zh:{purpose:'您需要什么用途的应用？',purposes:['日常与习惯记录','照片视频整理','游戏与角色','信仰与圣经','计算与实用工具','语言学习'],compare:'应用比较',guide:'使用方法',trouble:'问题排查',releases:'近期发布与更新',ideas:'提交建议',compareMsg:'根据公开功能与已确认的商店页面进行比较。输入应用名称可查看详情。',guideMsg:'以下操作来自公开应用说明。具体界面和按钮可能因版本而异。',troubleMsg:'请关闭并重新打开应用，在官方商店查看更新。若要保留记录，请避免清除数据或重新安装。',troubleAsk:'请说明设备类型（Android/iPhone）、系统版本及具体问题。未确认的方法不保证有效。',limit:'相关官方条件',releaseMsg:'本站公布的发布与版本信息。实际最新版本及各地区可用性请查看商店。',noGuide:'公开信息中未确认详细操作。请查看应用介绍。',features:'公开功能',stores:'已确认商店',steps:'操作方式',date:'公开确认日期',ideaTitle:'应用改进或新应用建议',ideaType:'建议类型',feature:'改进现有应用',newApp:'新应用创意',app:'相关应用（可选）',none:'不选择',ideaPlaceholder:'仅描述功能或应用创意（20–400字）。',consent:'我同意保存建议供审核，不包含姓名、联系方式、密码等个人信息。',submit:'提交建议',cancel:'取消',submitted:'建议已保存供审核，不保证回复或实现。',ideaBad:'请输入20–400字且不含个人信息的建议并同意保存。',ideaUnavailable:'暂时无法保存建议，请稍后再试。',analytics:'仅汇总匿名问题类别、推荐应用ID和链接点击次数。同意提交的建议单独保存供审核。',purposePrompt:'推荐应用：',comparePrompt:'应用比较：',guidePrompt:'使用方法：',troublePrompt:'问题排查：',releasePrompt:'近期发布与更新'},
 ru:{purpose:'Для чего вам нужно приложение?',purposes:['Повседневность и привычки','Фото и видео','Игры и персонажи','Вера и Библия','Практические инструменты','Изучение языков'],compare:'Сравнить приложения',guide:'Как пользоваться',trouble:'Устранение проблем',releases:'Недавние релизы и обновления',ideas:'Предложить идею',compareMsg:'Сравнение опубликованных функций и подтверждённых магазинов. Укажите название для подробностей.',guideMsg:'Действия взяты из публичного описания. Экраны и кнопки могут различаться в зависимости от версии.',troubleMsg:'Закройте и откройте приложение, затем проверьте обновления в официальном магазине. Не удаляйте данные и не переустанавливайте приложение, если нужно сохранить записи.',troubleAsk:'Укажите устройство Android/iPhone, версию ОС и симптом. Решение за пределами подтверждённой информации не гарантируется.',limit:'Относящиеся официальные условия',releaseMsg:'Информация о релизах и версиях опубликована на сайте. Актуальную версию и доступность в вашей стране проверяйте в магазине.',noGuide:'Подробные шаги не подтверждены в публичной информации. См. описание.',features:'Опубликованные функции',stores:'Подтверждённые магазины',steps:'Действия',date:'Дата подтверждения публикации',ideaTitle:'Улучшение или новое приложение',ideaType:'Тип предложения',feature:'Улучшить приложение',newApp:'Идея нового приложения',app:'Приложение (необязательно)',none:'Не выбрано',ideaPlaceholder:'Опишите только функцию или идею (20–400 знаков).',consent:'Согласен сохранить предложение для рассмотрения. Оно не содержит имени, контактов, паролей или других личных данных.',submit:'Отправить идею',cancel:'Отмена',submitted:'Предложение сохранено. Ответ или реализация не гарантируются.',ideaBad:'Введите 20–400 знаков без личных данных и подтвердите согласие.',ideaUnavailable:'Не удалось сохранить предложение. Повторите позже.',analytics:'Анонимно суммируются только категории вопросов, ID приложений и клики. Согласованные предложения хранятся отдельно.',purposePrompt:'Посоветуйте приложения для: ',comparePrompt:'Сравнить: ',guidePrompt:'Как пользоваться: ',troublePrompt:'Устранение проблем: ',releasePrompt:'Недавние релизы и обновления'},
 fil:{purpose:'Para saan mo kailangan ang app?',purposes:['Araw-araw at habits','Ayusin ang photo at video','Game at mga karakter','Pananampalataya at Bibliya','Praktikal na tools','Pag-aaral ng wika'],compare:'Ihambing ang app',guide:'Paano gamitin',trouble:'Pag-aayos ng problema',releases:'Mga bagong release at update',ideas:'Magmungkahi ng ideya',compareMsg:'Ihambing ang mga opisyal na tampok at kumpirmadong store. Sabihin ang pangalan para sa detalye.',guideMsg:'Ang mga hakbang ay mula sa pampublikong paglalarawan. Maaaring mag-iba ang screen at button ayon sa bersyon.',troubleMsg:'Isara at buksan muli ang app, at tingnan ang update sa opisyal na store. Iwasang burahin ang data o muling mag-install kung kailangan mong itago ang mga tala.',troubleAsk:'Sabihin ang device (Android/iPhone), OS version at sintomas. Hindi garantisado ang solusyong lampas sa opisyal na impormasyon.',limit:'Kaugnay na opisyal na kondisyon',releaseMsg:'Impormasyon ng release at version sa site. Tingnan ang store para sa pinakabagong version at availability sa iyong rehiyon.',noGuide:'Hindi pa kumpirmado ang detalyadong hakbang sa pampublikong impormasyon. Tingnan ang detalye ng app.',features:'Mga opisyal na tampok',stores:'Kumpirmadong stores',steps:'Mga hakbang',date:'Petsa ng kumpirmasyon',ideaTitle:'Pagpapahusay o bagong app',ideaType:'Uri ng mungkahi',feature:'Ayusin ang umiiral na app',newApp:'Ideya para sa bagong app',app:'Kaugnay na app (opsyonal)',none:'Wala',ideaPlaceholder:'Ilarawan lamang ang feature o ideya (20–400 character).',consent:'Pumapayag akong i-save ang mungkahi para sa review. Walang pangalan, contact, password o personal na impormasyon.',submit:'Ipadala ang ideya',cancel:'Kanselahin',submitted:'Nai-save ang mungkahi para sa review. Hindi garantisado ang sagot o implementasyon.',ideaBad:'Maglagay ng 20–400 character na walang personal na datos at pumayag.',ideaUnavailable:'Hindi ma-save ang mungkahi. Subukang muli mamaya.',analytics:'Pinagsasama-sama lamang ang anonymous na kategorya, app ID at bilang ng click. Ang kusang mungkahi ay hiwalay na sine-save.',purposePrompt:'Magrekomenda ng app para sa ',comparePrompt:'Ihambing ang app: ',guidePrompt:'Paano gamitin: ',troublePrompt:'Pag-aayos ng problema: ',releasePrompt:'Mga bagong release at update'}
};
export const extra=l=>E[l]||E.en;
export function classify(q){
 const s=norm(q),old=intent(q);
 if(old==='alert')return'alerts';
 if(old==='upcoming')return'releases';
 if(/비교|차이|compare|versus|\bvs\b|比較|对比|比较|сравн|ihambing/u.test(s))return'compare';
 if(/사용\s*방법|사용법|어떻게\s*(쓰|사용|하)|how to (use|start)|instructions|使い方|使用方法|怎么用|如何使用|как пользоваться|как использовать|paano gamitin/u.test(s))return'guide';
 if(/안\s*(돼|되|나와|켜|떠|보여)|오류|문제\s*해결|먹통|작동하지|튕|실행\s*안|troubleshoot|not work|not open|crash|problem|error|doesn.t work|動か|表示され|不具合|打不开|不能|出错|问题|не работа|ошибк|hindi gumagana|problema/u.test(s))return'troubleshoot';
 if(/최근\s*출시|신규\s*출시|출시일|언제\s*출시|언제\s*나와|업데이트|버전|new release|recent release|latest version|release date|when.*releas|update|リリース|更新|发布|版本|релиз|обновлен|версия|bagong release|update/u.test(s))return'releases';
 return'recommend';
}
// For a concrete requested animal/character, exclude merely generic companions.
const precise=[
 /고양이|\bcat(?:s| companion)?\b|猫|ねこ|кот|pusa/iu,
 /공룡|\bdino(?:saur)?s?\b|恐竜|恐龙|динозавр|dinosauro/iu,
 /드래곤|용 키우|\bdragon\b|ドラゴン|龙|дракон|dragon/iu,
 /로봇|\brobot\b|ロボット|机器人|робот/iu,
 /수족관|aquarium|水族館|水族箱|аквариум/iu,
 /모스부호|morse code|モールス|摩斯|морзе/iu,
 /뜨개질|knitting|編み物|编织|вязани|pagniniting/iu
];
export function strictRank(q,data,l){
 const ranked=rank(q,data,l),s=norm(q),patterns=precise.filter(re=>re.test(s));
 if(!patterns.length||ranked.some(x=>x.exact))return ranked;
 return ranked.filter(x=>{const a=x.a,hay=[a.slug,...Object.values(a.name||{}),a.description?.[l],a.description?.en,a.tag?.[l],a.tag?.en].join(' ');return patterns.some(re=>re.test(hay));});
}
const exactMatches=(q,data,l)=>rank(q,data,l).filter(x=>x.exact).map(x=>x.a);
function card(a,data,l){return responseFor(a.slug,data,l,[a.slug]).cards[0];}
function detailFor(guides,slug,l){
 const g=guides?.apps?.[slug]||{};return {steps:g.usage?.[l]||g.usage?.en||[],limits:g.limits?.[l]||g.limits?.en||[],version:g.version?.[l]||g.version?.en||''};
}
const groups=['life','photo','play','faith','tools','learning'];
const isPurpose=(q,l)=>extra(l).purposes.findIndex(p=>norm(q).includes(norm(p)));
function pick(q,data,l,n=3,purpose=false){
 const exact=exactMatches(q,data,l);if(exact.length>=1)return exact.slice(0,n);
 const ix=isPurpose(q,l);if(ix>=0)return data.apps.filter(a=>a.group===groups[ix]&&a.status==='listed').slice(0,n);
 const r=strictRank(q,data,l);return r.filter(x=>x.score>=Math.max(2,(r[0]?.score||0)*.45)).slice(0,n).map(x=>x.a);
}
function relevantLimits(q,list){
 const s=norm(q),screen=/화면|바탕|잠금|screen|overlay|画面|屏幕|экран|screen/iu.test(s),notify=/알림|notification|通知|уведомлен|abiso/iu.test(s),sync=/복원|백업|restore|backup|復元|恢复|восстанов/iu.test(s);
 const score=t=>(screen&&/다른 앱 위|표시|화면 꺼|잠금|overlay|screen|permission|画面|屏幕|экран|pahintulot/iu.test(t)?3:0)+(notify&&/알림|notification|通知|уведомлен|abiso/iu.test(t)?3:0)+(sync&&/복원|백업|restore|backup|復元|恢复|восстанов/iu.test(t)?3:0);
 return [...list].sort((a,b)=>score(b)-score(a)).slice(0,2);
}
export function enriched(q,data,guides,l,selected=null,mode='faq'){
 const T=extra(l),kind=classify(q),old=intent(q);
 const basic=responseFor(q,data,l,selected,mode);
 let r={...basic,category:kind};
 if(kind==='alerts'||(kind==='releases'&&old==='upcoming'))return r;
 if(kind==='recommend'){
  const ix=isPurpose(q,l);
  if(!selected&&precise.some(re=>re.test(norm(q)))){const apps=pick(q,data,l,3);r={...r,message:apps.length?words(l).recommend:words(l).unknown,cards:apps.map(a=>card(a,data,l))};}
  if(ix>=0&&!selected){const apps=pick(q,data,l,3,true);r={...r,message:words(l).recommend,cards:apps.map(a=>card(a,data,l))};}
  if(!r.cards.length&&/^(앱 추천|recommend an app|アプリおすすめ|推荐应用|посоветуйте приложение|magrekomenda ng app)[?!. ]*$/iu.test(norm(q)))r={...r,message:T.purpose,cards:[],purpose:true};
  return {...r,category:r.cards.length?'recommend':r.purpose?'recommend':'unknown'};
 }
 let apps=pick(q,data,l,kind==='compare'?3:2);
 if(kind==='compare'){
  const exact=exactMatches(q,data,l);
  if(exact.length===1){apps=[exact[0],...data.apps.filter(a=>a.slug!==exact[0].slug&&a.group===exact[0].group&&a.status==='listed').slice(0,2)];}
  if(apps.length<2)return {...r,message:T.purpose,cards:[],purpose:true,category:'compare'};
  return {...r,message:T.compareMsg,cards:apps.map(a=>card(a,data,l)),comparison:true};
 }
 if(kind==='guide'){
  if(!apps.length)return {...r,message:words(l).unknown,cards:[],purpose:true};
  return {...r,message:T.guideMsg,cards:apps.map(a=>{const c=card(a,data,l),g=detailFor(guides,a.slug,l);return {...c,steps:g.steps.length?g.steps:[T.noGuide]};})};
 }
 if(kind==='troubleshoot'){
  return {...r,message:T.troubleMsg+' '+T.troubleAsk,cards:apps.map(a=>({...card(a,data,l),limits:relevantLimits(q,detailFor(guides,a.slug,l).limits)}))};
 }
 if(kind==='releases'){
  if(!apps.length){const recent=Array.isArray(data.recent)?data.recent.slice(0,5):[];apps=recent.map(x=>data.apps.find(a=>a.slug===x.slug)).filter(Boolean);}
  return {...r,message:T.releaseMsg+(apps.some(a=>a.status!=='listed')?' '+words(l).upcoming:''),cards:apps.map(a=>({...card(a,data,l),version:detailFor(guides,a.slug,l).version,releasedOn:data.recent?.find(x=>x.slug===a.slug)?.releasedOn||''})),links:[{label:words(l).up,url:BASE+'/upcoming/?lang='+encodeURIComponent(l)}]};
 }
 return r;
}
export function cleanIdea(input,data){
 if(!input||input.consent!==true||!['feature','new-app'].includes(input.kind)||typeof input.text!=='string')return null;
 const text=input.text.normalize('NFKC').replace(/[\u0000-\u001f\u007f]/gu,' ').replace(/\s+/g,' ').trim();
 if([...text].length<20||[...text].length>400||privateText(text)||/[<>]|\b(?:password|secret|api[ _-]?key|token)\s*[:=]|내\s*이름은|전화번호|연락처는|my name is|my phone|my email/iu.test(text))return null;
 const appSlug=input.appSlug==null||input.appSlug===''?null:String(input.appSlug);
 if(appSlug&&!data.apps.some(a=>a.slug===appSlug))return null;
 return {text,kind:input.kind,appSlug};
}
