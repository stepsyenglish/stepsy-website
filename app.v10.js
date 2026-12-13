(function(){
try{(function(){var pre0=document.getElementById('pre');if(pre0)setTimeout(function(){pre0.classList.add('done')},3200)})()}catch(e){}
try{document.querySelectorAll('[data-logo]').forEach(e=>{e.innerHTML=window.STEPSY_LOGO(e.dataset.logo)})}catch(e){}
try{window.STEPSY_LAYOUT()}catch(e){}const SL=()=>{try{window.STEPSY_LAYOUT()}catch(e){}};addEventListener('load',SL);setTimeout(SL,600);setTimeout(SL,2500);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(SL);
const WA='https://wa.me/message/Z7FOYX2NVGAII1?text='+encodeURIComponent(window.STEPSY_WA_TEXT||'');
const L=window.LEVELS,C=window.COURSES,P=window.PLANS,MAP=window.MAP,Q=window.QUESTIONS,T=window.T,R=window.REVIEWS;
const STATIC=location.search.includes('static');if(STATIC)document.documentElement.classList.add('static');
let lang='ar';try{lang=localStorage.getItem('stepsy-lang')||'ar'}catch(e){}
let cur='A1',stage='quiz',i=0,ans=Array(Q.length).fill(null);
const t=k=>T[lang][k];
const tabs=document.getElementById('tabs'),box=document.getElementById('course-box'),quiz=document.getElementById('quiz'),rev=document.getElementById('rev-list');
const seen=new WeakSet();
let featReady=false;const revealFeats=()=>{featReady=true;document.querySelectorAll('.feat.rv').forEach(e=>{try{io.unobserve(e)}catch(x){}io.observe(e)})};
const io=window.IntersectionObserver?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const isFeat=e.target.classList.contains('feat');if(isFeat&&!featReady)return;e.target.classList.add('in');if(isFeat||e.target.matches('.stats li')){try{io.unobserve(e.target)}catch(x){}}const c=e.target.querySelector('.count');if(c&&!seen.has(c)){seen.add(c);setTimeout(function(){countUp(c)},520)}}}),{threshold:.12}):{observe:function(e){e.classList.add('in')}};
function observe(){document.querySelectorAll('.rv,.split').forEach(e=>{if(STATIC)e.classList.add('in');else io.observe(e)})}
function splitAll(instant){
  document.querySelectorAll('.split').forEach(el=>{
    const html=el.innerHTML.replace(/<span class="w">|<\/span>/g,'');
    el.innerHTML=html.split(/(<br\s*\/?>)/).map(part=>/^<br/.test(part)?part:part.trim().split(/\s+/).filter(Boolean).map((w,k)=>`<span class="w"><span style="transition-delay:${k*70}ms">${w}</span></span>`).join(' ')).join('');
    el.classList.remove('in');
    if(instant){el.querySelectorAll('.w>span').forEach(function(sp){sp.style.transition='none';sp.style.transitionDelay='0ms'});el.classList.add('in')}
  });
  observe();
}
function renderStatic(instant){
  document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
  try{document.title=t('meta_title');[['name','description','meta_desc'],['property','og:title','meta_title'],['property','og:description','meta_desc'],['name','twitter:title','meta_title'],['name','twitter:description','meta_desc']].forEach(function(m){var el=document.querySelector('meta['+m[0]+'="'+m[1]+'"]');if(el&&t(m[2]))el.setAttribute('content',t(m[2]))});var es=document.querySelector('[data-i="end_sub"]');if(es)es.dir=lang==='ar'?'rtl':'ltr'}catch(e){}
  document.querySelectorAll('[data-i]').forEach(e=>{e.innerHTML=t(e.dataset.i)});
  document.querySelectorAll('a[href^="https://wa.me/message/"]').forEach(el=>{el.href=WA});
  document.getElementById('lang').textContent=lang==='ar'?'EN':'عربي';
  tabs.innerHTML='';
  ['A','B','C'].forEach(p=>{const g=document.createElement('div');g.className='plan plan-'+p;g.innerHTML=`<span class="plan-name">${P[p].short[lang]} <span dir="ltr">${{A:"1-3",B:"4-6",C:"7-9"}[p]}</span></span>`;
    Object.keys(C).filter(k=>C[k].plan===p).forEach(k=>{const b=document.createElement('button');b.className='tab';b.type='button';b.dataset.id=k;b.setAttribute('role','tab');b.innerHTML=C[k].num;b.setAttribute('aria-label',t('level')+' '+C[k].num);b.onclick=()=>{cur=k;renderCourse()};g.appendChild(b)});
    tabs.appendChild(g)});
  renderCourse();
  rev.innerHTML=R.map((r,k)=>`<figure class="glass review rv d${k%2}"><blockquote dir="${r.dir}" style="text-align:${r.dir==='ltr'?'left':'right'}">${r.text}</blockquote><figcaption><span>${t('who')}</span></figcaption></figure>`).join('');
  stage==='result'?result():step();
  renderSignup();
  splitAll(instant);tilt();
}
function renderCourse(){
  const c=C[cur];
  tabs.querySelectorAll('.tab').forEach(b=>b.setAttribute('aria-selected',b.dataset.id===cur));
  box.innerHTML=`<span class="lvl">${t('level')} ${c.num} ${t('of9')} · ${P[c.plan].short[lang]}</span><h3>${c.title[lang]}</h3><p class="lv-lead">${t('lv_lead')}</p><ul>${c.points[lang].map(p=>`<li>${p}</li>`).join('')}</ul><p class="meta">${t('meta')}</p><p class="course-cta"><a class="btn wa" href="${WA}" target="_blank" rel="noopener">${t('book')}</a></p>`;
}
function step(){
  const q=Q[i],o=ord[i]||(ord[i]=shuf());
  quiz.innerHTML=`<div class="progress"><i style="width:${i/Q.length*100}%"></i></div>
  <div class="q-meta">${t('q_of')(i+1,Q.length)}</div><p class="q">${q.q}</p>
  <div class="opts">${o.map(k=>`<button type="button" class="opt${ans[i]===k?' sel':''}" data-k="${k}">${q.o[k]}</button>`).join('')}</div>
  <div class="row"><button type="button" class="btn ghost" id="prev" ${i?'':'disabled'}>${t('prev')}</button>
  <button type="button" class="btn" id="next" ${ans[i]===null?'disabled':''}>${i===Q.length-1?t('finish'):t('next')}</button></div>`;
  quiz.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{ans[i]=+b.dataset.k;saveQuiz();step()});
  quiz.querySelector('#prev').onclick=()=>{i--;saveQuiz();step()};
  quiz.querySelector('#next').onclick=()=>{if(i===Q.length-1){stage='result';result()}else{i++;saveQuiz();step()}};
}
function level(){
  const sc={};L.forEach(l=>sc[l.id]=[0,0]);
  Q.forEach((q,k)=>{sc[q.l][1]++;if(ans[k]===q.a)sc[q.l][0]++});
  const R=id=>sc[id][1]?sc[id][0]/sc[id][1]:0;
  let idx=0,cs=0,cn=0;for(let k=0;k<L.length;k++){const s=sc[L[k].id];cs+=s[0];cn+=s[1];if(R(L[k].id)>=0.6&&cs/cn>=0.6)idx=k}
  const last=L.length-1;let course;
  if(idx===last){const r=R(L[last].id);course=r>=0.99?'C3':(r>=0.83?'C2':'C1')}
  else{course=MAP[L[idx].id][R(L[idx+1].id)>=0.5?1:0]}
  return {cefr:L[idx].id,course};
}
let placement=null;
const QK='stepsy-quiz-v3';
const shuf=()=>{const a=[0,1,2,3];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const t=a[i];a[i]=a[j];a[j]=t}return a};
let ord=Q.map(shuf);
function saveQuiz(){try{if(stage==='result'){localStorage.removeItem(QK);return}localStorage.setItem(QK,JSON.stringify({i,ans,ord,ts:Date.now()}))}catch(e){}}
function loadQuiz(){try{const s2=JSON.parse(localStorage.getItem(QK)||'null');if(!s2||!s2.ts||Date.now()-s2.ts>12*3600e3)return false;if(!Array.isArray(s2.ans)||s2.ans.length!==Q.length)return false;if(typeof s2.i!=='number'||s2.i<0||s2.i>=Q.length)return false;if(!s2.ans.some(a=>a!==null))return false;i=s2.i;ans=s2.ans;if(Array.isArray(s2.ord)&&s2.ord.length===Q.length)ord=s2.ord;return true}catch(e){return false}}
const F={ar:{h:'سجّل واتعلم معانا',sub:'سيب بياناتك وهنكلمك على واتساب.',n:'الاسم',w:'رقم الواتساب',e:'الإيميل (اختياري)',pl:'الخطة',plg:'جروب',plp:'برايفت',pc:'كود الخصم (اختياري)',go:'سجّلني',sending:'جاري الإرسال...',badpromo:'الكود ده مش صحيح أو انتهت صلاحيته. راجعه واكتبه تاني، أو سيب الخانة فاضية.',congrats:(c,p)=>`مبروك! الكود <b dir="ltr">${c}</b> اتفعّل، ودلوقتي معاك خصم ${p}%. هنأكد معاك الخصم على واتساب.`,
okh:'تم تسجيلك بنجاح',ok:'هنتواصل معاك قريبًا على واتساب لتحديد موعد بداية مستواك.',okwa:'كمل على واتساب',promo:'كود الخصم اللي كتبته:',
priv:'بياناتك بتتبعت لتيم STEPSY بس عشان نتواصل معاك بخصوص الكورس، ومبنشاركهاش مع حد. بنسجل كمان بلدك ومدينتك التقريبية من الشبكة، مش عنوانك.',
badname:'اكتب اسمك (حرفين على الأقل).',badwa:'رقم الواتساب مش مظبوط. اكتبه من غير المفتاح، أو غيّر الدولة من القايمة.',ccs:'ابحث بالدولة أو المفتاح',ccn:'مفيش نتيجة',ccl:'مفتاح الدولة',bademail:'الإيميل مش مظبوط. اكتبه زي كده: name@example.com',
agree1:'موافق على ',agreeT:'الشروط والأحكام',agree2:' و',agreeP:'سياسة الخصوصية',badagree:'لازم توافق على الشروط وسياسة الخصوصية الأول.',
err:'مقدرناش نسجل بياناتك. جرب تاني، أو كلمنا على واتساب.',prev:'تعذر إرسال التسجيل، جرب تاني أو كلمنا على واتساب.',res:'نتيجة تحديد المستوى'},
en:{h:'Sign up and learn with us',sub:'Leave your details and we will message you on WhatsApp.',n:'Name',w:'WhatsApp number',e:'Email (optional)',pl:'Plan',plg:'Group',plp:'Private',pc:'Promo code (optional)',go:'Sign me up',sending:'Sending...',badpromo:'This code is not valid or has expired. Check it and try again, or leave the field empty.',congrats:(c,p)=>`Congratulations! Code <b dir="ltr">${c}</b> is active, and you now get ${p}% off. We will confirm the discount with you on WhatsApp.`,
okh:"You're registered!",ok:"We'll contact you soon on WhatsApp to set the start date of your level.",okwa:'Continue on WhatsApp',promo:'Promo code recorded:',
priv:'Your details go to the STEPSY team only, to contact you about the course. We do not share them with anyone. We also record your approximate country and city from the network, not your address.',
badname:'Enter your name (at least two letters).',badwa:'That WhatsApp number does not look right. Write it without the country code, or change the country from the list.',ccs:'Search country or code',ccn:'No results',ccl:'Country code',bademail:'That email does not look right. Write it like name@example.com',
agree1:'I agree to the ',agreeT:'terms',agree2:' and the ',agreeP:'privacy policy',badagree:'Please accept the terms and the privacy policy first.',
err:'We could not save your details. Try again, or message us on WhatsApp.',prev:'We could not send your sign-up. Please try again, or message us on WhatsApp.',res:'Placement result'}};
const SB_URL='https://gragwxrldlovyncaawye.supabase.co',SB_KEY='sb_publishable_njtVIEZBpeBDLADRBaLkBw_HeWSrTst';
function saveSignupRequest(o){
  try{
    return fetch(SB_URL+'/rest/v1/signup_requests',{
      method:'POST',
      headers:{'apikey':SB_KEY,'Authorization':'Bearer '+SB_KEY,'Content-Type':'application/json','Prefer':'return=minimal'},
      body:JSON.stringify(o),
      keepalive:true
    }).catch(()=>{});
  }catch(e){return null}
}
function esc(v){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function plcHTML(){if(!placement)return '';const f=F[lang],p=placement;
  return `<p class="plc"><span class="plc-l">${f.res}</span><span class="plc-v"><b dir="ltr">CEFR ${p.cefr}</b><i>·</i><b>${t('level')} ${p.num} ${t('of9')}</b><i>·</i><b dir="ltr">${p.total}/${p.count}</b></span></p>`}

const CCS=(window.CC_ARAB||[]).map(c=>Object.assign({arab:1},c)).concat(window.CC_REST||[]);
let ccIso=null,detIso=null;
const ccBy=i=>CCS.find(c=>c.i===i);
const curCC=()=>ccBy(ccIso||detIso||'EG')||CCS[0];
const flagOf=i=>String.fromCodePoint(...[...i].map(ch=>0x1F1E6+ch.charCodeAt(0)-65));
const ccName=c=>lang==='ar'?c.ar:c.en;
const normS=v=>String(v).toLowerCase().replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[\u064B-\u065F]/g,'').trim();
function parsePhone(raw,cc){
  const s=String(raw).trim();let dg=s.replace(/\D/g,'');if(!dg)return null;
  if(s[0]==='+'||dg.slice(0,2)==='00'){
    if(dg.slice(0,2)==='00'&&s[0]!=='+')dg=dg.slice(2);
    let m=null;[3,2,1].forEach(n=>{if(m)return;const p=dg.slice(0,n);const cands=CCS.filter(c=>c.d===p);if(cands.length)m=cands.find(c=>c.i===cc.i)||cands[0]});
    if(!m)return null;cc=m;dg=dg.slice(m.d.length);
  }else if(dg.length>cc.max&&dg.indexOf(cc.d)===0&&dg.length-cc.d.length>=cc.min&&dg.length-cc.d.length<=cc.max+1){dg=dg.slice(cc.d.length)}
  if(dg[0]==='0')dg=dg.slice(1);
  if(dg.length<cc.min||dg.length>cc.max)return null;
  if(cc.p&&!new RegExp('^(?:'+cc.p+')').test(dg))return null;
  return {cc:cc,national:dg,full:'+'+cc.d+dg};
}
function ccButtonHTML(){const c=curCC();return `<span class="ccf" aria-hidden="true">${flagOf(c.i)}</span><span class="ccd" dir="ltr">+${c.d}</span><svg class="ccv" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M6 9l6 6 6-6"/></svg>`}
function ccListHTML(q){const f=F[lang];q=normS(q).replace(/^\+/,'');
  const L=CCS.filter(c=>!q||normS(c.ar).includes(q)||normS(c.en).includes(q)||c.d.indexOf(q)===0||c.i.toLowerCase()===q);
  if(!L.length)return `<li class="ccn">${f.ccn}</li>`;
  const cur=curCC().i;
  return L.map(c=>`<li role="option" tabindex="-1" data-i="${c.i}" aria-selected="${c.i===cur}"><span class="ccf" aria-hidden="true">${flagOf(c.i)}</span><span class="ccnm">${esc(ccName(c))}</span><span class="ccd" dir="ltr">+${c.d}</span></li>`).join('')}
