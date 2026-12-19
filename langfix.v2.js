/* langfix v2 - footer links follow the chosen language, including the target page
   (English UI -> policy-en.html, Arabic UI -> policy.html) */
(function(){
  var AR={policy:'\u0633\u064a\u0627\u0633\u0629 \u0627\u0644\u0637\u0627\u0644\u0628',legal:'\u0627\u0644\u0634\u0631\u0648\u0637 \u0648\u0627\u0644\u062e\u0635\u0648\u0635\u064a\u0629',login:'\u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u062f\u062e\u0648\u0644',signup:'\u0633\u062c\u0651\u0644 \u0645\u0639\u0627\u0646\u0627',href:'/policy'};
  var EN={policy:'Student policy',legal:'Terms & Privacy',login:'Log in',signup:'Sign up',href:'/policy'};
  function isEn(){return document.documentElement.lang==='en'}
  function apply(){
    var box=document.getElementById('foot-policy');
    if(!box)return;
    var t=isEn()?EN:AR;
    var p=box.querySelector('a[href="/policy"]')||box.querySelector('a[href="policy.html"]')||box.querySelector('a[href="/policy-en"]')||box.querySelector('a[href="policy-en.html"]');
    var l=box.querySelector('a[data-foot-legal]')||box.querySelector('a[href="legal.html"]');
    if(p){ if(p.textContent!==t.policy)p.textContent=t.policy; if(p.getAttribute('href')!==t.href)p.setAttribute('href',t.href); }
    if(l&&l.textContent!==t.legal)l.textContent=t.legal;
    var sg=document.querySelector('a[data-foot-signup]');
    if(sg&&t.signup&&sg.textContent!==t.signup)sg.textContent=t.signup;
    var g=box.querySelector('a[data-foot-login]');
    if(g&&t.login&&g.textContent!==t.login)g.textContent=t.login;
  }
  function ready(f){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',f);else f()}
  ready(function(){
    apply();
    setTimeout(apply,400);setTimeout(apply,1500);
    try{new MutationObserver(apply).observe(document.documentElement,{attributes:true,attributeFilter:['lang','dir']})}catch(e){}
    var lb=document.getElementById('lang');
    if(lb)lb.addEventListener('click',function(){setTimeout(apply,120);setTimeout(apply,700)});
  });
})();
