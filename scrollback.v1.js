/* scrollback v1 - returning from the policy/legal pages lands back where you were */
(function(){
  var KEY='stepsy-return-scroll';
  function isDoc(h){return /(policy|legal)\.html/.test(h||'')}
  document.addEventListener('click',function(e){
    var a=e.target.closest('a');if(!a)return;
    if(isDoc(a.getAttribute('href'))){try{sessionStorage.setItem(KEY,String(Math.round(window.scrollY||0)))}catch(err){}}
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
      if(Math.abs(window.scrollY-y)>4&&tries++<8)setTimeout(go,120);
    })();
  }

  /* back-to-top links: no #top hash in the URL, plain JS scroll */
  document.addEventListener('click',function(e){
    var a=e.target.closest('a');if(!a)return;
    var h=a.getAttribute('href')||'';
    if(h==='#top'||h==='#'){
      e.preventDefault();
      try{window.scrollTo({top:0,behavior:'smooth'})}catch(err){window.scrollTo(0,0)}
      if(location.hash)try{history.replaceState(null,'',location.pathname+location.search)}catch(err){}
    }
  },true);
  if(location.hash==='#top'){try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(restore,80)});
  else setTimeout(restore,80);
  setTimeout(restore,0);
})();