function detectCountry(){
  if(detectCountry.p)return detectCountry.p;
  detectCountry.p=(async()=>{try{const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),2500);const r=await fetch('/api/country',{signal:ac.signal,cache:'no-store'});clearTimeout(tm);if(r.ok&&(r.headers.get('content-type')||'').includes('json')){const j=await r.json();const m=/\(([A-Z]{2})\)\s*$/.exec(String(j.country||''));if(m&&ccBy(m[1]))detIso=m[1]}}catch(e){}
    document.querySelectorAll('form.signup .ccb').forEach(b=>{if(!ccIso)b.innerHTML=ccButtonHTML()})})();
  return detectCountry.p}
function formHTML(id){const f=F[lang];return `<form class="signup" data-f="${id}" novalidate><h3>${f.h}</h3><p class="sub">${f.sub}</p>
<div class="fld"><span class="pl-lbl">${f.pl}</span><div class="geo pl-pick" role="radiogroup" aria-label="${f.pl}"><button type="button" class="geo-b" role="radio" aria-checked="false" data-p="group">${f.plg}</button><button type="button" class="geo-b" role="radio" aria-checked="false" data-p="private">${f.plp}</button></div><input type="hidden" name="plan" value=""></div>
<div class="fld"><input name="name" required autocomplete="name" placeholder="${f.n}" aria-label="${f.n}"><small class="fe" data-e="name"></small></div>
<div class="fld fld-wa"><div class="ph" dir="ltr"><button type="button" class="ccb" aria-haspopup="listbox" aria-expanded="false" aria-label="${f.ccl}">${ccButtonHTML()}</button><input name="wa" required inputmode="tel" autocomplete="tel" dir="ltr" placeholder="${f.w}" aria-label="${f.w}"></div><div class="ccp" hidden dir="${lang==='ar'?'rtl':'ltr'}"><input type="search" class="ccq" autocomplete="off" placeholder="${f.ccs}" aria-label="${f.ccs}"><ul role="listbox" class="ccl"></ul></div><small class="fe" data-e="wa"></small></div>
<div class="fld"><label class="pcw"><svg class="pci" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M20 12v9H4v-9M2 7h20v5H2zM12 21V7M12 7H7.5a2.5 2.5 0 1 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 1 0 0-5C13 2 12 7 12 7z"/></svg><input name="promo" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="40" placeholder="${f.pc}" aria-label="${f.pc}"></label><small class="fe" data-e="promo"></small></div>
<div class="fld"><input name="email" type="email" autocomplete="email" dir="ltr" placeholder="${f.e}" aria-label="${f.e}"><small class="fe" data-e="email"></small></div>
<input name="company" tabindex="-1" autocomplete="off" class="hp" aria-hidden="true">
${plcHTML()}<label class="agree"><input type="checkbox" name="agree"><span>${f.agree1}<a href="terms.html" target="_blank" rel="noopener">${f.agreeT}</a>${f.agree2}<a href="privacy.html" target="_blank" rel="noopener">${f.agreeP}</a></span></label><small class="fe" data-e="agree"></small><button class="btn" type="submit">${f.go}</button><p class="priv"><svg class="lk" viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path fill="currentColor" d="M17 9V7a5 5 0 0 0-10 0v2H5v12h14V9h-2zM9 7a3 3 0 0 1 6 0v2H9V7z"/></svg> ${f.priv}</p><p class="msg" role="status" aria-live="polite"></p></form>`}
function jsonp(ep,data){return new Promise(res=>{const cb='stepsyCb'+Math.random().toString(36).slice(2,10);const sc=document.createElement('script');let done=false;
  const clean=v=>{if(done)return;done=true;try{delete window[cb]}catch(e){window[cb]=undefined}if(sc.parentNode)sc.parentNode.removeChild(sc);res(v)};
  window[cb]=j=>clean(j&&typeof j==='object'?j:{ok:false});
  const q=new URLSearchParams();Object.keys(data).forEach(k=>q.set(k,data[k]==null?'':String(data[k])));q.set('callback',cb);
  sc.src=ep+(ep.indexOf('?')<0?'?':'&')+q.toString();sc.onerror=()=>clean({ok:false});
  document.head.appendChild(sc);setTimeout(()=>clean({ok:false}),15000)})}

