// Site-only correction for the verified Android production release 1.1.5 (15).
// Play still publishes the old closed-test sentence in its six configured locales.
// Preserve the collected storefront source and all other text. Remove this guard
// when the corrected Play copy has been imported and verified in all 12 site locales.
const obsolete=Object.freeze({
  "ko": "현재 비공개 테스트 빌드에는 인앱결제가 없으며 테스트 광고가 사용됩니다.",
  "en": "This closed-test build uses test ads and contains no in-app purchases.",
  "ja": "この非公開テスト版にはアプリ内購入がなく、テスト広告が表示されます。",
  "zh": "此封闭测试版本使用测试广告，不含应用内购买。",
  "ru": "В этой версии закрытого тестирования есть тестовая реклама, но нет встроенных покупок.",
  "fil": "Test ads ang gamit ng closed-test build at wala itong in-app purchases.",
  "hi": "इस क्लोज्ड-टेस्ट बिल्ड में परीक्षण विज्ञापन शामिल हैं और इसमें कोई इन-ऐप खरीदारी नहीं है।",
  "es": "Esta versión de prueba cerrada utiliza anuncios de prueba y no contiene compras dentro de la aplicación.",
  "pt": "Esta versão de teste fechada utiliza anúncios de teste e não contém compras no aplicativo.",
  "fr": "Cette version de test fermée utilise des publicités de test et ne contient aucun achat intégré.",
  "de": "Diese geschlossene Testversion enthält Testanzeigen und keine In-App-Käufe.",
  "id": "Versi uji tertutup ini menggunakan iklan uji dan tidak mengandung pembelian dalam aplikasi."
});
function publishedDescription(slug,locale,value){
 if(slug!=='christ-miles'||typeof value!=='string'||!obsolete[locale])return value;
 const sentence=obsolete[locale];
 const i=value.indexOf(sentence);
 if(i<0)return value;
 const left=value.slice(0,i), right=value.slice(i+sentence.length);
 return left.endsWith(' ')&&right.startsWith(' ')?left+right.slice(1):left+right;
}
module.exports={publishedDescription,obsolete};
