/* ANIME VOID 89 — account form usability. Authentication logic is untouched. */
(()=>{'use strict';
 if(window.AVAccountUI89)return;window.AVAccountUI89=true;
 const ru=()=>document.documentElement.lang!=='en';
 const t=(r,e)=>ru()?r:e;
 const paint=(input,button)=>{
  const shown=input.type==='text';
  const label=shown?t('Скрыть','Hide'):t('Показать','Show');
  if(button.textContent!==label)button.textContent=label;
  button.setAttribute('aria-label',shown?t('Скрыть пароль','Hide password'):t('Показать пароль','Show password'));
  button.setAttribute('aria-pressed',String(shown));
 };
 const wrapPassword=input=>{
  if(!input)return;
  let wrap=input.closest('.av89-password-wrap'),button=wrap?.querySelector('.av89-password-toggle');
  if(!wrap){
   wrap=document.createElement('span');wrap.className='av89-password-wrap';
   input.parentNode.insertBefore(wrap,input);wrap.append(input);
   button=document.createElement('button');button.type='button';button.className='av89-password-toggle';
   button.setAttribute('aria-controls',input.id);
   button.addEventListener('click',()=>{input.type=input.type==='password'?'text':'password';paint(input,button);try{input.focus({preventScroll:true})}catch{input.focus()}});
   wrap.append(button);
  }
  paint(input,button);
 };
 const enhance=()=>{
  ['accountPassword','newPassword'].forEach(id=>wrapPassword(document.getElementById(id)));
  const google=document.getElementById('googleLogin');
  if(google){
   if(!google.querySelector('.av89-google-mark')){
    const mark=document.createElement('span');mark.className='av89-google-mark';mark.setAttribute('aria-hidden','true');mark.textContent='G';google.prepend(mark);
   }
   let note=google.nextElementSibling;
   if(!note?.classList.contains('av89-google-note')){
    note=document.createElement('p');note.className='av89-google-note';google.insertAdjacentElement('afterend',note);
   }
   note.dataset.ru='Подтверждение входа проходит на accounts.google.com. Пароль Google не передаётся ANIME VOID.';
   note.dataset.en='Google sign-in is completed on accounts.google.com. Your Google password is not shared with ANIME VOID.';
   const next=t(note.dataset.ru,note.dataset.en);if(note.textContent!==next)note.textContent=next;
  }
 };
 enhance();
 const observer=new MutationObserver(enhance);
 observer.observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['lang']});
 addEventListener('pagehide',()=>observer.disconnect(),{once:true});
})();