function fitPromo(i){const cs=getComputedStyle(i),c=fitPromo.c||(fitPromo.c=document.createElement('canvas').getContext('2d'));c.font=cs.fontWeight+' '+cs.fontSize+' '+cs.fontFamily;const t=i.value||i.placeholder||'';i.style.width=Math.ceil(c.measureText(t).width)+6+'px'}
function bindForm(root){root.querySelectorAll('.pcw input').forEach(i=>{fitPromo(i);i.addEventListener('input',()=>fitPromo(i));if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>fitPromo(i))});
root.querySelectorAll('form.signup').forEach(fm=>{
 const btn=fm.querySelector('button[type=submit]'),msg=fm.querySelector('.msg');
 const cb=fm.querySelector('.ccb'),pn=fm.querySelector('.ccp'),pq=fm.querySelector('.ccq'),pl=fm.querySelector('.ccl'),wi=fm.querySelector('[name=wa]');
 const setCC=iso=>{ccIso=iso;fm.querySelectorAll('.ccb').forEach(b=>b.innerHTML=ccButtonHTML())};
 const closeP=()=>{pn.hidden=true;cb.setAttribute('aria-expanded','false')};
 const openP=()=>{pq.value='';pl.innerHTML=ccListHTML('');pn.hidden=false;cb.setAttribute('aria-expanded','true');const sel=pl.querySelector('[aria-selected=true]');if(sel)pl.scrollTop=Math.max(0,sel.offsetTop-pl.offsetTop-60);setTimeout(()=>{try{pq.focus({preventScroll:true})}catch(e){pq.focus()}},0)};
 cb.addEventListener('click',()=>{pn.hidden?openP():closeP()});
 pq.addEventListener('input',()=>{pl.innerHTML=ccListHTML(pq.value)});
 pq.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();const it=pl.querySelector('li[data-i]');if(it){setCC(it.dataset.i);closeP();wi.focus()}}else if(e.key==='Escape'){closeP();cb.focus()}});
 pl.addEventListener('click',e=>{const it=e.target.closest('li[data-i]');if(it){setCC(it.dataset.i);closeP();wi.focus();setErr('wa','')}});
 document.addEventListener('click',e=>{if(!fm.isConnected)return;if(!pn.hidden&&!fm.querySelector('.fld-wa').contains(e.target))closeP()});
 wi.addEventListener('input',()=>{const v=wi.value.trim();if(v[0]==='+'||v.slice(0,2)==='00'){const p=parsePhone(v,curCC());if(p&&p.cc.i!==curCC().i)setCC(p.cc.i)}});
 fm.querySelectorAll('.pl-pick .geo-b').forEach(b=>b.addEventListener('click',()=>{fm.querySelectorAll('.pl-pick .geo-b').forEach(x=>x.setAttribute('aria-checked',String(x===b)));const pi=fm.querySelector('[name=plan]');if(pi)pi.value=b.dataset.p}));
 detectCountry();

 const setErr=(n,v)=>{const el=fm.querySelector('.fe[data-e="'+n+'"]'),inp=fm.querySelector('[name="'+n+'"]');if(el)el.textContent=v||'';if(inp){inp.classList.toggle('bad',!!v);if(v)inp.setAttribute('aria-invalid','true');else inp.removeAttribute('aria-invalid')}};
 fm.querySelectorAll('input').forEach(inp=>inp.addEventListener('input',()=>{if(inp.classList.contains('bad'))setErr(inp.name,'')}));
 fm.onsubmit=async ev=>{ev.preventDefault();const f=F[lang];
  if(fm.dataset.busy)return;
  const d=Object.fromEntries(new FormData(fm));if(d.company)return;
  const name=(d.name||'').trim(),wa=(d.wa||'').trim(),em=(d.email||'').trim(),promo=(d.promo||'').trim().slice(0,40),plan=(d.plan||'').trim().slice(0,12);
  ['name','wa','email','promo','agree'].forEach(n=>setErr(n,''));
  let ok=true;
  if(!fm.querySelector('[name=agree]').checked){setErr('agree',f.badagree);ok=false}
  if(name.length<2){setErr('name',f.badname);ok=false}
  const ph=parsePhone(wa,curCC());
  if(!ph){setErr('wa',f.badwa);ok=false}else if(ph.cc.i!==curCC().i)ccIso=ph.cc.i;
  if(em&&!/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(em)){setErr('email',f.bademail);ok=false}
  if(!ok){const first=fm.querySelector('[aria-invalid=true]');if(first)first.focus();return}
  const ep=window.STEPSY_ENDPOINT;if(!ep){msg.textContent=f.prev;msg.className='msg';return}
  fm.dataset.busy='1';btn.disabled=true;const old=btn.textContent;btn.textContent=f.sending;msg.textContent='';msg.className='msg';
  let country='',region='',city='';try{const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),2500);const r=await fetch('/api/country',{signal:ac.signal,cache:'no-store'});clearTimeout(tm);if(r.ok&&(r.headers.get('content-type')||'').includes('json')){const j=await r.json();country=String(j.country||'').slice(0,60);region=String(j.region||'').slice(0,60);city=String(j.city||'').slice(0,60)}}catch(e){}
  const res=await jsonp(ep,{name,plan,whatsapp:ph.full,wafull:ph.full,cc:'+'+ph.cc.d,ccn:ph.cc.en,email:em,promo,placement:placement?placement.text:'',lang,page:fm.dataset.f,country,region,city});
  if(res&&res.ok){
    saveSignupRequest({name:name,whatsapp:ph.full,email:em||null,test_level:(placement?(placement.cefr+' '+placement.num):null),country:country||null,city:city||null,note:'from site'});
    fm.reset();
    fm.innerHTML=`<div class="done" role="status"><div class="tick"><svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path fill="none" stroke="#0b3b1d" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7.5"/></svg></div><h3>${f.okh}</h3><p>${f.ok}</p>${res.promo?`<p class="okp">${f.congrats(esc(res.promo),+res.pct||15)}</p>`:''}<a class="btn wa" href="${WA}" target="_blank" rel="noopener">${f.okwa}</a></div>`;
    const sb=document.getElementById('signup-box');if(sb&&sb.contains(fm))sb.dataset.done='1';
  }else if(res&&res.error==='promo'){
    delete fm.dataset.busy;btn.disabled=false;btn.textContent=old;setErr('promo',f.badpromo);const pi=fm.querySelector('[name=promo]');if(pi)pi.focus();
  }else{
    delete fm.dataset.busy;btn.disabled=false;btn.textContent=old;
    msg.textContent=f.err;msg.className='msg bad';
  }
 }});
}

