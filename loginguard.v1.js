/* loginguard v1 - the login screen never waits silently */
(function(){
  var LIMIT=20000;
  function isEn(){return document.documentElement.lang==='en'}
  function txt(){return isEn()
    ? 'This is taking longer than usual. Check your connection and try again.'
    : '\u0627\u0644\u062f\u062e\u0648\u0644 \u0628\u064a\u0627\u062e\u062f \u0648\u0642\u062a \u0623\u0637\u0648\u0644 \u0645\u0646 \u0627\u0644\u0645\u0639\u062a\u0627\u062f. \u0631\u0627\u062c\u0639 \u0627\u062a\u0635\u0627\u0644\u0643 \u0628\u0627\u0644\u0625\u0646\u062a\u0631\u0646\u062a \u0648\u062d\u0627\u0648\u0644 \u062a\u0627\u0646\u064a.'}
  function ready(f){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',f);else f()}
  ready(function(){
    var card=document.querySelector('.pt-login');
    var form=card&&card.querySelector('.pt-form');
    if(!card||!form)return;
    var timer=null;
    function appReady(){
      var lv=document.getElementById('live');
      return !!(lv&&lv.textContent.trim().length>80);
    }
    function warn(){
      if(appReady())return;
      var host=(getComputedStyle(card).display!=='none')?card:document.getElementById('live');
      if(!host||host.querySelector('.lg-warn'))return;
      var p=document.createElement('p');
      p.className='pt-msg err lg-warn';
      p.setAttribute('role','alert');
      p.textContent=txt();
      p.style.display='flex';
      host.insertBefore(p,host.firstChild);
      var btn=form.querySelector('button[type=submit]');
      if(btn)btn.disabled=false;
    }
    form.addEventListener('submit',function(){
      if(timer)clearTimeout(timer);
      timer=setTimeout(function(){timer=null;warn()},LIMIT);
    },true);
    Array.prototype.forEach.call(document.querySelectorAll('script[src*="supabase"]'),function(s){
      s.addEventListener('error',function(){setTimeout(warn,50)});
    });
    try{
      var lv=document.getElementById('live');
      if(lv)new MutationObserver(function(){if(timer&&appReady()){clearTimeout(timer);timer=null}}).observe(lv,{childList:true,subtree:true});
    }catch(e){}
  });
})();
