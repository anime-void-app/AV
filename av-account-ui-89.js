/* ANIME VOID 89 — account form usability. Authentication logic is untouched. */
(()=>{'use strict';
 if(window.AVAccountUI89)return;window.AVAccountUI89=true;
 const ru=()=>document.documentElement.lang!=='en';
 const t=(r,e)=>ru()?r:e;
 const passwordFields=['accountPassword','newPassword'];
 const wrapPassword=input=>{
  if(!input||input.closest('.av89-password-wrap'))return;
  const wrap=document.createElement('span');wrap.className='av89-password-wrap';
  input.parentNode.insertBefore(wrap,input);wrap.append(input);
  const button=document.createElement('button');button.type='button';button.className='av89-password-toggle';
  button.setAttribute('aria-controls',input.id);button.setAttribute('aria-pressed','false');
  const paint=()=>{const shown=input.type==='text';button.textContent=shown?t('Скрыть','Hide'):t('Показать','Show');button.setAttribute('aria-label',shown?t('Скрыть пароль','Hide password'):t('Показать пароль','Show password'));button.setAttribute('aria-pressed',String(shown));};
  button.addEventListener('click',()=>{input.type=input.type==='password'?'text':'password';paint();input.focus({preventScroll:true});});
  wrap.append(button);paint();
 };
 const enhance=()=>{
  passwordFields.forEach(id=>wrapPassword(document.getElementById(id)));
  const google=document.getElementById('googleLogin');
  if(google&&!google.querySelector('.av89-google-mark')){
   const mark=document.createElement('span');mark.className='av89-google-mark';mark.setAttribute('aria-hidden','true');mark.textContent='G';google.prepend(mark);
   const note=document.createElement('p');note.className='av89-google-note';note.dataset.ru='Подтверждение входа проходит на accounts.google.com. Пароль Google не передаётся ANIME VOID.';note.dataset.en='Google sign-in is completed on accounts.google.com. Your Google password is not shared with ANIME VOID.';
   google.insertAdjacentElement('afterend',note);
  }
 };
 enhance();
 const observer=new MutationObserver(enhance);
 observer.observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['lang']});
 addEventListener('pagehide',()=>observer.disconnect(),{once:true});
})();