function renderSignup(){const b=document.getElementById('signup-box');if(b&&!b.dataset.done){b.innerHTML=formHTML('b');bindForm(b)}}
function result(){
  const r=level(),lv=L.find(x=>x.id===r.cefr),c=C[r.course],total=ans.filter((a,k)=>a===Q[k].a).length;
  const cName=c.title[lang].split('·').pop().trim();
  placement={cefr:lv.id,num:c.num,total,count:Q.length,text:'CEFR '+lv.id+' | '+t('level')+' '+c.num+' '+t('of9')+' | '+total+'/'+Q.length};
  quiz.innerHTML=`<div class="result"><div class="score-line"><span>${t('score')}</span><bdi dir="ltr">${total} / ${Q.length}</bdi></div>
  <h3>${t('your_level')}</h3><div class="big">${lv.id}</div><p><b>${lv.name[lang]}</b> · ${lv.desc[lang]}</p>
  <p>${t('your_course')}: <b>${t('level')} ${c.num} ${t('of9')} · ${cName}</b> (${P[c.plan].name[lang]})</p><p>${t('note')}</p>
  <div class="row"><button type="button" class="btn ghost" id="again">${t('again')}</button>
  <a class="btn" href="#courses" id="see">${t('see')}</a></div>${formHTML('r')}</div>`;
  bindForm(quiz);
  quiz.querySelector('#again').onclick=()=>{i=0;ans=Array(Q.length).fill(null);ord=Q.map(shuf);placement=null;stage='quiz';try{localStorage.removeItem(QK)}catch(e){}step()};
  quiz.querySelector('#see').onclick=()=>{cur=r.course;renderCourse()};
  try{localStorage.removeItem(QK)}catch(e){}
  const sb=document.getElementById('signup-box');if(sb&&!sb.dataset.done)renderSignup();
}
// glass tilt + glare
function tilt(){document.querySelectorAll('.glass').forEach(el=>{if(el.dataset.tilt)return;el.dataset.tilt=1;
  const g=document.createElement('div');g.className='glare';el.appendChild(g);
  el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    if(el.classList.contains('quizbox')||el.classList.contains('course'))return;
    el.style.transform=`perspective(900px) rotateX(${(.5-y)*6}deg) rotateY(${(x-.5)*8}deg)`;
    g.style.opacity=1;g.style.background=`radial-gradient(circle at ${x*100}% ${y*100}%,rgba(255,255,255,.16),transparent 55%)`});
  el.addEventListener('mouseleave',()=>{el.style.transform='';g.style.opacity=0})})}
