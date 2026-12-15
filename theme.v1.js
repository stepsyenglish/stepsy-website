/* STEPSY theme v1 - light/dark toggle. Default = dark (no class, no visual change). */
(function(){
  var KEY='stepsy-theme', root=document.documentElement;
  function read(){try{return localStorage.getItem(KEY)||'dark'}catch(e){return 'dark'}}
  function paint(){
    var light=root.classList.contains('theme-light');
    var b=document.getElementById('themeToggle');
    if(b){b.setAttribute('aria-pressed',light?'true':'false');b.title=light?'التبديل للوضع الغامق':'التبديل للوضع الفاتح';var s=b.querySelector('span');if(s)s.textContent=light?'غامق':'فاتح'}
    var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',light?'#F4F6FC':'#1B2340');
  }
  function set(t){if(t==='light')root.classList.add('theme-light');else root.classList.remove('theme-light');try{localStorage.setItem(KEY,t)}catch(e){}paint()}
  if(read()==='light')root.classList.add('theme-light');
  function build(){
    var nav=document.querySelector('.nav-in');if(!nav||document.getElementById('themeToggle')||document.getElementById('themeBtn'))return;
    var b=document.createElement('button');
    b.type='button';b.id='themeToggle';b.className='btn sm ghost';b.setAttribute('aria-label','التبديل بين الوضع الفاتح والغامق');
    b.innerHTML='<span>فاتح</span>';
    b.addEventListener('click',function(){set(root.classList.contains('theme-light')?'dark':'light')});
    var lang=document.getElementById('lang');
    if(lang&&lang.parentNode===nav&&lang.nextSibling)nav.insertBefore(b,lang.nextSibling);else nav.appendChild(b);
    paint();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();
