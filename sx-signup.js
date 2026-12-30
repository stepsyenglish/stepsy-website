/* sx-signup v1 - the site's own signup form (markup, validation, submit handler), extracted 1:1
   from app.v13.js?v=8 so one implementation can be mounted on /join and on the placement result
   screen. The home page keeps its own copy inside app.v13.js, unchanged.
   Needs window.CC_ARAB / window.CC_REST (cc.v3.js) and window.STEPSY_ENDPOINT (data.v3.js).
   Usage: SXSignup.mount(rootEl, pageId, placement, forceLang)
          placement = {cefr,num,text,lvl,of,line} or null                                       */
(function(){
'use strict';
var SB_URL='https://gragwxrldlovyncaawye.supabase.co',SB_KEY='sb_publishable_njtVIEZBpeBDLADRBaLkBw_HeWSrTst';
var WA='https://wa.me/message/Z7FOYX2NVGAII1?text='+encodeURIComponent(window.STEPSY_WA_TEXT||'');
var F={ar:{h:'سجّل واتعلم معانا',sub:'سيب بياناتك وهنكلمك على واتساب.',n:'الاسم',w:'رقم الواتساب',e:'الإيميل',pl:'الخطة',plg:'جروب',plp:'برايفت',pc:'كود الخصم (اختياري)',go:'سجّلني',sending:'جاري الإرسال...',badpromo:'الكود ده مش صحيح أو انتهت صلاحيته. راجعه واكتبه تاني، أو سيب الخانة فاضية.',toomany:'وصلتنا محاولات كتير من نفس الجهاز. استنى شوية وجرّب تاني.',congrats:function(c,p){return 'مبروك! الكود <b dir="ltr">'+c+'</b> اتفعّل، ودلوقتي معاك خصم '+p+'%. هنأكد معاك الخصم على واتساب.'},
okh:'تم تسجيلك ✓',ok:'وفريق ستيبسي هيتواصل معاك على الواتساب لتحديد موعد البدء والمستوى.',okwa:'كمل على واتساب',okhome:'الرجوع للصفحة الرئيسية',promo:'كود الخصم اللي كتبته:',
priv:'بياناتك بتتبعت لتيم STEPSY بس عشان نتواصل معاك بخصوص الكورس، ومبنشاركهاش مع حد. بنسجل كمان بلدك ومدينتك التقريبية من الشبكة، مش عنوانك.',
badname:'اكتب اسمك (حرفين على الأقل).',badwa:'رقم الواتساب مش مظبوط. اكتبه من غير المفتاح، أو غيّر الدولة من القايمة.',ccs:'ابحث بالدولة أو المفتاح',ccn:'مفيش نتيجة',ccl:'مفتاح الدولة',bademail:'الإيميل مش مظبوط. اكتبه زي كده: name@example.com',
agree1:'موافق على ',agreeT:'الشروط والأحكام وسياسة الخصوصية',badagree:'لازم توافق على الشروط وسياسة الخصوصية الأول.',
err:'مقدرناش نسجل بياناتك. جرب تاني، أو كلمنا على واتساب.',prev:'تعذر إرسال التسجيل، جرب تاني أو كلمنا على واتساب.',res:'نتيجة تحديد المستوى'},
en:{h:'Sign up and learn with us',sub:'Leave your details and we will message you on WhatsApp.',n:'Name',w:'WhatsApp number',e:'Email',pl:'Plan',plg:'Group',plp:'Private',pc:'Promo code (optional)',go:'Sign me up',sending:'Sending...',badpromo:'This code is not valid or has expired. Check it and try again, or leave the field empty.',toomany:"We received too many attempts from this device. Please wait a little and try again.",congrats:function(c,p){return 'Congratulations! Code <b dir="ltr">'+c+'</b> is active, and you now get '+p+'% off. We will confirm the discount with you on WhatsApp.'},
okh:"You're registered ✓",ok:"A member of the STEPSY team will contact you on WhatsApp to set your start date and level.",okwa:'Continue on WhatsApp',okhome:'Back to the home page',promo:'Promo code recorded:',
priv:'Your details go to the STEPSY team only, to contact you about the course. We do not share them with anyone. We also record your approximate country and city from the network, not your address.',
badname:'Enter your name (at least two letters).',badwa:'That WhatsApp number does not look right. Write it without the country code, or change the country from the list.',ccs:'Search country or code',ccn:'No results',ccl:'Country code',bademail:'That email does not look right. Write it like name@example.com',
agree1:'I agree to the ',agreeT:'terms and privacy policy',badagree:'Please accept the terms and the privacy policy first.',
err:'We could not save your details. Try again, or message us on WhatsApp.',prev:'We could not send your sign-up. Please try again, or message us on WhatsApp.',res:'Placement result'}};


/* the terms page opens in this tab and comes back with the browser's Back: keep what was typed
   so the form is exactly as it was left (the home form does the same under the same key) */
var DK='stepsy-signup-draft';
function draftSave(fm){
  var d={};
  ['name','wa','email','promo'].forEach(function(n){var i=fm.querySelector('[name='+n+']');if(i)d[n]=i.value});
  try{sessionStorage.setItem(DK,JSON.stringify(d))}catch(e){}
}
function draftRestore(fm){
  var d={};try{d=JSON.parse(sessionStorage.getItem(DK)||'{}')}catch(e){}
  var any=false;
  Object.keys(d).forEach(function(n){var i=fm.querySelector('[name='+n+']');if(i&&d[n]){i.value=d[n];any=true}});
  return any;
}
var lang='ar';try{lang=localStorage.getItem('stepsy-lang')==='en'?'en':'ar'}catch(e){}
var placement=null;

function esc(v){return String(v).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function saveSignupRequest(o){
  try{
    return fetch(SB_URL+'/rest/v1/signup_requests',{
      method:'POST',
      headers:{'apikey':SB_KEY,'Authorization':'Bearer '+SB_KEY,'Content-Type':'application/json','Prefer':'return=minimal'},
      body:JSON.stringify(o),
      keepalive:true
    }).catch(function(){});
  }catch(e){return null}
}
function plcHTML(){if(!placement||!placement.line)return '';var p=placement;
  return '<p class="plc"><span class="plc-l">'+F[lang].res+'</span><span class="plc-v"><b dir="ltr">CEFR '+p.cefr+'</b><i>·</i><b>'+(p.lvl||'المستوى')+' '+p.num+' '+(p.of||'')+'</b>'+(p.total!=null?'<i>·</i><b dir="ltr">'+p.total+'/'+p.count+'</b>':'')+'</span></p>'}

var CCS=(window.CC_ARAB||[]).map(function(c){return Object.assign({arab:1},c)}).concat(window.CC_REST||[]);
var ccIso=null,detIso=null;
function ccBy(i){return CCS.filter(function(c){return c.i===i})[0]}
function curCC(){return ccBy(ccIso||detIso||'EG')||CCS[0]}
function flagOf(i){return String.fromCodePoint.apply(null,[].map.call(i,function(ch){return 0x1F1E6+ch.charCodeAt(0)-65}))}
function ccName(c){return lang==='ar'?c.ar:c.en}
function normS(v){return String(v).toLowerCase().replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[\u064B-\u065F]/g,'').trim()}
function parsePhone(raw,cc){
  var s=String(raw).trim();var dg=s.replace(/\D/g,'');if(!dg)return null;
  if(s[0]==='+'||dg.slice(0,2)==='00'){
    if(dg.slice(0,2)==='00'&&s[0]!=='+')dg=dg.slice(2);
    var m=null;[3,2,1].forEach(function(n){if(m)return;var p=dg.slice(0,n);var cands=CCS.filter(function(c){return c.d===p});if(cands.length)m=cands.filter(function(c){return c.i===cc.i})[0]||cands[0]});
    if(!m)return null;cc=m;dg=dg.slice(m.d.length);
  }else if(dg.length>cc.max&&dg.indexOf(cc.d)===0&&dg.length-cc.d.length>=cc.min&&dg.length-cc.d.length<=cc.max+1){dg=dg.slice(cc.d.length)}
  /* people write a local number with a leading zero: drop it here, however many they typed,
     so the stored value is always +<dial><national> and nobody is asked to edit their own number */
  if(dg[0]==='0')dg=dg.replace(/^0+/,'');
  if(dg.length<cc.min||dg.length>cc.max)return null;
  if(cc.p&&!new RegExp('^(?:'+cc.p+')').test(dg))return null;
  return {cc:cc,national:dg,full:'+'+cc.d+dg};
}
function ccButtonHTML(){var c=curCC();return '<span class="ccf" aria-hidden="true">'+flagOf(c.i)+'</span><span class="ccd" dir="ltr">+'+c.d+'</span><svg class="ccv" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M6 9l6 6 6-6"/></svg>'}
function ccListHTML(q){var f=F[lang];q=normS(q).replace(/^\+/,'');
  var L=CCS.filter(function(c){return !q||normS(c.ar).indexOf(q)>=0||normS(c.en).indexOf(q)>=0||c.d.indexOf(q)===0||c.i.toLowerCase()===q});
  if(!L.length)return '<li class="ccn">'+f.ccn+'</li>';
  var cur=curCC().i;
  return L.map(function(c){return '<li role="option" tabindex="-1" data-i="'+c.i+'" aria-selected="'+(c.i===cur)+'"><span class="ccf" aria-hidden="true">'+flagOf(c.i)+'</span><span class="ccnm">'+esc(ccName(c))+'</span><span class="ccd" dir="ltr">+'+c.d+'</span></li>'}).join('')}
function detectCountry(){
  if(detectCountry.p)return detectCountry.p;
  detectCountry.p=(function(){return (async function(){try{var ac=new AbortController(),tm=setTimeout(function(){ac.abort()},2500);var r=await fetch('/api/country',{signal:ac.signal,cache:'no-store'});clearTimeout(tm);if(r.ok&&(r.headers.get('content-type')||'').indexOf('json')>=0){var j=await r.json();var m=/\(([A-Z]{2})\)\s*$/.exec(String(j.country||''));if(m&&ccBy(m[1]))detIso=m[1]}}catch(e){}
    document.querySelectorAll('form.signup .ccb').forEach(function(b){if(!ccIso)b.innerHTML=ccButtonHTML()})})()})();
  return detectCountry.p}
function formHTML(id){var f=F[lang];return '<form class="signup" data-f="'+id+'" novalidate><h3>'+f.h+'</h3><p class="sub">'+f.sub+'</p>'+
'<div class="fld"><span class="pl-lbl">'+f.pl+'</span><div class="geo pl-pick" role="radiogroup" aria-label="'+f.pl+'"><button type="button" class="geo-b" role="radio" aria-checked="true" data-p="group">'+f.plg+'</button><button type="button" class="geo-b" role="radio" aria-checked="false" data-p="private">'+f.plp+'</button></div><input type="hidden" name="plan" value="group"></div>'+
'<div class="fld"><input name="name" required autocomplete="name" placeholder="'+f.n+'" aria-label="'+f.n+'"><small class="fe" data-e="name"></small></div>'+
'<div class="fld fld-wa"><div class="ph" dir="ltr"><button type="button" class="ccb" aria-haspopup="listbox" aria-expanded="false" aria-label="'+f.ccl+'">'+ccButtonHTML()+'</button><input name="wa" required inputmode="tel" autocomplete="tel" dir="ltr" placeholder="'+f.w+'" aria-label="'+f.w+'"></div><div class="ccp" hidden dir="'+(lang==='ar'?'rtl':'ltr')+'"><input type="search" class="ccq" autocomplete="off" placeholder="'+f.ccs+'" aria-label="'+f.ccs+'"><ul role="listbox" class="ccl"></ul></div><small class="fe" data-e="wa"></small></div>'+
'<div class="fld"><label class="pcw"><svg class="pci" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M20 12v9H4v-9M2 7h20v5H2zM12 21V7M12 7H7.5a2.5 2.5 0 1 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 1 0 0-5C13 2 12 7 12 7z"/></svg><input name="promo" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="40" placeholder="'+f.pc+'" aria-label="'+f.pc+'"></label><small class="fe" data-e="promo"></small></div>'+
'<div class="fld"><input name="email" type="email" required autocomplete="email" dir="ltr" placeholder="'+f.e+'" aria-label="'+f.e+'"><small class="fe" data-e="email"></small></div>'+
'<input name="company" tabindex="-1" autocomplete="off" class="hp" aria-hidden="true">'+
plcHTML()+'<label class="agree"><input type="checkbox" name="agree" required aria-required="true"><span>'+f.agree1+'<a href="/legal">'+f.agreeT+'</a></span></label><small class="fe" data-e="agree"></small><button class="btn" type="submit">'+f.go+'</button><p class="priv"><svg class="lk" viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path fill="currentColor" d="M17 9V7a5 5 0 0 0-10 0v2H5v12h14V9h-2zM9 7a3 3 0 0 1 6 0v2H9V7z"/></svg> '+f.priv+'</p><p class="msg" role="status" aria-live="polite"></p></form>'}
function jsonp(ep,data){return new Promise(function(res){var cb='stepsyCb'+Math.random().toString(36).slice(2,10);var sc=document.createElement('script');var done=false;
  var clean=function(v){if(done)return;done=true;try{delete window[cb]}catch(e){window[cb]=undefined}if(sc.parentNode)sc.parentNode.removeChild(sc);res(v)};
  window[cb]=function(j){clean(j&&typeof j==='object'?j:{ok:false})};
  var q=new URLSearchParams();Object.keys(data).forEach(function(k){q.set(k,data[k]==null?'':String(data[k]))});q.set('callback',cb);
  sc.src=ep+(ep.indexOf('?')<0?'?':'&')+q.toString();sc.onerror=function(){clean({ok:false})};
  document.head.appendChild(sc);setTimeout(function(){clean({ok:false})},15000)})}

function fitPromo(i){var cs=getComputedStyle(i),c=fitPromo.c||(fitPromo.c=document.createElement('canvas').getContext('2d'));c.font=cs.fontWeight+' '+cs.fontSize+' '+cs.fontFamily;var t=i.value||i.placeholder||'';i.style.width=Math.ceil(c.measureText(t).width)+6+'px'}
function bindForm(root){root.querySelectorAll('.pcw input').forEach(function(i){fitPromo(i);i.addEventListener('input',function(){fitPromo(i)});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){fitPromo(i)})});
root.querySelectorAll('form.signup').forEach(function(fm){
 if(fm.dataset.sxBound)return; fm.dataset.sxBound='1';
 var btn=fm.querySelector('button[type=submit]'),msg=fm.querySelector('.msg');
 var cb=fm.querySelector('.ccb'),pn=fm.querySelector('.ccp'),pq=fm.querySelector('.ccq'),pl=fm.querySelector('.ccl'),wi=fm.querySelector('[name=wa]');
 var setCC=function(iso){ccIso=iso;fm.querySelectorAll('.ccb').forEach(function(b){b.innerHTML=ccButtonHTML()})};
 var closeP=function(){pn.hidden=true;cb.setAttribute('aria-expanded','false')};
 var openP=function(){pq.value='';pl.innerHTML=ccListHTML('');pn.hidden=false;cb.setAttribute('aria-expanded','true');var sel=pl.querySelector('[aria-selected=true]');if(sel)pl.scrollTop=Math.max(0,sel.offsetTop-pl.offsetTop-60);setTimeout(function(){try{pq.focus({preventScroll:true})}catch(e){pq.focus()}},0)};
 cb.addEventListener('click',function(){pn.hidden?openP():closeP()});
 pq.addEventListener('input',function(){pl.innerHTML=ccListHTML(pq.value)});
 pq.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();var it=pl.querySelector('li[data-i]');if(it){setCC(it.dataset.i);closeP();wi.focus()}}else if(e.key==='Escape'){closeP();cb.focus()}});
 pl.addEventListener('click',function(e){var it=e.target.closest('li[data-i]');if(it){setCC(it.dataset.i);closeP();wi.focus();setErr('wa','')}});
 document.addEventListener('click',function(e){if(!fm.isConnected)return;if(!pn.hidden&&!fm.querySelector('.fld-wa').contains(e.target))closeP()});
 wi.addEventListener('input',function(){var v=wi.value.trim();if(v[0]==='+'||v.slice(0,2)==='00'){var p=parsePhone(v,curCC());if(p&&p.cc.i!==curCC().i)setCC(p.cc.i)}});
 fm.querySelectorAll('.pl-pick .geo-b').forEach(function(b){b.addEventListener('click',function(){fm.querySelectorAll('.pl-pick .geo-b').forEach(function(x){x.setAttribute('aria-checked',String(x===b))});var pi=fm.querySelector('[name=plan]');if(pi)pi.value=b.dataset.p})});
 detectCountry();

 var setErr=function(n,v){var el=fm.querySelector('.fe[data-e="'+n+'"]'),inp=fm.querySelector('[name="'+n+'"]');if(el)el.textContent=v||'';if(inp){inp.classList.toggle('bad',!!v);if(v)inp.setAttribute('aria-invalid','true');else inp.removeAttribute('aria-invalid')}};
 fm.querySelectorAll('input').forEach(function(inp){inp.addEventListener('input',function(){if(inp.classList.contains('bad'))setErr(inp.name,'')})});
 fm.addEventListener('input',function(){draftSave(fm)});
 fm.addEventListener('change',function(){draftSave(fm)});
 fm.onsubmit=async function(ev){ev.preventDefault();var f=F[lang];
  if(fm.dataset.busy)return;
  var d=Object.fromEntries(new FormData(fm));if(d.company)return;
  var name=(d.name||'').trim(),wa=(d.wa||'').trim(),em=(d.email||'').trim(),promo=(d.promo||'').trim().slice(0,40),plan=(d.plan||'').trim().slice(0,12);
  ['name','wa','email','promo','agree'].forEach(function(n){setErr(n,'')});
  var ok=true;
  if(!fm.querySelector('[name=agree]').checked){setErr('agree',f.badagree);ok=false}
  if(name.length<2){setErr('name',f.badname);ok=false}
  var ph=parsePhone(wa,curCC());
  if(!ph){setErr('wa',f.badwa);ok=false}else if(ph.cc.i!==curCC().i)ccIso=ph.cc.i;
  if(!em){setErr('email',f.bademail);ok=false}else if(!/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(em)){setErr('email',f.bademail);ok=false}
  if(!ok){var first=fm.querySelector('[aria-invalid=true]');if(first)first.focus();return}
  fm.dataset.busy='1';btn.disabled=true;var old=btn.textContent;btn.textContent=f.sending;msg.textContent='';msg.className='msg';
  var country='',region='',city='';try{var ac=new AbortController(),tm=setTimeout(function(){ac.abort()},2500);var r=await fetch('/api/country',{signal:ac.signal,cache:'no-store'});clearTimeout(tm);if(r.ok&&(r.headers.get('content-type')||'').indexOf('json')>=0){var j=await r.json();country=String(j.country||'').slice(0,60);region=String(j.region||'').slice(0,60);city=String(j.city||'').slice(0,60)}}catch(e){}
  /* one writer for every public form: /api/signup writes the row (the browser cannot - the table
     refuses an anonymous insert) and then tells Apps Script so the sheet gets its copy. The
     response is the truth: ok means the request is stored, whatever happened to the sheet. */
  var res=null;
  try{
    var rr=await fetch('/api/signup',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({name:name,email:em,wa:ph.full,cc:ph.cc.i,plan:plan,promo:promo,lang:lang,page:fm.dataset.f||'',country:country,region:region,city:city,placement:(placement?placement.text:''),test_level:(placement?(placement.cefr+' '+placement.num):''),agree:true})});
    res=await rr.json();
  }catch(e){res=null}
  if(res&&res.ok){
    fm.reset();
    fm.innerHTML='<div class="done" role="status"><div class="tick"><svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path fill="none" stroke="#0b3b1d" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7.5"/></svg></div><h3>'+f.okh+'</h3><p>'+f.ok+'</p>'+(res.promo?'<p class="okp">'+f.congrats(esc(res.promo),+res.pct||15)+'</p>':'')+'<a class="btn wa" href="'+WA+'" target="_blank" rel="noopener">'+f.okwa+'</a><a class="home" href="/">'+f.okhome+'</a></div>';
    var sb=document.getElementById('signup-box');if(sb&&sb.contains(fm))sb.dataset.done='1';
    try{if(fm.dispatchEvent)fm.dispatchEvent(new CustomEvent('sx-signup-done',{bubbles:true}))}catch(e){}
  }else if(res&&res.error==='promo'){
    delete fm.dataset.busy;btn.disabled=false;btn.textContent=old;setErr('promo',f.badpromo);var pi=fm.querySelector('[name=promo]');if(pi)pi.focus();
  }else if(res&&res.error==='rate_limited'){
    /* the server's signup limiter: say what happened instead of the generic "something went wrong",
       which would invite the same person to press the button again */
    delete fm.dataset.busy;btn.disabled=false;btn.textContent=old;
    msg.textContent=f.toomany;msg.className='msg bad';
  }else{
    delete fm.dataset.busy;btn.disabled=false;btn.textContent=old;
    msg.textContent=f.err;msg.className='msg bad';
  }
 };
});
}

function mount(root,id,plc,forceLang){
  if(!root)return null;
  if(forceLang)lang=forceLang;
  placement=plc||null;
  root.innerHTML=formHTML(id);
  bindForm(root);
  var fm=root.querySelector('form.signup');
  /* coming back from the terms page: same values, and the form back in view */
  if(fm&&draftRestore(fm)){
    setTimeout(function(){try{fm.scrollIntoView({block:'center'})}catch(e){}},80);
  }
  return fm;
}
window.SXSignup={mount:mount,formHTML:formHTML,bindForm:bindForm,version:'1'};
})();