document.getElementById('lang').onclick=()=>{lang=lang==='ar'?'en':'ar';try{localStorage.setItem('stepsy-lang',lang)}catch(e){};renderStatic(true)};
loadQuiz();renderStatic();
function countUp(el){const to=+el.dataset.to,t0=performance.now(),d=+(el.dataset.dur||1800);(function f(n){const p=Math.min(1,Math.max(0,(n-t0)/d)),e=1-Math.pow(1-p,4);el.textContent=Math.round(to*e).toLocaleString('en-US');if(p<1)requestAnimationFrame(f)})(t0)}
if(STATIC)document.querySelectorAll('.count').forEach(e=>e.textContent=(+e.dataset.to).toLocaleString('en-US'));
// preloader
const pre=document.getElementById('pre');
if(STATIC||document.documentElement.classList.contains('seen')){pre.classList.add('done');revealFeats()}else{
  try{localStorage.setItem('stepsy-seen','1')}catch(e){}
  const bar=document.getElementById('preBar'),num=document.getElementById('preNum');let n=0,fin=false;
  const finish=()=>{if(fin)return;fin=true;n=100;if(bar)bar.style.width='100%';if(num)num.textContent=100;setTimeout(()=>{pre.classList.add('done');revealFeats()},170)};
  const iv=setInterval(()=>{n=Math.min(92,n+Math.ceil(Math.random()*11));if(bar)bar.style.width=n+'%';if(num)num.textContent=n},70);
  const stop=()=>{clearInterval(iv);finish()};
  if(document.readyState==='complete')setTimeout(stop,450);else addEventListener('load',()=>setTimeout(stop,380));
  setTimeout(stop,2400);
}
setTimeout(revealFeats,3200);
setTimeout(revealFeats,4000);
// scroll effects
const hero=document.getElementById('hero'),heroLogo=document.getElementById('heroLogo'),bbs=[...document.querySelectorAll('.bb,.orb')];
let tick=false,lastP=-1,lastNav=-1,heroBottom=0,lastHeroOp=-1;
/* the hero used to drift down with scroll, which dragged its buttons over the next section; only the fade is left */
const finePtr=matchMedia('(hover:hover) and (pointer:fine)').matches;
/* circles: position, section edge and fade length are measured once, then everything per
   frame is arithmetic on cached numbers - no layout reads, no mask, one opacity + one
   transform write per circle that is actually near the viewport */
