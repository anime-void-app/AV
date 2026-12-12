/* ANIME VOID 89 — small, accessible homepage interactions. */
(()=>{'use strict';
 if(window.AVVoid89?.ready)return;
 window.AVVoid89={ready:true,version:'89.0'};
 const body=document.body;if(!body?.classList.contains('av-home'))return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const search=document.getElementById('search');
 const progress=document.createElement('div');progress.className='av89-reading-progress';progress.setAttribute('aria-hidden','true');
 const fill=document.createElement('span');progress.append(fill);body.prepend(progress);
 let raf=0;
 const update=()=>{
  raf=0;const root=document.documentElement;
  const max=Math.max(0,root.scrollHeight-innerHeight);
  fill.style.transform='scaleX('+(max?Math.min(1,Math.max(0,scrollY/max)):0).toFixed(4)+')';
 };
 const schedule=()=>{if(!raf)raf=requestAnimationFrame(update)};
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule,{passive:true});
 addEventListener('pageshow',schedule);update();
 const editing=el=>!!el?.closest?.('input,textarea,select,[contenteditable=true],[role=dialog],dialog[open]');
 document.addEventListener('keydown',event=>{
  if(event.defaultPrevented||event.altKey||event.shiftKey||editing(event.target))return;
  const shortcut=event.key==='/'||((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k');
  if(!shortcut||!search)return;
  event.preventDefault();
  search.scrollIntoView({behavior:reduced.matches?'auto':'smooth',block:'center'});
  try{search.focus({preventScroll:true})}catch{search.focus()}
  search.select?.();
 });
 let dockObserver=null,navObserver=null;
 const attachDock=()=>{
  const dock=document.getElementById('av78Dock');
  if(!dock||dock.dataset.av89Bound==='1')return !!dock;
  dock.dataset.av89Bound='1';
  const setActive=key=>{
   for(const link of dock.querySelectorAll('[data-nav]')){
    if(link.dataset.nav===key)link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
   }
  };
  if('IntersectionObserver'in window){
   const catalog=document.getElementById('catalog'),hero=document.querySelector('main>.hero');
   navObserver=new IntersectionObserver(entries=>{
    const visible=entries.filter(x=>x.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];
    if(visible)setActive(visible.target===catalog?'catalog':'home');
   },{rootMargin:'-18% 0px -62% 0px',threshold:[0,.1,.25,.5]});
   if(hero)navObserver.observe(hero);if(catalog)navObserver.observe(catalog);
  }
  return true;
 };
 if(!attachDock()&&'MutationObserver'in window){
  dockObserver=new MutationObserver(()=>{if(attachDock())dockObserver.disconnect()});
  dockObserver.observe(body,{childList:true,subtree:true});
 }
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden&&raf){cancelAnimationFrame(raf);raf=0}
  else schedule();
 });
 addEventListener('pagehide',()=>{dockObserver?.disconnect();navObserver?.disconnect();if(raf)cancelAnimationFrame(raf)});
})();