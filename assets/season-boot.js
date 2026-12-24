(function(){
 const root=document.getElementById('ka');
 const now=new Date(),s=Math.floor(now.getMonth()/3),h=now.getHours(),t=h>=5&&h<11?0:h>=11&&h<17?1:2;
 const season=['spring','summer','autumn','winter'][s];
 root.className=season;root.dataset.template=root.dataset.themes?.[s]||'1';
 root.querySelector('.land').src='/images/'+['season','mini','night'][Number(root.dataset.template)-1]+'-'+season+'.webp';
 root.querySelector('.pill').textContent=root.querySelectorAll('[data-season]')[s].textContent+' · '+root.querySelectorAll('[data-slot]')[t].textContent;
 root.querySelectorAll('[data-slot]')[t].classList.add('sel');
 if(innerWidth<500&&document.documentElement.dataset.locale==='ko')root.querySelector('.hint').placeholder='궁금한 앱을 물어보세요';
 root.querySelector('form').addEventListener('submit',event=>event.preventDefault());
 document.body.classList.add('seasons');root.hidden=false;
 setTimeout(()=>{if(!root.dataset.ready){root.hidden=true;document.body.classList.remove('seasons')}},9000);
})();