const BB_OP=0.55;
let bbGeo=null,geoY=0;
function measureBB(){
  const y=scrollY;geoY=y;
  const prev=bbs.map(b=>b.style.transform);
  bbs.forEach(b=>{b.style.transform='none'});
  bbGeo=bbs.map(b=>{
    const r=b.getBoundingClientRect(),sec=b.closest('section')||b.parentElement,sr=sec.getBoundingClientRect();
    return {b,top:r.top+y,h:r.height,secBottom:sr.bottom+y,secTop:sr.top+y,
      fade:Math.max(90,sr.height*0.18),s:+(b.dataset.s||0),lastOp:-1};
  });
  bbs.forEach((b,i)=>{b.style.transform=prev[i]});
  heroBottom=hero.getBoundingClientRect().bottom+y;
}
function paintBB(y){
  if(!bbGeo)return;
  const vh=innerHeight;
  for(let i=0;i<bbGeo.length;i++){
    const g=bbGeo[i];
    if(g.secBottom<y-300||g.secTop>y+vh+300)continue;
    const ty=y*g.s;
    g.b.style.transform=`translateY(${ty.toFixed(1)}px)`;
    const op=Math.max(0,Math.min(1,(g.secBottom-(g.top+g.h+ty))/g.fade))*BB_OP;
    if(Math.abs(op-g.lastOp)>0.004){g.lastOp=op;g.b.style.opacity=op.toFixed(3)}
  }
}
function onScroll(){const y=scrollY,p=Math.min(1,y/520);
  if(p!==lastP){lastP=p;
    heroLogo.style.setProperty('--p',p.toFixed(3));
    heroLogo.style.transform=`translateY(${-p*30}px) scale(${1-p*0.2})`}
  /* the hero stays at full strength while it is on screen and only fades as it leaves,
     so the white buttons never look washed out in the middle of the page */
  if(finePtr){
    const hb=heroBottom-y,vh=innerHeight,s=vh*0.25,e=vh*0.02;
    const q=Math.min(1,Math.max(0,(s-hb)/(s-e)));
    const op=(1-q).toFixed(3);
    if(op!==lastHeroOp){lastHeroOp=op;hero.style.opacity=op}
  }
  const nav=Math.min(1,Math.max(0,(y-200)/200));
  if(nav!==lastNav){lastNav=nav;document.documentElement.style.setProperty('--navlogo',nav.toFixed(2))}
  paintBB(y);
  tick=false}
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});
measureBB();onScroll();
addEventListener('resize',()=>{measureBB();onScroll()},{passive:true});
new MutationObserver(()=>{measureBB();onScroll()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang','dir']});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{measureBB();onScroll()});
// cursor
const dot=document.querySelector('.cur-dot'),ring=document.querySelector('.cur-ring');let mx=0,my=0,rx=0,ry=0;
addEventListener('mousemove',e=>{if(!document.documentElement.classList.contains('ptr'))document.documentElement.classList.add('ptr');mx=e.clientX;my=e.clientY;dot.style.transform=`translate(${mx}px,${my}px) translate(-50%,-50%)`});
if(matchMedia('(hover:hover) and (pointer:fine)').matches)(function loop(){
  const dx=mx-rx,dy=my-ry;
  if(Math.abs(dx)<.2&&Math.abs(dy)<.2){requestAnimationFrame(loop);return}
  rx+=dx*.16;ry+=dy*.16;
  ring.style.transform=`translate(${rx.toFixed(1)}px,${ry.toFixed(1)}px) translate(-50%,-50%)`;
  requestAnimationFrame(loop)})();
document.addEventListener('mouseover',e=>{ring.classList.toggle('act',!!e.target.closest('a,button,.glass'))});
document.documentElement.className+=' ready';
})();


