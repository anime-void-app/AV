/* ANIME VOID V87 — lightweight mobile experience and ambient layer. */
(()=>{'use strict';
 if(!document.body||document.body.classList.contains('av-native-client'))return;
 if(window.AVMobileV87?.ready)return;
 window.AVMobileV87={ready:true,version:'87.0'};
 const body=document.body,ru=()=>document.documentElement.lang!=='en';
 body.classList.add('av-mobile-v87');
 if(!document.querySelector('.av87-ambient')){
  const ambient=document.createElement('div');ambient.className='av87-ambient';ambient.setAttribute('aria-hidden','true');body.prepend(ambient);
 }
 const setViewport=()=>{
  const height=window.visualViewport?.height||window.innerHeight;
  document.documentElement.style.setProperty('--av87-vh',Math.round(height)+'px');
 };
 setViewport();addEventListener('resize',setViewport,{passive:true});window.visualViewport?.addEventListener('resize',setViewport);
 if(navigator.connection?.saveData||navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4)body.dataset.av87LowMotion='true';
 const path=(location.pathname.split('/').pop()||'index.html').toLowerCase(),home=path==='index.html';
 const labels={home:['Главная','Home'],catalog:['Каталог','Catalog'],map:['Карта','Map'],history:['История','History'],profile:['Профиль','Profile'],top:['Наверх','Back to top']};
 const t=k=>labels[k][ru()?0:1],make=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e};
 if(!document.getElementById('av78Dock')){
  const dock=make('nav','av78-dock');dock.id='av78Dock';
  dock.setAttribute('aria-label',ru()?'Навигация ANIME VOID':'ANIME VOID navigation');
  const items=[['home','⌂','index.html'],['catalog','⌕','index.html#catalog'],['map','◎','universe.html'],['history','↺','history.html'],['profile','♙','profile.html']];
  for(const [key,glyph,href] of items){
   const a=make('a','av78-dock-link');a.href=href;a.dataset.nav=key;
   const icon=make('span','av78-dock-icon',glyph);icon.setAttribute('aria-hidden','true');
   const label=make('span','av78-dock-label',t(key));a.append(icon,label);
   const active=(key==='home'&&home)||(key==='map'&&path==='universe.html')||(key==='history'&&path==='history.html')||(key==='profile'&&path==='profile.html')||(key==='catalog'&&['anime.html','kodik.html'].includes(path));
   if(active)a.setAttribute('aria-current','page');
   if(key==='catalog'&&home)a.addEventListener('click',e=>{const input=document.getElementById('search');if(!input)return;e.preventDefault();document.getElementById('catalog')?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});try{input.focus({preventScroll:true})}catch{input.focus()}});
   dock.append(a);
  }
  body.append(dock);
 }
 const dock=document.getElementById('av78Dock');
 const syncLabels=()=>{if(!dock)return;dock.setAttribute('aria-label',ru()?'Навигация ANIME VOID':'ANIME VOID navigation');for(const a of dock.querySelectorAll('[data-nav]')){const key=a.dataset.nav;if(labels[key]){const span=a.querySelector('.av78-dock-label');if(span)span.textContent=t(key);}}};
 new MutationObserver(syncLabels).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 if(!document.getElementById('av78Top')){
  const up=make('button','av78-top');up.id='av78Top';up.type='button';up.textContent='↑';up.hidden=true;up.setAttribute('aria-label',t('top'));
  up.addEventListener('click',()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));
  body.append(up);
  let frame=0;addEventListener('scroll',()=>{if(frame)return;frame=requestAnimationFrame(()=>{up.hidden=scrollY<650;frame=0;});},{passive:true});
 }
 // Reveal only existing visible-content cards; no content is hidden when JS or observers are unavailable.
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches||body.dataset.av87LowMotion==='true';
 if(!reduce&&'IntersectionObserver'in window){
  const selectors='.av85-journey-card,.av78-hub-link,.av-home .card,.av-home .airing-card,.av-profile-page .stat-card,.av-profile-page .av-reborn-workshop-card,.av-history-page .av-46-metrics>article,.av-watch-page .avp2-tracker,.av-title-page .anime-page .where-box';
  const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}},{rootMargin:'0px 0px -24px 0px',threshold:.06});
  const observe=root=>{if(root.matches?.(selectors)&&!root.dataset.av87Reveal){root.dataset.av87Reveal='1';root.classList.add('av87-reveal');observer.observe(root);}root.querySelectorAll?.(selectors).forEach(el=>{if(el.dataset.av87Reveal)return;el.dataset.av87Reveal='1';el.classList.add('av87-reveal');observer.observe(el);});};
  observe(body);
  for(const id of ['animeGrid','favoritesGrid','episodeGrid','av46MeasuredList','av46MarkedList']){const target=document.getElementById(id);if(target)new MutationObserver(records=>records.forEach(record=>record.addedNodes.forEach(node=>{if(node.nodeType===1)observe(node);}))).observe(target,{childList:true,subtree:true});}
 }
 // Reuse the site's existing, user-initiated sound engine. No autoplay or new audio source.
 const header=document.querySelector('header');
 if(header&&window.AVAmbience?.version!=='25.3'){
  try{window.AVAmbience?.stop?.();}catch{}
  document.getElementById('avAmbienceToggle')?.remove();
  document.getElementById('avAmbiencePanel')?.remove();
  document.querySelectorAll('.m21-audio-quick').forEach(node=>node.remove());
  if(!document.querySelector('link[href*="av-atmosphere.css"]')){const css=document.createElement('link');css.rel='stylesheet';css.href='av-atmosphere.css?v=24.29';document.head.append(css);}
  document.querySelector('script[src*="av-atmosphere.js"]')?.remove();
  const script=document.createElement('script');script.src='av-atmosphere.js?v=25.3';script.async=true;document.head.append(script);
 }
 if(header&&!window.AVSoundShell&&!document.querySelector('script[src*="av-shell.js"]')){
  const shell=document.createElement('script');shell.src='av-shell.js?v=21';shell.async=true;document.head.append(shell);
 }
})();
