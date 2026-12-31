const {copy}=require('../assets/season-copy.mjs');
const {ic}=require('../assets/seasonal.mjs');
const {escape,homePath,appPath}=require('../assets/home.js');
const strings={
 ko:'일상의 작은 필요를 채우는 {n}개 앱|고객센터|공지사항|1:1 문의|개인정보처리방침|이용약관|메인 화면|앱에 따라 설치 가능한 기기와 국가가 달라요.|저장한 앱|앱 저장|저장 해제|저장한 앱은 이 브라우저에서만 볼 수 있어요.|챗봇|메뉴',
 en:'{n} apps for everyday needs|Support|Notices|Contact support|Privacy policy|Terms of use|Main screen|Availability varies by device and country.|Saved apps|Save app|Unsave app|Saved only in this browser.|Chatbot|Menu',
 ja:'暮らしに役立つ{n}個のアプリ|サポート|お知らせ|お問い合わせ|プライバシーポリシー|利用規約|メイン画面|利用できる端末と国はアプリによって異なります。|保存したアプリ|保存する|保存を解除|このブラウザにのみ保存されます。|チャットボット|メニュー',
 zh:'满足日常所需的 {n} 款应用|帮助中心|公告|联系客服|隐私政策|使用条款|主画面|可用设备和国家因应用而异。|已保存的应用|保存应用|取消保存|仅保存在此浏览器中。|聊天机器人|菜单',
 ru:'{n} приложений для повседневных задач|Поддержка|Объявления|Связаться с нами|Конфиденциальность|Условия использования|Главный экран|Доступность зависит от устройства и страны.|Сохранённые приложения|Сохранить|Убрать из сохранённых|Сохраняется только в этом браузере.|Чат-бот|Меню',
 fil:'{n} app para sa araw-araw|Suporta|Mga abiso|Makipag-ugnayan|Patakaran sa privacy|Mga tuntunin|Pangunahing screen|Depende sa device at bansa ang availability.|Mga na-save na app|I-save ang app|Alisin sa na-save|Sa browser lang na ito naka-save.|Chatbot|Menu',
 hi:'रोज़ की ज़रूरतों के लिए {n} ऐप|सहायता|सूचनाएँ|संपर्क करें|निजता नीति|उपयोग की शर्तें|मुख्य स्क्रीन|उपलब्धता डिवाइस और देश पर निर्भर है।|सेव किए गए ऐप|ऐप सेव करें|हटाएँ|केवल इस ब्राउज़र में सेव होता है।|चैटबॉट|मेन्यू',
 es:'{n} apps para el día a día|Ayuda|Avisos|Contactar|Privacidad|Condiciones de uso|Pantalla principal|La disponibilidad depende del dispositivo y del país.|Apps guardadas|Guardar app|Quitar de guardadas|Solo se guarda en este navegador.|Chatbot|Menú',
 pt:'{n} apps para o dia a dia|Suporte|Avisos|Fale conosco|Privacidade|Termos de uso|Tela inicial|A disponibilidade varia por aparelho e país.|Apps salvos|Salvar app|Remover dos salvos|Salvo apenas neste navegador.|Chatbot|Menu',
 fr:'{n} applis pour le quotidien|Assistance|Annonces|Nous contacter|Confidentialité|Conditions d’utilisation|Écran principal|La disponibilité varie selon le pays et l’appareil.|Applis enregistrées|Enregistrer|Retirer des favoris|Enregistrement dans ce navigateur uniquement.|Chatbot|Menu',
 de:'{n} Apps für den Alltag|Hilfe|Mitteilungen|Kontakt|Datenschutz|Nutzungsbedingungen|Startbildschirm|Verfügbarkeit je nach Gerät und Land.|Gespeicherte Apps|App speichern|Entfernen|Nur in diesem Browser gespeichert.|Chatbot|Menü',
 id:'{n} aplikasi untuk kebutuhan sehari-hari|Bantuan|Pengumuman|Hubungi kami|Kebijakan privasi|Ketentuan penggunaan|Layar utama|Ketersediaan tergantung perangkat dan negara.|Aplikasi tersimpan|Simpan aplikasi|Hapus dari tersimpan|Hanya disimpan di browser ini.|Chatbot|Menu'
};
function ui(lang){return strings[lang].split('|')}
function shell(lang,apps,legalLinks,detail){
 const w=ui(lang),t=copy[lang].split('|'),home=homePath(lang),brand=lang==='ko'?'케네스앱':'Kenneth App';
 const target=detail?home:'',support='https://kennethapps.com/support/?lang='+lang+'&amp;tab=';
 const nav=[[t[0],home],[t[1],target+'#apps'],[t[2],target+'#news'],[t[3],'/upcoming/?lang='+lang],[w[2],support+'notice'],[w[1],'#contact']];
 const links=nav.map(([label,url])=>`<a href="${url}">${label}</a>`).join('');
 const policy=index=>{
   const list=apps.map(a=>{
    const matches=[...legalLinks(a,lang).matchAll(/href="([^"]+)"/g)];
    const link=matches[index]?.[1];
    if(!link)throw Error('Missing policy '+a.slug);
    return `<a href="${link}">${escape(a.name[lang]||a.name.en)}</a>`;
   });
   return `<details class="policy-list" id="${index?'terms':'privacy'}"><summary>${w[4+index]}</summary><div>${index?'':'<a href="/chat-privacy.html">'+w[12]+'</a>'}${list.join('')}</div></details>`;
 };
 return {
  brand,links,menu:w[13],note:w[7],saved:w[8],privacy:w[11],empty:t[23],save:w[9],remove:w[10],
  statement:w[0].replace('{n}',apps.length),
  policy:detail?`<a href="${home}#privacy">${w[4]}</a><a href="${home}#terms">${w[5]}</a>`:policy(0)+policy(1),
  help:`<details id="contact"><summary>${w[1]}</summary><div><a href="${support}inquiry">${w[3]}</a><a href="${support}notice">${w[2]}</a><a href="${target}#kenneth-chat-open">${w[12]}</a><a href="mailto:support@kennethapps.com">support@kennethapps.com</a></div></details>`,
  book:ic('book',20),globe:ic('globe',18)
 };
}
module.exports={ui,shell};