document.querySelectorAll('.pr-tab').forEach(b=>b.onclick=()=>{document.querySelectorAll('.pr-tab').forEach(x=>x.setAttribute('aria-selected',x===b));['group','private'].forEach(k=>{const e=document.getElementById('pr-'+k);if(e)e.hidden=k!==b.dataset.p})});
document.querySelectorAll('.pr-card,.pr-tab').forEach(c=>{c.addEventListener('touchstart',()=>{document.querySelectorAll('.pr-card.touch,.pr-tab.touch').forEach(x=>x!==c&&x.classList.remove('touch'));c.classList.add('touch')},{passive:true})});
document.addEventListener('touchstart',e=>{if(!e.target.closest('.pr-card')&&!e.target.closest('.pr-tab'))document.querySelectorAll('.pr-card.touch,.pr-tab.touch').forEach(x=>x.classList.remove('touch'))},{passive:true});

/* social buttons: one list feeds the end-of-page row and the footer line.
   Fill a url to switch a network on; leave it empty and it stays plain text in the footer only. */
const SI=w=>`<svg class="si" viewBox="0 0 24 24" aria-hidden="true">${w}</svg>`;
const SOCIALS=[
  {name:'Instagram',url:'https://www.instagram.com/stepsyenglish',icon:SI('<rect x="3" y="3" width="18" height="18" rx="5.2" fill="none" stroke="#E1306C" stroke-width="2"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="#E1306C" stroke-width="2"/><circle cx="17.2" cy="6.9" r="1.35" fill="#E1306C"/>')},
  {name:'Facebook',url:'https://www.facebook.com/Stepsyenglish',icon:SI('<circle cx="12" cy="12" r="9.4" fill="#4C8DFF"/><path d="M14.9 21v-6.85h2.3l.35-2.7h-2.65V9.72c0-.78.22-1.32 1.35-1.32h1.42V5.98c-.25-.03-1.1-.1-2.08-.1-2.05 0-3.45 1.25-3.45 3.55v2.02H9.8v2.7h2.3V21z" fill="#0c1124"/>')},
  {name:'TikTok',url:'https://www.tiktok.com/@stepsyenglish',icon:SI('<path d="M16.6 3c.35 2 1.55 3.25 3.4 3.5v2.7c-1.25.08-2.35-.32-3.4-1.02v5.7c0 3.1-2.15 5.35-5.05 5.35-2.75 0-4.75-1.9-4.75-4.6 0-2.9 2.4-4.95 5.4-4.65v2.8c-.4-.12-.8-.18-1.2-.18-1.3 0-2.2.8-2.2 2.05 0 1.2.9 2 2.1 2 1.3 0 2.2-.9 2.2-2.45V3z" fill="#25F4EE"/>')},
  {name:'YouTube',url:'https://youtube.com/@stepsyenglish',icon:SI('<rect x="2.2" y="5.4" width="19.6" height="13.2" rx="4" fill="#FF4D4D"/><path d="M10.2 9.1l5.8 2.9-5.8 2.9z" fill="#0c1124"/>')}
];
(function(){
  const row=document.getElementById('soc-row'),foot=document.getElementById('foot-line');
  const on=SOCIALS.filter(s=>s.url);
  if(row)row.innerHTML=on.map(s=>`<a class="btn ghost soc" href="${s.url}" target="_blank" rel="noopener">${s.icon||''}<span>${s.name}</span></a>`).join('');
  const fsoc=document.getElementById('foot-soc');
  if(foot)foot.textContent='STEPSY | Take the next step';
  if(fsoc)fsoc.innerHTML=SOCIALS.length?SOCIALS.map(s=>s.url?`<a href="${s.url}" target="_blank" rel="noopener">${s.name}</a>`:`<span>${s.name}</span>`).join(' <span class="fsep">·</span> '):'';
  const cp=document.getElementById('foot-copy');if(cp)cp.textContent='\u00a9 '+new Date().getFullYear()+' STEPSY. All rights reserved.';
})();

