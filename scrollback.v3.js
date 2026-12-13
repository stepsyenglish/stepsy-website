/* scrollback v3 - returning to the homepage from any site page lands back where you were */
(function(){
  var KEY='stepsy-return-scroll';
  function samePageLink(h){
    if(!h)return false;
    h=(''+h).trim();
    if(h===''||h.charAt(0)==='#')return false;
    if(/^(mailto:|tel:|javascript:|data:)/i.test(h))return false;
    if(/^[a-z][a-z0-9+.-]*:\/\//i.test(h)||h.indexOf('//')===0)return false;
    return true;
  }
  function save(){try{sessionStorage.setItem(KEY,String(Math.round(window.scrollY||0)))}catch(e){}}
  document.addEventListener('click',function(e){
    var t=e.target,a=t&&t.closest?t.closest('a'):null;
    if(!a)return;
    if(samePageLink(a.getAttribute('href')))save();
  },true);
  function restore(){
    var v=null;try{v=sessionStorage.getItem(KEY)}catch(e){}
    if(v===null)return;
    try{sessionStorage.removeItem(KEY)}catch(e){}
    var y=parseInt(v,10)||0;
    if(y<10)return;
    var tries=0;
    (function go(){
      window.scrollTo(0,y);
      if(Math.abs(window.scrollY-y)>4&&tries++<10)setTimeout(go,120);
    })();
  }

  /* back-to-top links: no #top hash in the URL, plain JS scroll */
  document.addEventListener('click',function(e){
    var t=e.target,a=t&&t.closest?t.closest('a'):null;
    if(!a)return;
    var h=a.getAttribute('href')||'';
    if(h==='#top'||h==='#'){
      e.preventDefault();
      try{window.scrollTo({top:0,behavior:'smooth'})}catch(err){window.scrollTo(0,0)}
      if(location.hash)try{history.replaceState(null,'',location.pathname+location.search)}catch(err){}
    }
  },true);
  if(location.hash==='#top'){try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}}
  function boot(){setTimeout(restore,80)}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
  setTimeout(restore,0);
  window.addEventListener('pageshow',function(e){if(e.persisted)restore()});
})();
