/* login v1 - back link, remember-email (localStorage, never the password) */
(function(){
  var KEY='stepsy-email';
  function ready(f){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',f);else f()}
  ready(function(){
    var card=document.querySelector('.pt-login');
    if(!card)return;
    var form=card.querySelector('.pt-form');
    var back=document.createElement('a');
    back.className='pt-backlink';
    var isRolePage=!!card.querySelector('.pt-roles');
    back.href=isRolePage?'index.html':'login.html';
    back.textContent=isRolePage?'→ الرجوع للموقع':'→ الرجوع لاختيار الدور';
    card.insertBefore(back,card.firstChild);
    if(!form)return;
    var email=form.querySelector('input[type=email]');
    if(!email)return;
    var label=email.closest('label')||email;
    var row=document.createElement('label');
    row.className='pt-remember';
    row.innerHTML='<input type="checkbox" id="rememberEmail"><span>احفظ إيميلي على الجهاز</span>';
    label.parentNode.insertBefore(row,label.nextSibling);
    var cb=row.querySelector('input');
    try{var saved=localStorage.getItem(KEY);if(saved){email.value=saved;cb.checked=true}}catch(e){}
    function persist(){
      try{if(cb.checked&&email.value.trim())localStorage.setItem(KEY,email.value.trim());else if(!cb.checked)localStorage.removeItem(KEY)}catch(e){}
    }
    cb.addEventListener('change',persist);
    form.addEventListener('submit',persist,true);
    var btn=form.querySelector('button[type=submit]');
    if(btn)btn.addEventListener('click',persist);
  });
})();
