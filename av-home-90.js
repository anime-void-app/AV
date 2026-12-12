/* ANIME VOID V90 — arrange the homepage's existing viewer and discovery cards. */
(()=>{'use strict';
 function arrange(){
  const body=document.body;
  if(!body?.classList.contains('av-home'))return true;
  const hero=document.querySelector('main>.hero');
  const rank=document.getElementById('av81Hero');
  if(!hero||!rank)return false;
  if(rank.previousElementSibling!==hero)hero.insertAdjacentElement('afterend',rank);
  const journey=document.querySelector('.av85-journey');
  if(journey&&rank.nextElementSibling!==journey)rank.insertAdjacentElement('afterend',journey);
  return !!journey;
 }
 function boot(){
  if(arrange())return;
  const target=document.querySelector('main')||document.body;
  if(!target)return;
  const observer=new MutationObserver(()=>{if(arrange())observer.disconnect()});
  observer.observe(target,{childList:true,subtree:true});
  addEventListener('pagehide',()=>observer.disconnect(),{once:true});
 }
 if(document.readyState==='complete')boot();
 else document.addEventListener('DOMContentLoaded',boot,{once:true});
})();