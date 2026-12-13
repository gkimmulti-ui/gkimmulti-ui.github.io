// Public-site metadata only. Called by the main static build.
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),data=JSON.parse(fs.readFileSync(path.join(root,'data/apps.json'),'utf8'));
const publicData=JSON.parse(fs.readFileSync(path.join(root,'data/public-app-catalog.json'),'utf8'));
const locales=['ko','en','ja','zh','ru','fil','hi','es','pt','fr','de','id'];
const pick=(o,max)=>Object.fromEntries(locales.map(l=>[l,String(o?.[l]||o?.en||o?.ko||'').slice(0,max)]));
const base='https://gkimmulti-ui.github.io';
const publicRows=new Map(publicData.apps.map(a=>[a.slug,a]));
const apps=data.filter(a=>publicRows.has(a.slug)).map(a=>{
 const r=publicRows.get(a.slug);
 return {slug:a.slug,name:pick(a.name,100),description:pick(a.desc,360),group:a.group,category:pick(a.category,80),
 tag:pick(Object.fromEntries(locales.map(l=>[l,(a.tags?.[l]||[]).join(' ')])),100),
 status:'listed',detail:r.detailUrl||base+'/apps/'+a.slug+'/',
 play:r.stores.googlePlay.status==='listed'?r.stores.googlePlay.url:null,
 apple:r.stores.appStore.status==='listed'?r.stores.appStore.url:null};
});
const upcoming=fs.readFileSync(path.join(root,'upcoming/index.html'),'utf8');
const upcomingRows=[
 ['bdayori','closed','Bdayori','생일 알림과 사진 카드, 케이크, 음악','Birthday reminders, photo cards, cake and music','誕生日リマインダー、写真カード、ケーキ、音楽','生日提醒、照片贺卡、蛋糕和音乐','Напоминания о днях рождения, фотокарточки, торт и музыка','Mga paalala sa kaarawan, photo card, cake at musika'],
 ['christ-miles','closed','Christ Miles','걸음 기록, 성경 이야기와 음성 묵상','Step records, Bible stories and spoken reflection','歩数記録、聖書の物語と音声の黙想','步数记录、圣经故事和语音默想','Запись шагов, библейские истории и озвученные размышления','Mga hakbang, kuwento ng Bibliya at pagninilay'],
 ['boopiri','pending','Boopiri','귀여운 유령 친구들과 숨바꼭질','Hide-and-seek with ghost companions','おばけの仲間とかくれんぼ','与幽灵伙伴玩捉迷藏','Прятки с друзьями-привидениями','Taguan kasama ang mga kaibigang multo'],
 ["wearsays","closed","Wear Says","날씨에 맞는 옷차림, 준비물, 가족 캐릭터의 한마디","Weather-based outfit and carry suggestions with family voices","天気に合う服装と持ち物を家族キャラクターが案内","按天气推荐穿搭和携带物品，附家庭角色寄语","Советы по одежде и вещам по погоде от семейных персонажей","Mga mungkahing damit at gamit batay sa panahon"],
 ["pausepip","closed","PausePip","스트레칭, 물 마시기, 눈 휴식과 자세 알림","Stretching, hydration, eye breaks and posture reminders","ストレッチ、水分補給、目の休憩と姿勢のリマインダー","拉伸、喝水、眼睛休息和姿势提醒","Напоминания о растяжке, воде, отдыхе глаз и осанке","Mga paalala sa pag-stretch, pag-inom at pagpapahinga"],
 ["questmio","closed","QuestMio","하루 미션을 기록하며 캐릭터와 컬렉션을 모아요","Record daily missions and unlock character collections","毎日のミッションを記録し、キャラクターを集める","记录每日任务并解锁角色收藏","Записывайте ежедневные задания и собирайте персонажей","Itala ang araw-araw na misyon at mangolekta ng mga karakter"]
];
for(const [slug,status,name,...descs] of upcomingRows){
 if(publicRows.has(slug)||!upcoming.includes('class="coming-card" data-app="'+slug+'"'))continue;
 apps.push({slug,name:pick({ko:name,en:name},100),description:pick(Object.fromEntries(locales.slice(0,6).map((l,i)=>[l,descs[i]])),360),group:slug==='christ-miles'?'faith':'life',category:{},tag:{},status,detail:base+'/upcoming/'+slug+'/',play:null,apple:null});
}
const recent=JSON.parse(fs.readFileSync(path.join(root,'data/upcoming-release-history.json'),'utf8')).filter(r=>publicRows.has(r.slug));
fs.writeFileSync(path.join(root,'data/chat-catalog.json'),JSON.stringify({schema:1,apps,recent})+'\n');
console.log('Chat catalog: '+apps.length+' entries; public statuses from the current official site only.');
require('./build-chat-guides.cjs');
