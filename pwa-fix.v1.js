/* STEPSY install bar v1 - audit item 17b. Watches for the bar pwa.v1.js builds and gives it
   real layout space: --pwa-bar-h, a body padding, and a class so CSS can lift the chat bubble. */
(function(){
  var html=document.documentElement, obs=null;
  function apply(){
    var body=document.body; if(!body) return;
    var bar=document.getElementById('pwaBar');
    if(bar){
      var h=Math.round(bar.getBoundingClientRect().height)||0;
      if(!h) return;
      html.style.setProperty('--pwa-bar-h',h+'px');
      html.classList.add('pwa-bar-on');
      var want=(h+16)+'px';
      if(body.style.paddingBottom!==want) body.style.paddingBottom=want;
    } else {
      if(html.classList.contains('pwa-bar-on')){
        html.classList.remove('pwa-bar-on');
        html.style.removeProperty('--pwa-bar-h');
        body.style.paddingBottom='';
      }
    }
  }
  function start(){
    if(!obs) obs=new MutationObserver(apply);
    obs.observe(document.body,{childList:true,subtree:false});
    addEventListener('resize',apply);
    addEventListener('orientationchange',apply);
    apply();
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
})();
