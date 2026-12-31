(() => {
 const $=id=>document.getElementById(id);
 const menu=$('ka-menu'),nav=$('main-links');
 const close=()=>{menu.setAttribute('aria-expanded','false');nav.classList.remove('expanded')};
 menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',String(nav.classList.toggle('expanded'))));
 document.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&nav.classList.contains('expanded')){close();menu.focus()}
 });
 document.addEventListener('click',e=>{if(!menu.contains(e.target))close()});
 const saved=$('saved-link');
 function update(){
  let count=0;
  try{
   const current=new Set(JSON.parse(localStorage.getItem('kenneth:saved')||'[]'));
   count=saved.dataset.apps.split(' ').filter(slug=>current.has(slug)).length;
  }catch{}
  if(!saved.dataset.label)saved.dataset.label=saved.getAttribute('aria-label');
  saved.setAttribute('aria-label',saved.dataset.label+' '+count);
  for(const label of document.querySelectorAll('[data-saved-count]'))label.textContent=count;
 }
 window.addEventListener('kenneth:follow',update);
 window.addEventListener('pageshow',update);
 update();
 const openTarget=()=>{
  const section=$(location.hash.slice(1));
  if(section?.tagName==='DETAILS'){
    section.open=true;
    section.querySelector('summary').focus({preventScroll:true});
    section.scrollIntoView({block:'start'});
  }
 };
 window.addEventListener('hashchange',openTarget);
 document.addEventListener('click',e=>{
  const link=e.target.closest('a[href^="#"]');
  if(link&&link.hash===location.hash)openTarget();
  if(link?.hash==='#kenneth-chat-open'){const launcher=document.querySelector('.kc-launcher');if(launcher){e.preventDefault();launcher.click()}}
 });
 openTarget();
 const translate=$('external-lang');
 translate.addEventListener('change',()=>{if(translate.value)window.kennethLanguage.navigate(translate.value)});
 window.addEventListener('pageshow',()=>{translate.value=''});
})();
