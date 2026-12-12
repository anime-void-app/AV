/* ANIME VOID 88 — lightweight original ambient scenes. */
(()=>{'use strict';
 if(window.__AVSakura88||!document.body)return;window.__AVSakura88=true;
 const modes=[
  {id:'sakura-drift',icon:'🌸',ru:'Сакура на закате',en:'Sakura at dusk'},
  {id:'wisteria-rain',icon:'🪻',ru:'Глициния',en:'Wisteria rain'},
  {id:'moonlit-garden',icon:'☾',ru:'Лунный сад',en:'Moonlit garden'}
 ];
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const mobile=matchMedia('(max-width: 760px)');
 let canvas=null,ctx=null,raf=0,mode='off',last=0,particles=[],observer=null;
 const key='animeVoidDecor';
 const ru=()=>document.documentElement.lang!=='en';
 const t=(r,e)=>ru()?r:e;
 const saved=()=>{try{return localStorage.getItem(key)||'off'}catch{return'off'}};
 function makeCanvas(){
  if(canvas)return;
  canvas=document.createElement('canvas');canvas.className='av88-ambience';canvas.setAttribute('aria-hidden','true');
  ctx=canvas.getContext('2d',{alpha:true,desynchronized:true});document.body.append(canvas);resize();addEventListener('resize',resize,{passive:true});
 }
 function resize(){if(!canvas)return;const d=Math.min(devicePixelRatio||1,1.5);canvas.width=Math.round(innerWidth*d);canvas.height=Math.round(innerHeight*d);canvas.style.width='100%';canvas.style.height='100%';ctx.setTransform(d,0,0,d,0,0);}
 function petal(){
  return{x:Math.random()*innerWidth,y:-25-Math.random()*innerHeight*.2,s:4+Math.random()*7,
   vx:-.28+Math.random()*.56,vy:.45+Math.random()*.8,rot:Math.random()*6.28,
   spin:-.012+Math.random()*.024,phase:Math.random()*6.28,wave:.4+Math.random()*.8,
   color:['#ffd4e5','#f4b7dc','#d9b8ff','#f6d5f0'][Math.floor(Math.random()*4)],kind:'petal',alpha:.36+Math.random()*.42};
 }
 function bloom(){
  return{x:Math.random()*innerWidth,y:-35-Math.random()*innerHeight*.12,s:5+Math.random()*7,
   vx:-.18+Math.random()*.36,vy:.35+Math.random()*.55,rot:Math.random()*6.28,
   spin:-.008+Math.random()*.016,phase:Math.random()*6.28,
   color:['#c9a6f2','#e6b7dc','#f3d4ee','#bca0e9'][Math.floor(Math.random()*4)],kind:'bloom',alpha:.25+Math.random()*.5};
 }
 function glow(){return{x:Math.random()*innerWidth,y:Math.random()*innerHeight,s:1.2+Math.random()*2.2,
   vx:-.12+Math.random()*.24,vy:-.12+Math.random()*.24,phase:Math.random()*6.28,
   color:Math.random()>.5?'#d7b3ff':'#f3c9df',kind:'glow',alpha:.2+Math.random()*.5};}
 function drawPetal(p){
  ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot);
  ctx.scale(Math.cos(p.rot*.7)*.28+.72,1);
  const s=p.s,g=ctx.createLinearGradient(-s,-s,s,s);
  g.addColorStop(0,'#fff0f8');g.addColorStop(.38,p.color);g.addColorStop(1,'#a77acb');
  ctx.fillStyle=g;ctx.globalAlpha=p.alpha;ctx.shadowColor=p.color;ctx.shadowBlur=5;
  ctx.beginPath();ctx.moveTo(0,s*.92);
  ctx.bezierCurveTo(-s*.22,s*.38,-s*1.04,-s*.05,-s*.73,-s*.62);
  ctx.bezierCurveTo(-s*.45,-s*1.13,-s*.05,-s*.83,0,-s*.46);
  ctx.bezierCurveTo(s*.1,-s*1.02,s*.62,-s*1.05,s*.82,-s*.48);
  ctx.bezierCurveTo(s*1.02,.04,s*.22,s*.48,0,s*.92);ctx.fill();
  ctx.globalAlpha*=.45;ctx.strokeStyle='#fff5fb';ctx.lineWidth=.55;
  ctx.beginPath();ctx.moveTo(0,s*.62);ctx.quadraticCurveTo(-s*.12,0,0,-s*.64);ctx.stroke();ctx.restore();
 }
 function drawBloom(p){
  ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.globalAlpha=p.alpha;ctx.shadowColor=p.color;ctx.shadowBlur=8;
  for(let i=0;i<5;i++){ctx.rotate(Math.PI*2/5);const g=ctx.createRadialGradient(0,-p.s*.55,0,0,-p.s*.55,p.s*.65);g.addColorStop(0,'#fff3fa');g.addColorStop(1,p.color);ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(0,-p.s*.55,p.s*.36,p.s*.67,0,0,Math.PI*2);ctx.fill();}
  ctx.fillStyle='#ffe9ba';ctx.beginPath();ctx.arc(0,0,p.s*.16,0,Math.PI*2);ctx.fill();ctx.restore();
 }
 function drawGlow(p,now){
  const pulse=.35+.65*(.5+.5*Math.sin(now*.0015+p.phase));ctx.save();ctx.globalAlpha=p.alpha*pulse;
  ctx.shadowColor=p.color;ctx.shadowBlur=12;ctx.fillStyle=p.color;ctx.beginPath();ctx.arc(p.x,p.y,p.s,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle=p.color;ctx.lineWidth=.5;ctx.beginPath();ctx.arc(p.x,p.y,p.s*2.7,0,Math.PI*2);ctx.stroke();ctx.restore();
 }
 function stop(){cancelAnimationFrame(raf);raf=0;particles=[];if(canvas){canvas.remove();canvas=null;ctx=null;}mode='off';}
 function frame(now){
  if(!canvas||document.hidden||reduced.matches)return stop();
  if(now-last<30){raf=requestAnimationFrame(frame);return;}last=now;
  const w=innerWidth,h=innerHeight;ctx.clearRect(0,0,w,h);
  const max=mobile.matches?12:24,kind=mode==='sakura-drift'?'petal':mode==='wisteria-rain'?'bloom':'glow';
  const spawn=kind==='glow'?max:Math.min(max,mode==='sakura-drift'?(mobile.matches?10:20):(mobile.matches?8:16));
  if(particles.length<spawn&&Math.random()<.42)particles.push(kind==='petal'?petal():kind==='bloom'?bloom():glow());
  for(const p of particles){
   p.phase+=.018;p.x+=p.vx+Math.sin(p.phase)*.42;p.y+=p.vy;
   if(p.rot!==undefined){p.rot+=p.spin;p.vx+=Math.sin(p.phase)*.0015;}
   if(p.kind==='petal')drawPetal(p);else if(p.kind==='bloom')drawBloom(p);else drawGlow(p,now);
  }
  particles=particles.filter(p=>p.y<h+50&&p.x>-50&&p.x<w+50);
  raf=requestAnimationFrame(frame);
 }
 function start(id){
  stop();mode=id;if(id==='off'||reduced.matches||document.hidden)return;
  makeCanvas();particles=[];last=0;raf=requestAnimationFrame(frame);
 }
 function choose(id){
  if(modes.some(x=>x.id===id)){
   try{localStorage.setItem(key,id)}catch{}
   originalSelect?.('off');start(id);updateButton();closeMenu();return;
  }
  stop();if(typeof originalSelect==='function')originalSelect(id);updateButton();
 }
 function updateButton(){const b=document.getElementById('decorToggle');if(!b)return;const m=modes.find(x=>x.id===saved());if(m)b.textContent=m.icon;}
 function closeMenu(){document.querySelector('.decor-menu')?.remove();}
 function refreshMenu(menu){
  const title=menu.querySelector('.av88-menu-title');
  if(title){const value=t('НОВЫЕ АТМОСФЕРЫ','NEW ATMOSPHERES');if(title.textContent!==value)title.textContent=value;}
  for(const m of modes){
   const b=[...menu.querySelectorAll('[data-av88-mode]')].find(x=>x.dataset.av88Mode===m.id);
   if(!b)continue;
   const label=b.querySelector('span:last-child'),value=t(m.ru,m.en);
   if(label&&label.textContent!==value)label.textContent=value;
   b.setAttribute('aria-pressed',String(saved()===m.id));
  }
 }
 function enhanceMenu(menu){
  if(menu.dataset.av88==='1')return;menu.dataset.av88='1';
  const sep=document.createElement('div');sep.className='decor-sep av88-separator';menu.append(sep);
  const title=document.createElement('div');title.className='av88-menu-title';menu.append(title);
  for(const m of modes){const b=document.createElement('button');b.type='button';b.className='decor-option av88-decor-option';b.dataset.av88Mode=m.id;const icon=document.createElement('span');icon.textContent=m.icon;const label=document.createElement('span');b.append(icon,label);b.addEventListener('click',()=>choose(m.id));menu.append(b);}
  refreshMenu(menu);
 }
 const originalSelect=window.selectDecor;
 if(typeof originalSelect==='function')window.selectDecor=choose;
 observer=new MutationObserver(records=>{for(const r of records)for(const n of r.addedNodes)if(n.nodeType===1){if(n.matches?.('.decor-menu'))enhanceMenu(n);n.querySelectorAll?.('.decor-menu').forEach(enhanceMenu);}});
 observer.observe(document.body,{childList:true,subtree:true});
 const languageObserver=new MutationObserver(()=>document.querySelectorAll('.decor-menu[data-av88="1"]').forEach(refreshMenu));
 languageObserver.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 if(modes.some(x=>x.id===saved()))start(saved());
 updateButton();
 reduced.addEventListener('change',()=>{if(reduced.matches)stop();else if(modes.some(x=>x.id===saved()))start(saved());});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else if(modes.some(x=>x.id===saved()))start(saved());});
 addEventListener('pagehide',()=>{stop();observer.disconnect();languageObserver.disconnect()});
})();