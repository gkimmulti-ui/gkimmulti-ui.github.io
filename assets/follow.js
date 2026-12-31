/* Local-only interest, no data transmitted or notification permission. */
(()=>{'use strict';
const labels={"ko": ["앱 저장", "저장 해제", "저장한 앱은 이 브라우저에서만 볼 수 있습니다."], "en": ["Save interest", "Remove interest", "Your interest list is saved only in this browser; no notification is sent."], "ja": ["気になるアプリに追加", "気になるアプリから削除", "リストはこのブラウザーにのみ保存され、通知は送信されません。"], "zh": ["添加关注", "取消关注", "关注列表仅存储在此浏览器，不发送通知。"], "ru": ["Сохранить интерес", "Удалить из списка", "Список хранится только в этом браузере; уведомления не отправляются."], "fil": ["I-save ang interes", "Alisin ang interes", "Sa browser lang naka-save ang listahan; walang ipinapadalang abiso."], "hi": ["रुचि सहेजें", "रुचि हटाएँ", "सूची केवल इस ब्राउज़र में सहेजी जाती है; सूचनाएँ नहीं भेजी जातीं।"], "es": ["Guardar interés", "Quitar interés", "La lista se guarda solo en este navegador; no se envían notificaciones."], "pt": ["Salvar interesse", "Remover interesse", "A lista fica apenas neste navegador; nenhuma notificação é enviada."], "fr": ["Enregistrer mon intérêt", "Retirer mon intérêt", "La liste reste dans ce navigateur ; aucune notification n’est envoyée."], "de": ["Interesse speichern", "Interesse entfernen", "Die Liste wird nur in diesem Browser gespeichert; es werden keine Benachrichtigungen gesendet."], "id": ["Simpan minat", "Hapus minat", "Daftar disimpan hanya di browser ini; tidak ada notifikasi yang dikirim."]};
const key='kenneth:saved';
let list=new Set(),available=true;
try {const saved=JSON.parse(localStorage.getItem(key)||'[]'); if(Array.isArray(saved)) list=new Set(saved.filter(v=>typeof v==='string'&&/^[a-z0-9-]+$/.test(v)));}catch{available=false}
function words(){const lang=document.documentElement.dataset.locale||document.documentElement.lang;return labels[lang]||labels[lang==='zh-CN'?'zh':'en'];}
function refresh(){document.querySelectorAll('[data-ka-follow]').forEach(btn=>{const saved=list.has(btn.dataset.kaFollow),w=words();if(btn.dataset.name){
 const action=saved?btn.dataset.remove:btn.dataset.saveLabel;
 btn.setAttribute('aria-label',action+' · '+btn.dataset.name);
 btn.title=action;
}else btn.textContent=(saved?'✓ ':'＋ ')+w[saved?1:0];btn.setAttribute('aria-pressed',String(saved));if(!btn.dataset.name)btn.title=w[2];btn.hidden=!available;});}
window.kennethFollow={has:s=>available&&list.has(s)};
document.addEventListener('click',e=>{const btn=e.target.closest('[data-ka-follow]');if(!btn||!available)return;const s=btn.dataset.kaFollow;if(!/^[a-z0-9-]+$/.test(s))return;const next=new Set(list);next.has(s)?next.delete(s):next.add(s);try{localStorage.setItem(key,JSON.stringify([...next]));list=next}catch{available=false}refresh();window.dispatchEvent(new Event('kenneth:follow'));});
window.addEventListener('kenneth:cards',refresh);
window.addEventListener('kenneth:bookmarks',()=>{try{const saved=JSON.parse(localStorage.getItem(key)||'[]');list=new Set(Array.isArray(saved)?saved:[]);refresh();window.dispatchEvent(new Event('kenneth:follow'))}catch{}});
document.addEventListener('change',e=>{if(e.target.id==='language')setTimeout(refresh,0)});
window.addEventListener('storage',e=>{if(e.key!==key)return;try{const v=JSON.parse(e.newValue||'[]');list=new Set(Array.isArray(v)?v.filter(s=>typeof s==='string'&&/^[a-z0-9-]+$/.test(s)):[]);refresh();window.dispatchEvent(new Event('kenneth:follow'))}catch{}});
refresh();
})();
