/* login v2 - back link, remember-email (localStorage, never the password) */
(function(){
  var KEY='stepsy-email';
  function ready(f){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',f);else f()}
  ready(function(){
    var card=document.querySelector('.pt-login');
    /* header "home" button: when the student is not signed in, it goes to the public site */
    if(/(student|teacher|admin|login)(\.html)?$/.test(location.pathname)){
      var isAuthed=function(){
        var a=false;
        try{
          for(var i=0;i<localStorage.length;i++){
            var k=localStorage.key(i);
            if(/-auth-token$/.test(k)){var v=localStorage.getItem(k);if(v&&v!=='null'&&v.length>10)a=true}
          }
        }catch(e){}
        return a;
      };
      var fixHome=function(){
        var home=document.querySelector('.nav-in a.nav-home');
        if(!home)return;
        if(!isAuthed()||document.querySelector('.pt-login'))home.setAttribute('href','index.html');
      };
      fixHome();
      /* the page script may repaint the header later, so keep re-applying for a few seconds */
      var ticks=0,t=setInterval(function(){fixHome();if(++ticks>10)clearInterval(t)},400);
      /* signed out: the header "home" button always goes to the public site */
      document.addEventListener('click',function(e){
        var a=e.target&&e.target.closest?e.target.closest('.nav-in a.nav-home'):null;
        if(!a)return;
        if(isAuthed())return;
        e.preventDefault();
        location.href='index.html';
      },true);
    }
    if(!card)return;
    var form=card.querySelector('.pt-form');
    var isRolePage=!!card.querySelector('.pt-roles');
    var back=document.createElement('a');
    back.className='pt-backlink';
    back.href=isRolePage?'index.html':'login.html';
    var isEn=function(){return document.documentElement.lang==='en'};
    var label=function(){
      return isEn()
        ? (isRolePage?'\u2190 Back to the site':'\u2190 Back to role choice')
        : (isRolePage?'\u2192 \u0627\u0644\u0631\u062c\u0648\u0639 \u0644\u0644\u0645\u0648\u0642\u0639':'\u2192 \u0627\u0644\u0631\u062c\u0648\u0639 \u0644\u0627\u062e\u062a\u064a\u0627\u0631 \u0627\u0644\u062f\u0648\u0631');
    };
    back.textContent=label();
    var h1=card.querySelector('.pt-h');
    if(h1){
      var top=document.createElement('div');
      top.className='pt-top';
      h1.parentNode.insertBefore(top,h1);
      top.appendChild(h1);
      top.appendChild(back);
    }else{
      card.insertBefore(back,card.firstChild);
    }
    var relabel=function(){back.textContent=label()};
    try{new MutationObserver(relabel).observe(document.documentElement,{attributes:true,attributeFilter:['lang','dir']})}catch(e){}
    var lb=document.getElementById('lang');
    if(lb)lb.addEventListener('click',function(){setTimeout(relabel,120);setTimeout(relabel,700)});
    if(!form)return;
    var email=form.querySelector('input[name=email]');
    if(!email)return;
    var emailLabel=email.closest('label')||email;
    var pass=form.querySelector('input[type=password]');
    var passLabel=pass?(pass.closest('label')||pass):null;
    var row=document.createElement('label');
    row.className='pt-remember';
    row.innerHTML='<input type="checkbox" id="rememberEmail"><span></span>';
    var anchor=passLabel||emailLabel;
    anchor.parentNode.insertBefore(row,anchor.nextSibling);
    var remSpan=row.querySelector('span');
    var setRem=function(){
      if(!remSpan)return;
      remSpan.textContent=isEn()?'Remember my ID or email on this device':'\u0627\u062d\u0641\u0638 \u0627\u0644\u0640ID \u0623\u0648 \u0627\u0644\u0625\u064a\u0645\u064a\u0644 \u0639\u0644\u0649 \u0627\u0644\u062c\u0647\u0627\u0632';
    };
    setRem();
    try{new MutationObserver(setRem).observe(document.documentElement,{attributes:true,attributeFilter:['lang','dir']})}catch(e){}
    var lb2=document.getElementById('lang');
    if(lb2)lb2.addEventListener('click',function(){setTimeout(setRem,120);setTimeout(setRem,700)});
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
