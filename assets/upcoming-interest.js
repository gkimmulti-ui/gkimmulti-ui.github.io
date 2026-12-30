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
Object.assign(appData,{"tidepiko":{"icon":"/upcoming/media/tidepiko-icon.png","test":null,"previewOnly":true,"alertUnsupported":false,"titles":["타이드피코","Tidepiko","Tidepiko","Tidepiko","Tidepiko","Tidepiko","Tidepiko","Tidepiko","Tidepiko","Tidepiko","Tidepiko","Tidepiko"],"shorts":["해변에서 모닥불을 피우고 표류한 이웃을 구조해 섬마을을 키우세요.","Light a campfire, rescue castaways and grow an island village.","浜辺に火を起こし、漂流者を救って島の村を育てよう。","点燃篝火，救助漂流者，发展海岛村庄。","Разведите костёр, спасайте потерпевших кораблекрушение и развивайте островную деревню.","Magsindi ng siga, iligtas ang mga inanod at palaguin ang nayon sa isla.","अलाव जलाएँ, समुद्र में फँसे लोगों को बचाएँ और द्वीप के गाँव को बढ़ाएँ।","Enciende una hoguera, rescata náufragos y desarrolla una aldea isleña.","Acenda uma fogueira, resgate náufragos e desenvolva uma aldeia insular.","Allumez un feu, secourez les naufragés et développez un village insulaire.","Entzünde ein Lagerfeuer, rette Schiffbrüchige und baue ein Inseldorf auf.","Nyalakan api unggun, selamatkan orang yang terdampar, dan kembangkan desa pulau."],"screens":["/upcoming/media/tidepiko-ko-preview-1.jpg","/upcoming/media/tidepiko-ko-preview-2.jpg"],"screenLocales":{"ko":["/upcoming/media/tidepiko-ko-preview-1.jpg","/upcoming/media/tidepiko-ko-preview-2.jpg"],"en":["/upcoming/media/tidepiko-en-preview-1.jpg","/upcoming/media/tidepiko-en-preview-2.jpg"],"ja":["/upcoming/media/tidepiko-ja-preview-1.jpg","/upcoming/media/tidepiko-ja-preview-2.jpg"],"zh":["/upcoming/media/tidepiko-zh-preview-1.jpg","/upcoming/media/tidepiko-zh-preview-2.jpg"],"ru":["/upcoming/media/tidepiko-ru-preview-1.jpg","/upcoming/media/tidepiko-ru-preview-2.jpg"],"fil":["/upcoming/media/tidepiko-fil-preview-1.jpg","/upcoming/media/tidepiko-fil-preview-2.jpg"],"hi":["/upcoming/media/tidepiko-hi-preview-1.jpg","/upcoming/media/tidepiko-hi-preview-2.jpg"],"es":["/upcoming/media/tidepiko-es-preview-1.jpg","/upcoming/media/tidepiko-es-preview-2.jpg"],"pt":["/upcoming/media/tidepiko-pt-preview-1.jpg","/upcoming/media/tidepiko-pt-preview-2.jpg"],"fr":["/upcoming/media/tidepiko-fr-preview-1.jpg","/upcoming/media/tidepiko-fr-preview-2.jpg"],"de":["/upcoming/media/tidepiko-de-preview-1.jpg","/upcoming/media/tidepiko-de-preview-2.jpg"],"id":["/upcoming/media/tidepiko-id-preview-1.jpg","/upcoming/media/tidepiko-id-preview-2.jpg"]},"version":"1.0.0","versionCode":6,"verifiedAt":"2026-12-30T09:30:00+09:00","territories":4,"group":"play"},"mewveranda":{"icon":"/upcoming/media/mewveranda-icon.png","test":null,"previewOnly":true,"alertUnsupported":false,"titles":["MewVeranda","MewVeranda","MewVeranda","MewVeranda","MewVeranda","MewVeranda","MewVeranda","MewVeranda","MewVeranda","MewVeranda","MewVeranda","MewVeranda"],"shorts":["고양이 이웃의 방을 꾸미고 임대료를 모아 6층 건물과 상가를 키우세요.","Decorate cats' rooms, collect rent and grow a six-storey building with shops.","猫の部屋を飾り、家賃を集めて6階建ての建物と店舗を育てよう。","装饰猫咪的房间，收取租金，发展六层建筑和商店。","Украшайте комнаты котиков, собирайте аренду и развивайте шестиэтажный дом с магазинами.","Palamutian ang mga silid ng pusa, mangolekta ng renta at palaguin ang gusaling may anim na palapag at mga tindahan.","बिल्लियों के कमरे सजाएँ, किराया जुटाएँ और छह मंज़िला इमारत व दुकानें विकसित करें।","Decora las habitaciones de los gatos, cobra alquileres y amplía un edificio de seis plantas con tiendas.","Decore quartos de gatos, receba aluguéis e desenvolva um prédio de seis andares com lojas.","Décorez les chambres des chats, percevez les loyers et développez un immeuble de six étages avec boutiques.","Gestalte Katzenzimmer, sammle Mieten und entwickle ein sechsstöckiges Gebäude mit Geschäften.","Hias kamar kucing, kumpulkan sewa, dan kembangkan gedung enam lantai beserta toko."],"screens":["/upcoming/media/mewveranda-ko-preview-1.png","/upcoming/media/mewveranda-ko-preview-2.png"],"screenLocales":{"en":["/upcoming/media/mewveranda-en-preview-1.png","/upcoming/media/mewveranda-en-preview-2.png"],"ja":["/upcoming/media/mewveranda-ja-preview-1.png","/upcoming/media/mewveranda-ja-preview-2.png"],"ko":["/upcoming/media/mewveranda-ko-preview-1.png","/upcoming/media/mewveranda-ko-preview-2.png"],"zh":["/upcoming/media/mewveranda-zh-preview-1.png","/upcoming/media/mewveranda-zh-preview-2.png"]},"version":"1.0.0","versionCode":5,"verifiedAt":"2026-12-30T10:31:00+09:00","territories":150,"group":"play"},"boomhillcleanup":{"icon":"/upcoming/media/boomhillcleanup-icon.png","test":null,"previewOnly":true,"alertUnsupported":false,"titles":["붐힐마을 대청소","Boomhill Cleanup","Boomhill Cleanup","Boomhill Cleanup","Boomhill Cleanup","Boomhill Cleanup","Boomhill Cleanup","Boomhill Cleanup","Boomhill Cleanup","Boomhill Cleanup","Boomhill Cleanup","Boomhill Cleanup"],"shorts":["물총과 거품으로 얼룩을 씻고 숨은 물건을 찾으며 마을을 복구하세요.","Wash away stains with a water gun and foam, find hidden items and restore the village.","水鉄砲と泡で汚れを落とし、隠れた物を見つけて村を修復しよう。","用水枪和泡沫清除污渍，寻找隐藏物品并修复村庄。","Смывайте пятна водой и пеной, находите спрятанные предметы и восстанавливайте деревню.","Linisin ang mga mantsa gamit ang water gun at bula, hanapin ang nakatagong bagay at ayusin ang nayon.","पानी की पिचकारी और झाग से दाग साफ़ करें, छिपी वस्तुएँ खोजें और गाँव को सँवारें।","Limpia manchas con agua y espuma, encuentra objetos ocultos y restaura la aldea.","Limpe manchas com água e espuma, encontre objetos escondidos e restaure a aldeia.","Nettoyez les taches avec un pistolet à eau et de la mousse, trouvez des objets cachés et restaurez le village.","Entferne Flecken mit Wasserpistole und Schaum, finde versteckte Gegenstände und erneuere das Dorf.","Bersihkan noda dengan pistol air dan busa, temukan benda tersembunyi, dan pulihkan desa."],"screens":["/upcoming/media/boomhillcleanup-ko-preview-1.png","/upcoming/media/boomhillcleanup-ko-preview-2.png"],"screenLocales":{"ko":["/upcoming/media/boomhillcleanup-ko-preview-1.png","/upcoming/media/boomhillcleanup-ko-preview-2.png"]},"version":"1.0.0","versionCode":19,"verifiedAt":"2026-12-29T23:10:00+09:00","territories":1,"group":"play"},"deartomo":{"icon":"/upcoming/media/deartomo-icon.png","test":null,"previewOnly":true,"alertUnsupported":false,"titles":["DearTomo - 그룹 카드","DearTomo - Group Cards","DearTomo - Group Cards","DearTomo - Group Cards","DearTomo - Group Cards","DearTomo - Group Cards","DearTomo - Group Cards","DearTomo - Group Cards","DearTomo - Group Cards","DearTomo - Group Cards","DearTomo - Group Cards","DearTomo - Group Cards"],"shorts":["생일·졸업·감사 단체 카드를 함께 작성하고 초대 링크나 QR로 공유하세요.","Create group birthday, graduation and thank-you cards together and share via an invite link or QR.","誕生日・卒業・感謝の寄せ書きカードを共同作成し、招待リンクやQRで共有。","共同制作生日、毕业和感谢团体贺卡，通过邀请链接或二维码分享。","Вместе создавайте открытки ко дню рождения, выпуску и благодарности, делитесь ссылкой или QR-кодом.","Magkasamang gumawa ng group card para sa kaarawan, graduation o pasasalamat at ibahagi sa invite link o QR.","जन्मदिन, स्नातक और धन्यवाद के समूह कार्ड साथ बनाएँ और आमंत्रण लिंक या QR से साझा करें।","Crea tarjetas grupales de cumpleaños, graduación y agradecimiento y comparte mediante enlace o QR.","Crie cartões coletivos de aniversário, formatura e agradecimento e compartilhe por link ou QR.","Créez ensemble des cartes de groupe d’anniversaire, de diplôme ou de remerciement et partagez-les par lien ou QR.","Gestaltet gemeinsam Gruppen-Karten für Geburtstag, Abschluss oder Dank und teilt sie per Einladungslink oder QR.","Buat kartu grup ulang tahun, kelulusan, dan terima kasih bersama lalu bagikan lewat tautan undangan atau QR."],"screens":["/upcoming/media/deartomo-ko-preview-1.png","/upcoming/media/deartomo-ko-preview-2.png"],"screenLocales":{"ko":["/upcoming/media/deartomo-ko-preview-1.png","/upcoming/media/deartomo-ko-preview-2.png"],"en":["/upcoming/media/deartomo-en-preview-1.png","/upcoming/media/deartomo-en-preview-2.png"],"ja":["/upcoming/media/deartomo-ja-preview-1.png","/upcoming/media/deartomo-ja-preview-2.png"],"zh":["/upcoming/media/deartomo-zh-preview-1.png","/upcoming/media/deartomo-zh-preview-2.png"]},"version":"0.1.3","versionCode":10,"verifiedAt":"2026-12-29T01:06:00+09:00","territories":150,"group":"life"}});
for(const [key,meta] of Object.entries({"pairbrief":{"version":"1.0.1","versionCode":5,"verifiedAt":"2026-12-29T12:09:00+09:00","territories":146},"norisnightmart":{"version":"1.2.2","versionCode":18,"verifiedAt":"2026-12-29T11:40:00+09:00","territories":178},"veilraid":{"version":"1.0.1","versionCode":9,"verifiedAt":"2026-12-29T11:21:00+09:00","territories":4}}))Object.assign(appData[key],meta);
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
draftCopy.push(...[["Android बंद परीक्षण","ऐप पूर्वावलोकन","कोरियाई स्क्रीनशॉट।","रिलीज़ सूचना अभी उपलब्ध नहीं।"],["Prueba cerrada de Android","Vista previa","Capturas en coreano.","Los avisos aún no están disponibles."],["Teste fechado Android","Prévia","Capturas em coreano.","Os avisos ainda não estão disponíveis."],["Test fermé Android","Aperçu","Captures en coréen.","Les alertes ne sont pas encore disponibles."],["Geschlossener Android-Test","App-Vorschau","Koreanische Screenshots.","Benachrichtigungen noch nicht verfügbar."],["Pengujian tertutup Android","Pratinjau","Tangkapan layar berbahasa Korea.","Notifikasi belum tersedia."]]);
copy.push(...[{"badge":"Android बंद परीक्षण","open":"ऐप पूर्वावलोकन · सूचना","android":"Android बंद परीक्षण","ios":"","test":"","preview":"Android स्क्रीनशॉट","rendered":"","fallback":"अंग्रेज़ी स्क्रीनशॉट।","close":"बंद करें","alt":"Android स्क्रीनशॉट","note":"उपलब्ध प्लेटफ़ॉर्म पर सूचना का अनुरोध करें। यह आधिकारिक स्टोर पूर्व-पंजीकरण नहीं है।"},{"badge":"Prueba cerrada de Android","open":"Vista previa · aviso","android":"Prueba cerrada de Android","ios":"","test":"","preview":"Capturas de Android","rendered":"","fallback":"Capturas en inglés.","close":"Cerrar","alt":"Capturas de Android","note":"Solicita avisos en plataformas disponibles. No es un prerregistro oficial."},{"badge":"Teste fechado Android","open":"Prévia · aviso","android":"Teste fechado Android","ios":"","test":"","preview":"Capturas Android","rendered":"","fallback":"Capturas em inglês.","close":"Fechar","alt":"Capturas Android","note":"Solicite avisos nas plataformas disponíveis. Não é um pré-registro oficial."},{"badge":"Test fermé Android","open":"Aperçu · alerte","android":"Test fermé Android","ios":"","test":"","preview":"Captures Android","rendered":"","fallback":"Captures en anglais.","close":"Fermer","alt":"Captures Android","note":"Demandez une alerte sur les plateformes disponibles. Ce n’est pas une préinscription officielle."},{"badge":"Geschlossener Android-Test","open":"Vorschau · Hinweis","android":"Geschlossener Android-Test","ios":"","test":"","preview":"Android-Screenshots","rendered":"","fallback":"Englische Screenshots.","close":"Schließen","alt":"Android-Screenshots","note":"Fordern Sie Hinweise für verfügbare Plattformen an. Keine offizielle Vorregistrierung."},{"badge":"Pengujian tertutup Android","open":"Pratinjau · notifikasi","android":"Pengujian tertutup Android","ios":"","test":"","preview":"Tangkapan layar Android","rendered":"","fallback":"Tangkapan layar bahasa Inggris.","close":"Tutup","alt":"Tangkapan layar Android","note":"Minta notifikasi pada platform tersedia. Ini bukan prapendaftaran toko resmi."}]);
for(const [key,words] of Object.entries({"pairbrief":["इलाके के अनुसार पहले और बाद की फ़ोटो जोड़ें और PDF या JPG रिपोर्ट साझा करें।","Organiza fotos del antes y después por zona y comparte un informe PDF o JPG.","Organize fotos de antes e depois por área e compartilhe um relatório PDF ou JPG.","Associez les photos avant/après par zone et partagez un rapport PDF ou JPG.","Ordne Vorher-nachher-Fotos nach Bereich und teile einen PDF- oder JPG-Bericht.","Pasangkan foto sebelum dan sesudah berdasarkan area dan bagikan laporan PDF atau JPG."],"norisnightmart":["सुबह 3 बजे के अनोखे ऑर्डर पूरे करें और नोरी के साथ दुकान चलाएँ।","Resuelve pedidos curiosos a las tres de la mañana y gestiona la tienda nocturna con Nori.","Atenda pedidos inusitados às três da manhã e administre a loja noturna com Nori.","Traitez les commandes insolites de 3 h du matin et gérez l’épicerie nocturne de Nori.","Erfülle kuriose Bestellungen um drei Uhr nachts und führe mit Nori einen Nachtladen.","Penuhi pesanan unik pukul tiga pagi dan kelola toko malam bersama Nori."],"veilraid":["लोहा खनन करें, किला बनाएँ और छिपी घुड़सवार सेना से पलटवार करें।","Extrae hierro, construye una fortaleza y contraataca con caballería oculta.","Extraia ferro, construa uma fortaleza e contra-ataque com cavalaria escondida.","Extrayez du fer, construisez une forteresse et ripostez avec votre cavalerie cachée.","Baue Eisen ab, errichte eine Festung und greife mit versteckter Kavallerie zurück.","Tambang besi, bangun benteng, dan balas serangan dengan kavaleri tersembunyi."]})){appData[key].shorts.push(...words);appData[key].titles.push(...Array(6).fill(appData[key].titles[1]));}
const cards=[...document.querySelectorAll('.coming-card[data-local-interest]')];
const select=document.getElementById('language'),dialog=document.getElementById('interest-dialog');
if(!select||!dialog)return;
const requestedApp=document.documentElement.dataset.upcomingApp||new URLSearchParams(location.search).get('app');
const catalog=[...document.querySelectorAll('#grid .coming-card[data-app]')];
const focusedCard=catalog.find(card=>card.dataset.app===requestedApp)||null;
const directApp=focusedCard?.dataset.app||null;
const directDetail=directApp!==null&&Object.prototype.hasOwnProperty.call(appData,directApp);
const allCopy=['전체 출시 예정 앱 보기','View all upcoming apps','リリース予定アプリ一覧','查看全部即将推出的应用','Все будущие приложения','Tingnan ang lahat ng paparating na app',...["सभी आगामी ऐप देखें","Ver todas las próximas apps","Ver todos os próximos apps","Voir toutes les apps à venir","Alle kommenden Apps ansehen","Lihat semua aplikasi mendatang"]];
let currentApp=null,opener=null;
const index=()=>Math.max(0,Math.min(copy.length-1,Number(select.value)||0));
const t=()=>copy[index()];
const elem=id=>document.getElementById(id);
function renderCards(){
 const n=index(),words=t();
 elem('local-interest-note').textContent=words.note;
 cards.forEach(card=>{
  const app=appData[card.dataset.app];if(!app)return;
  const label=app.releasedAndroid?bdayoriRelease[n][1]:app.alertUnsupported?draftCopy[n][1]:words.open;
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
 if(unavailable){unavailable.hidden=!app.alertUnsupported;unavailable.textContent=app.alertUnsupported?draftCopy[n][3]:'';}
 if(choices){choices.hidden=app.alertUnsupported===true;choices.querySelector('[data-alert-platform="ios"]').hidden=previewOnly;}
 elem('interest-icon').src=app.icon;elem('interest-title').textContent=app.titles[n];
 elem('interest-short').textContent=app.shorts[n]+(app.version?' · Android '+app.version+' ('+app.versionCode+')':'');
 elem('interest-android').textContent=app.releasedAndroid?bdayoriRelease[n][2]:previewOnly?draftCopy[n][0]:words.android;
 elem('interest-ios').hidden=previewOnly;elem('interest-ios').textContent=previewOnly?'':words.ios;
 elem('interest-preview-title').textContent=words.preview;
 const locale=['ko','en','ja','zh','ru','fil','hi','es','pt','fr','de','id'][n],shotLocale=app.screenLocales?(app.screenLocales[locale]?locale:app.screenLocales.en?'en':'ko'):'ko';
 const previewNotes=previewOnly?[shotLocale===locale?'':shotLocale==='en'?words.fallback:draftCopy[n][2]].filter(Boolean):[currentApp==='bdayori'?words.rendered:'',app.fallback[n]?words.fallback:''].filter(Boolean);
 elem('interest-preview-note').textContent=previewNotes.join(' ');
 elem('interest-preview-note').hidden=!previewNotes.length;
 const gallery=elem('interest-gallery');
 gallery.replaceChildren(...(previewOnly?(app.screenLocales?.[shotLocale]||app.screens):app.screens[n]).map((src,i)=>{
  const img=document.createElement('img');
  img.src=src;img.alt=app.titles[n]+' · '+words.alt+' '+(i+1);img.width=1080;img.height=1920;
  img.decoding='async';return img;
 }));
 const test=elem('interest-test');
 test.parentElement.hidden=!app.test;
 test.textContent=app.test?(app.releasedAndroid?bdayoriRelease[n][3]:words.test):'';
 if(app.test)test.href=app.test;else test.removeAttribute('href');
 let notice=elem('interest-support-notice');if(!notice){notice=document.createElement('a');notice.id='interest-support-notice';notice.className='history-jump';elem('interest-preview-note').after(notice);}
 const supportLocale=['ko','en','ja','zh','ru','fil','hi','es','pt','fr','de','id'][n];
 notice.href='/support/?app='+encodeURIComponent(currentApp)+'&lang='+supportLocale+'&tab=notice';
 notice.textContent=['앱 공지사항','App notices','アプリのお知らせ','应用公告','Объявления приложения','Mga anunsiyo ng app','ऐप सूचनाएँ','Avisos de la app','Avisos do app','Annonces de l’app','App-Mitteilungen','Pengumuman aplikasi'][n];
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