(function(){const sec=document.getElementById('pricing');if(!sec)return;const bs=document.querySelectorAll('#pricing .geo-b');const set=g=>{sec.dataset.geo=g;bs.forEach(b=>b.setAttribute('aria-selected',b.dataset.g===g))};bs.forEach(b=>b.addEventListener('click',()=>set(b.dataset.g)));
fetch('/api/country',{cache:'no-store'}).then(r=>r.json()).then(j=>{const m=/\(([A-Z]{2})\)/.exec(j.country||'');if(m&&m[1]!=='EG'&&!sec.dataset.touched)set('us')}).catch(()=>{});bs.forEach(b=>b.addEventListener('click',()=>{sec.dataset.touched=1}))})();

/* v9: keep the signup draft and return the user to the form on back/reload */
(function(){
  var K='stepsy-signup-draft';
  function formEl(){ return document.querySelector('form.signup'); }
  function save(){
    var f=formEl(); if(!f) return;
    var d={};
    ['name','wa','email','promo'].forEach(function(n){ var i=f.querySelector('[name='+n+']'); if(i) d[n]=i.value; });
    try{ sessionStorage.setItem(K, JSON.stringify(d)); }catch(e){}
  }
  function restore(){
    var f=formEl(); if(!f) return false;
    var d={}; try{ d=JSON.parse(sessionStorage.getItem(K)||'{}'); }catch(e){}
    var any=false;
    Object.keys(d).forEach(function(n){ var i=f.querySelector('[name='+n+']'); if(i && d[n]){ i.value=d[n]; any=true; } });
    return any;
  }
  document.addEventListener('input', function(e){
    if(e.target && e.target.closest && e.target.closest('form.signup')) save();
  }, true);
  function onShow(){
    if(!restore()) return;
    if(!location.hash){
      try{ history.replaceState(null,'',location.pathname+location.search+'#test'); }catch(e){}
      var f=formEl(); if(f && f.scrollIntoView) f.scrollIntoView({block:'center'});
    }
  }
  window.addEventListener('pageshow', function(){ setTimeout(onShow, 60); });
  document.addEventListener('DOMContentLoaded', function(){ setTimeout(onShow, 120); });
})();

/* v10: back from #test is a same-document traversal - listen for popstate/hashchange too */
(function(){
  var K='stepsy-signup-draft';
  function go(){
    var f=document.querySelector('form.signup'); if(!f) return;
    var d={}; try{ d=JSON.parse(sessionStorage.getItem(K)||'{}'); }catch(e){}
    var any=false;
    Object.keys(d).forEach(function(n){ var i=f.querySelector('[name='+n+']'); if(i&&d[n]){ i.value=d[n]; any=true; } });
    if(!any) return;
    if(!location.hash){ try{ history.replaceState(null,'',location.pathname+location.search+'#test'); }catch(e){} }
    if(f.scrollIntoView) f.scrollIntoView({block:'center'});
  }
  window.addEventListener('popstate', function(){ setTimeout(go, 80); });
  window.addEventListener('hashchange', function(){ if(!location.hash) setTimeout(go, 80); });
})();
