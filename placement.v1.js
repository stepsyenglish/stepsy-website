/* STEPSY placement test v1 - no login, nothing saved to the database.
   Flow: intro -> 15 adaptive grammar/vocab -> 3 reading questions on one passage ->
   3 listening clips (2 q each) -> 1 writing task -> instant result -> sign-up gate.

   Difficulty follows the student: every part is chosen from the level the grammar/vocab
   part measured, and the writing prompt is the one written for that level.
   Nothing in the test is blocked on a word count: a student writes what they can and
   it is scored. */
(function () {
  var B = window.PBANK;
  var app = document.getElementById('app');

  /* Every screen replaces this one container, and the browser keeps the scroll offset it had, so a
     person who tapped the button halfway down the page used to land in the middle of the next
     screen. Each render scrolls back to the top. */
  function topOfTest() {
    try { window.scrollTo(0, 0); } catch (e) {}
    try { if (app && app.getBoundingClientRect().top < 0) app.scrollIntoView({ block: 'start' }); } catch (e) {}
    syncSeo();
  }
  /* The description block under the card belongs to the start screen only (Tofi, 29 Dec): as soon
     as the test is running - a question, the writing task, a result - it is out of the way, and it
     comes back when the start screen does. The start button is what tells the two apart, so no
     screen has to pass a flag. */
  function syncSeo() {
    var seo = document.querySelector('.pseo');
    if (!seo) return;
    seo.classList.toggle('hide', !document.getElementById('go'));
  }
  var SK = 'stepsy-placement-v1';
  var LK = 'test_level';
  var CEFR = { 1:'A1',2:'A1',3:'A2',4:'A2',5:'B1',6:'B1',7:'B2',8:'B2',9:'C1',10:'C1',11:'C2',12:'C2' };
  var ORD = ['','الأول','التاني','التالت','الرابع','الخامس','السادس','السابع','الثامن','التاسع','العاشر','الحادي عشر','الثاني عشر'];
  var RD_Q = 3;
  var LS_CLIPS = 3;
  var LS_Q = LS_CLIPS;       /* one question per clip */
  var ADV_FROM = 10;      /* 10-12 are the Advanced Conversation product */
  /* The number that is stored and sent to the database stays 1-12. What the student reads is
     the course and their position inside it: levels 1-9 are the Basic Course, 10-12 are
     Advanced Conversation, each renumbered from 1. */
  /* one course of twelve levels: 1-9 basic, 10-12 Advanced Conversation. A level is always said
     "X من ١٢", never out of nine, and it is named as well as numbered. */
  var LEVEL_AR = { 1:'التأسيس', 2:'التواصل اليومي', 3:'التعبير عن نفسك', 4:'الثقة', 5:'الطلاقة',
                   6:'الإقناع', 7:'الطلاقة المتقدمة', 8:'الاحتراف', 9:'الإتقان',
                   10:'محادثة متقدمة ١', 11:'محادثة متقدمة ٢', 12:'محادثة متقدمة ٣' };
  function levelName(level) { return LEVEL_AR[clamp(level)] || ''; }
  function courseOf(level) {
    if (level >= ADV_FROM) return { name:'Advanced Conversation', short:'Adv', pos:level, of:12 };
    return { name:'Basic Course', short:'Basic', pos:level, of:12 };
  }
  function levelLabel(level) {
    var c = courseOf(level);
    return c.name + ' · المستوى ' + ar(c.pos) + ' من ' + ar(c.of) + ' · ' + levelName(level);
  }

  /* one bold line, the only number on the result header: course name + level out of nine */
  function levelLine(level) {
    var c = courseOf(level);
    return 'ترشيحك لكورس STEPSY: ' + c.name + ' · المستوى <em>' + ar(c.pos) + '</em> من <em>' + ar(c.of) + '</em> · ' + levelName(level);
  }
  var SKILL_AR = { gv:'قواعد ومفردات', rd:'قراءة', ls:'استماع', wr:'كتابة' };
  function skillTag(level, base) {
    var c = courseOf(level), b = courseOf(base || level);
    var t = ar(c.pos);
    if (c.name !== b.name) t += ' من ' + ar(c.of) + ' (' + (c.name === 'Advanced Conversation' ? 'متقدم' : 'أساسي') + ')';
    return t;
  }
  var PLAYS = 2;          /* listens per clip */

  /* the result screen's WhatsApp button. The student's level travels in the prefilled message so
     nobody has to type it. WA_NUM is the STEPSY business number in international form, digits
     only, no plus; while it is empty the button falls back to the business short link the rest of
     the site uses, which cannot carry a prefilled message. */
  var WA_NUM = '201090654308';
  var WA_SHORT = 'https://wa.me/message/Z7FOYX2NVGAII1';
  function waHref(level) {
    if (!WA_NUM) return WA_SHORT;
    var msg = 'أهلاً STEPSY، عملت اختبار تحديد المستوى وطلع ترشيحي: ' + levelLabel(level) +
              '. عايز أعرف المواعيد والتفاصيل.';
    return 'https://wa.me/' + WA_NUM + '?text=' + encodeURIComponent(msg);
  }

  var S = null;

  function clamp(n){ return Math.max(1, Math.min(12, n)); }
  function ar(n){ return String(n); }  /* Latin digits, like the rest of the site (item 8) */
  function rnd(a){ return a[Math.floor(Math.random()*a.length)]; }
  function esc(v){ return String(v).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }

  function fresh() {
    return { stage:'intro', sess:uuid4(), gi:0, ladder:1, cur:null, lvl:2, consWrong:0, lastWrongLvl:0, aboveRun:0, seen:[], gvAns:[],
             qStart:0, ord:{}, usedRd:[], usedLs:[],
             rg:[], rq:0, rAns:[], ls:[], lq:0, lAns:[], wr:null, started:0 };
  }
  /* state lives in localStorage so a refresh, or closing the tab and coming back, resumes
     exactly where the student was - including the finished result and its level.
     Nothing personal is stored here: no name, no phone, no email. The essay text is dropped
     once the test is finished; only the writing scores stay. */
  function save(){
    try {
      var o = S;
      o.savedAt = Date.now();
      if (S && S.stage === 'result' && S.wr) { o = JSON.parse(JSON.stringify(S)); if (o.wr) delete o.wr.text; }
      localStorage.setItem(SK, JSON.stringify(o));
    } catch(e){}
  }
  function load(){
    try {
      var v = localStorage.getItem(SK);
      if (!v) return null;
      var o = JSON.parse(v);
      return (o && o.stage && o.stage !== 'intro') ? o : null;
    } catch(e){ return null; }
  }
  function clear(){
    try { localStorage.removeItem(SK); localStorage.removeItem(LK); } catch(e){}
  }
  function saveLevel(level, cefr){
    try { localStorage.setItem(LK, JSON.stringify({ level: level, cefr: cefr, ts: Date.now() })); } catch(e){}
  }
  /* a copy of the result that survives starting a new test, so the student can come back and
     look at it without giving us a name or a phone number */
  var RK = 'stepsy-placement-last';
  function saveLast(band, skills){
    try { localStorage.setItem(RK, JSON.stringify({ band:band, skills:skills, at: Date.now() })); } catch(e){}
  }
  function readLast(){
    try { var v = JSON.parse(localStorage.getItem(RK) || 'null'); return (v && v.band) ? v : null; } catch(e){ return null; }
  }

  /* ---------- adaptive grammar/vocab ----------
     A staircase: a correct answer moves the working level up one, a wrong answer moves it
     down one (two when the same level fails twice in a row). The student spends their
     questions around their own level, so the estimate never rests on one lucky answer.
     Q1 is always level 1 and Q2 level 2: everyone starts with two questions they can answer. */
  function pickItem(level) {
    var pool = [], i, d, j;
    for (i = 0; i < B.gv.length; i++) {
      if (S.seen.indexOf(i) >= 0) continue;
      if (B.gv[i].l === level) pool.push(i);
    }
    if (!pool.length) {
      for (d = 1; d <= 11 && !pool.length; d++) {
        for (j = 0; j < B.gv.length; j++) {
          if (S.seen.indexOf(j) >= 0) continue;
          if (Math.abs(B.gv[j].l - level) === d) pool.push(j);
        }
      }
    }
    if (!pool.length) return null;
    return rnd(pool);
  }

  function nextTarget() {
    if (S.gi === 0) return 1;
    if (S.gi === 1) return 2;
    return clamp(S.lvl);
  }

  function afterAnswer(itemLevel, ok) {
    if (ok) {
      S.consWrong = 0; S.lastWrongLvl = 0;
      S.lvl = clamp(itemLevel + 1);
    } else {
      S.consWrong++;
      var drop = (S.consWrong >= 2 && S.lastWrongLvl === itemLevel) ? 2 : 1;
      S.lvl = clamp(itemLevel - drop);
      S.lastWrongLvl = itemLevel;
    }
  }

  /* ---------- adaptive ability estimate ----------
     Rasch-style grid estimate over levels 1..12. Every answered item updates a likelihood,
     the estimate is the posterior mean and the confidence is 1/sqrt(information) - the same
     "standard error" idea used in real adaptive tests. The grammar section stops when that
     error is small enough (half a level), not when a fixed number of questions is reached,
     with a floor and a ceiling on the number of items. */
  var MIN_GV = 14, MAX_GV = 22, TARGET_SE = 0.6, AB_SLOPE = 1.4, AB_GUESS = 0.25;
  var AB_GRID = (function(){
    var g = [], x;
    for (x = 0.5; x <= 12.5001; x += 0.25) g.push(Math.round(x * 100) / 100);
    return g;
  })();

  function abilityEstimate(){
    var ans = (S.gvAns || []).filter(function(a){ return !a.unsure; });
    var post = [], i, k, best = -1e9, sum = 0, mean = 0, varsum = 0, info = 0;
    for (i = 0; i < AB_GRID.length; i++) {
      var th = AB_GRID[i];
      var ll = -0.5 * Math.pow((th - 2.0) / 3.5, 2); /* prior around the middle of the scale: keeps a
                                                short or noisy test from running to an extreme */
      for (k = 0; k < ans.length; k++) {
        /* 3PL: four options mean a quarter right by guessing, so a lucky answer says less
           than a 1PL model would assume */
        var p = AB_GUESS + (1 - AB_GUESS) / (1 + Math.exp(-AB_SLOPE * (th - ans[k].l)));
        if (p < 0.26) p = 0.26;
        if (p > 0.995) p = 0.995;
        ll += ans[k].ok ? Math.log(p) : Math.log(1 - p);
      }
      post.push(ll);
      if (ll > best) best = ll;
    }
    for (i = 0; i < post.length; i++) { post[i] = Math.exp(post[i] - best); sum += post[i]; }
    for (i = 0; i < post.length; i++) { post[i] = post[i] / sum; mean += AB_GRID[i] * post[i]; }
    for (i = 0; i < post.length; i++) varsum += post[i] * Math.pow(AB_GRID[i] - mean, 2);
    for (k = 0; k < ans.length; k++) {
      var pk = AB_GUESS + (1 - AB_GUESS) / (1 + Math.exp(-AB_SLOPE * (mean - ans[k].l)));
      if (pk < 0.26) pk = 0.26;
      if (pk > 0.995) pk = 0.995;
      info += AB_SLOPE * AB_SLOPE * Math.pow(pk - AB_GUESS, 2) * (1 - pk) / (pk * Math.pow(1 - AB_GUESS, 2));
    }
    var se = info > 0 ? 1 / Math.sqrt(info) : 4;
    return { mean: mean, se: se, n: ans.length, info: info };
  }

  /* The reported grammar level is earned, not inferred: every answer that is right adds the
     difficulty of the item it was right on, and a wrong answer or a «مش متأكد» adds nothing.
     Ten points of credit move the level one step.
     Why not the posterior mean: it let a run of wrong answers late in the test erase a block of
     right ones (8 right then 14 wrong came out level 1), and a student who skipped everything
     still inherited the prior (level 3). The score cannot do either — it only counts answers
     that were actually given and got right — and it is monotone: one more right answer can
     never lower the level, one more wrong answer can never raise it.
     The likelihood estimate above is still what picks the next question and decides when the
     grammar part has measured enough; it just no longer prints the level. */
  var GV_PER_LEVEL = 10;
  function gvCredit() {
    var s = 0, a = S.gvAns || [];
    for (var i = 0; i < a.length; i++) if (!a[i].unsure && a[i].ok) s += (a[i].l || 0);
    return s;
  }
  function gvLevelEstimate() {
    return clamp(1 + Math.floor(gvCredit() / GV_PER_LEVEL));
  }

  /* the next item is the unused one closest to the current estimate */
  /* Selection follows a staircase: Q1 is always level 1, a correct answer lifts the working
     level by one (two once the estimate is clearly above it), a wrong answer drops it by one.
     The working level only ever caps how fast the difficulty may rise, so the test always
     starts easy and climbs on evidence; the estimate still drives accuracy once the two meet. */
  function pickAdaptive(){
    var est = abilityEstimate(), used = S.seen || [], best = null, bestD = 99, i;
    var target = Math.min(est.mean, S.ladder || 1);
    if (target < 1) target = 1;
    for (i = 0; i < B.gv.length; i++) {
      if (used.indexOf(i) >= 0) continue;
      var d = Math.abs(B.gv[i].l - target);
      if (d < bestD) { bestD = d; best = i; }
    }
    if (best === null) return null;
    /* among items at the same distance, pick at random so two attempts are not identical */
    var pool = [];
    for (i = 0; i < B.gv.length; i++) {
      if (used.indexOf(i) >= 0) continue;
      if (Math.abs(Math.abs(B.gv[i].l - target) - bestD) < 0.001) pool.push(i);
    }
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function gvDone(){
    var est = abilityEstimate();
    if (S.gi >= MAX_GV) return true;
    if (S.gi < MIN_GV) return false;
    return est.se <= TARGET_SE;
  }

  /* how full the progress bar looks: driven by confidence, not by a fixed question count */
  function confProgress(est){
    var start = 4.0;                       /* roughly the error before any answer */
    var p = (start - est.se) / (start - TARGET_SE);
    return Math.max(0.06, Math.min(1, p));
  }

  function shuffleIdx(n){
    var a = [], i, j, t;
    for (i = 0; i < n; i++) a.push(i);
    for (i = n - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  /* display order per question, kept in the attempt state: the order stays put while the
     student is on the question (and after a refresh), and is reshuffled on a new attempt */
  function ordFor(key, n){
    var o = S.ord && S.ord[key];
    if (!o || o.length !== n) {
      o = shuffleIdx(n);
      S.ord = S.ord || {};
      S.ord[key] = o;
    }
    return o;
  }

  function unsureBtn() {
    return '<button class="unsure" id="unsure" type="button">مش متأكد · عدّي السؤال</button>';
  }

  function markUnreliable(ms) { return ms > 0 && ms < 3000; }

  function bar(n, total, label) {
    return '<div class="meta"><span>' + esc(label) + '</span><span dir="rtl">سؤال ' + ar(n) + ' من ' + ar(total) + '</span></div>' +
           '<div class="bar"><i style="width:' + Math.round((n - 1) / total * 100) + '%"></i></div>';
  }

  function gvScreen() {
    if (gvDone()) return startReading();
    /* the item on screen is remembered, so a refresh re-renders the same question instead of
       drawing a new one from the same band */
    var idx = (S.cur !== null && S.cur !== undefined && (S.seen || []).indexOf(S.cur) < 0) ? S.cur : pickAdaptive();
    if (idx === null) return startReading();
    S.cur = idx;
    var it = B.gv[idx];
    var est = abilityEstimate();
    var h = '<div class="meta"><span>الجزء الأول · جرامر ومفردات</span><span dir="rtl">سؤال ' + ar(S.gi + 1) + '</span></div>' +
            '<div class="bar"><i style="width:' + Math.round(confProgress(est) * 100) + '%"></i></div>';
    h += '<div class="q"><span class="en">' + esc(it.q) + '</span></div>';
    ordFor('gv' + idx, it.o.length).forEach(function(orig, k){
      h += '<button class="opt" data-k="' + orig + '"><span class="k">' + 'ABCD'[k] + '</span><span class="t">' + esc(it.o[orig]) + '</span></button>';
    });
    h += unsureBtn();
    app.innerHTML = h;
    topOfTest();
    S.qStart = Date.now(); save();
    function answer(k) {
      var ms = S.qStart ? Date.now() - S.qStart : 0;
      var unsure = k === null;
      var ok = !unsure && k === it.a;
      S.seen.push(idx);
      S.cur = null;
      S.gvAns.push({ i:idx, l:it.l, ok:ok, unsure:unsure, ms:ms, u: markUnreliable(ms) });
      var lad = S.ladder || 1, estAfter = abilityEstimate();
      S.ladder = ok ? Math.min(12, lad + ((S.gi >= 2 && estAfter.mean > lad + 1) ? 2 : 1)) : Math.max(1, lad - 1);
      S.gi++;
      if (!unsure) logItem('grammar', itemId('gv', it.q), it.l, est.mean, ok, ms);
      S.seTrace = (S.seTrace || []).concat([Math.round(abilityEstimate().se * 100) / 100]);
      save();
      if (gvDone()) startReading(); else gvScreen();
    }
    app.querySelectorAll('.opt').forEach(function(btn){
      btn.onclick = function(){ answer(+btn.dataset.k); };
    });
    document.getElementById('unsure').onclick = function(){ answer(null); };
  }

  /* ---------- reading ---------- */
  function nearest(list, level, used) {
    var d, i, pool;
    for (d = 0; d <= 11; d++) {
      pool = [];
      for (i = 0; i < list.length; i++) {
        if (Math.abs(list[i].l - level) !== d) continue;
        if (used && used.indexOf(list[i].t) >= 0) continue;
        pool.push(list[i]);
      }
      if (pool.length) return rnd(pool);
    }
    return list[0];
  }

  function startReading() {
    var band = clamp(gvLevelEstimate());
    var p = nearest(B.rd, band, S.usedRd);
    S.usedRd = (S.usedRd || []).concat([p.t]);
    var qs = p.q.slice().sort(function(){ return Math.random() - 0.5; }).slice(0, RD_Q);
    S.rg = [{ p:p, qs:qs }];
    S.rq = 0; S.rAns = [];
    S.stage = 'read'; save(); readScreen();
  }

  function readScreen() {
    if (S.rq >= RD_Q) return startListening();
    var g = S.rg[0], q = g.qs[S.rq];
    var h = '<div class="meta"><span>الجزء التاني · قراءة</span><span dir="rtl">سؤال ' + ar(S.rq + 1) + ' من ' + ar(RD_Q) + '</span></div>' +
            '<div class="bar"><i style="width:' + Math.round(S.rq / RD_Q * 100) + '%"></i></div>';
    h += '<div class="passage">' + esc(g.p.x) + '</div>';
    h += '<div class="q"><span class="en">' + esc(q.q) + '</span></div>';
    ordFor('rd' + g.p.l + '_' + S.rq, q.o.length).forEach(function(orig, k){
      h += '<button class="opt" data-k="' + orig + '"><span class="k">' + 'ABCD'[k] + '</span><span class="t">' + esc(q.o[orig]) + '</span></button>';
    });
    h += unsureBtn();
    app.innerHTML = h;
    topOfTest();
    S.qStart = Date.now(); save();
    function answer(k) {
      var ms = S.qStart ? Date.now() - S.qStart : 0;
      S.rAns.push({ ok: k !== null && k === q.a, unsure: k === null, ms: ms, u: markUnreliable(ms) });
      if (k !== null) logItem('reading', itemId('rd', g.p.x + '|' + q.q), g.p.l, gvLevelEstimate(), k === q.a, ms);
      S.rq++; save(); readScreen();
    }
    app.querySelectorAll('.opt').forEach(function(btn){
      btn.onclick = function(){ answer(+btn.dataset.k); };
    });
    document.getElementById('unsure').onclick = function(){ answer(null); };
  }

  /* ---------- listening ---------- */
  function audioOk(f) {
    var ready = B.audioReady;
    if (!ready || !ready.length) return true;
    return ready.indexOf(f) >= 0;
  }

  /* three different clips, closest to the student's level. If a level has no second clip
     available yet (audio not recorded), the nearest level with an unused clip is used, so
     the same recording is never played twice in one test. */
  /* length is the second difficulty signal: the target seconds for a level rises with it, and
     among the clips available for a band we take the one closest to that target. So the easier
     clip of the pair goes to the lower band and the longer one to the higher band. */
  var DUR = {
              'audio/l01.mp3':19.0, 'audio/l02.mp3':18.2, 'audio/l03.mp3':20.8, 'audio/l04.mp3':16.6,
              'audio/l05.mp3':16.1, 'audio/l06.mp3':15.3, 'audio/l07.mp3':22.8, 'audio/l08.mp3':21.2,
              'audio/l09.mp3':19.4, 'audio/l10.mp3':23.6, 'audio/l11.mp3':25.3, 'audio/l12.mp3':26.0,
              'audio/n01.mp3':12.6, 'audio/n02.mp3':14.8, 'audio/n03.mp3':16.4, 'audio/n04.mp3':18.0,
              'audio/n05.mp3':18.4, 'audio/n06.mp3':18.3, 'audio/n07.mp3':19.0, 'audio/n08.mp3':20.3,
              'audio/n09.mp3':19.2, 'audio/n10.mp3':19.9, 'audio/n11.mp3':18.6, 'audio/n12.mp3':19.4,
              'audio/n13.mp3':15.8, 'audio/n14.mp3':14.3, 'audio/n15.mp3':15.1, 'audio/n16.mp3':15.9,
              'audio/n17.mp3':16.7, 'audio/n18.mp3':16.2, 'audio/n19.mp3':17.9, 'audio/n20.mp3':17.8,
              'audio/n21.mp3':18.2, 'audio/n22.mp3':20.8, 'audio/n23.mp3':20.7, 'audio/n24.mp3':21.4 };
  function durOf(p){ return DUR[p.f] || (13.5 + p.l * 1.0); }
  function durTarget(level){ return 13.5 + level * 1.0; }
  function pickClip(band, used) {
    var d, pool, i, best = null, bd = 1e9, want = durTarget(band);
    pool = B.ls.filter(function(x){ return x.l === band && audioOk(x.f) && used.indexOf(x.t) < 0; });
    for (d = 1; d <= 11 && !pool.length; d++)
      pool = B.ls.filter(function(x){ return Math.abs(x.l - band) === d && audioOk(x.f) && used.indexOf(x.t) < 0; });
    if (!pool.length) pool = B.ls.filter(function(x){ return audioOk(x.f); });
    for (i = 0; i < pool.length; i++) {
      var diff = Math.abs(durOf(pool[i]) - want);
      if (diff < bd - 0.001) { bd = diff; best = pool[i]; }
    }
    return best || rnd(pool);
  }

  function startListening() {
    var b = gvLevelEstimate();
    var bands = [clamp(b - 1), clamp(b), clamp(b + 1)];
    var used = (S.usedLs || []).slice();
    var clips = [];
    bands.forEach(function(band){
      var p = pickClip(band, used);
      used.push(p.t);
      clips.push({ p:p, qs:[p.q[0]], plays:0 });
    });
    /* easy first, hardest last: the last clip is what the listening level is measured from */
    clips.sort(function(a, b){ return a.p.l - b.p.l; });
    S.ls = clips;
    S.usedLs = used;
    S.lq = 0; S.lAns = [];
    S.stage = 'listen'; save(); listenScreen();
  }

  function audioEl() {
    var a = document.getElementById('au');
    if (!a) {
      a = document.createElement('audio');
      a.id = 'au'; a.preload = 'auto';
      document.body.appendChild(a);
    }
    return a;
  }

  function listenScreen() {
    if (S.lq >= LS_Q) return writeScreen();
    var ci = Math.min(S.lq, LS_CLIPS - 1), qi = 0;
    var g = S.ls[ci], q = g.qs[qi];
    var left = PLAYS - (g.plays || 0);
    var h = '<div class="meta"><span>الجزء التالت · استماع</span><span dir="rtl">سؤال ' + ar(S.lq + 1) + ' من ' + ar(LS_Q) + '</span></div>' +
            '<div class="bar"><i style="width:' + Math.round(S.lq / LS_Q * 100) + '%"></i></div>';
    h += '<div class="audio"><button id="play" type="button"' + (left <= 0 ? ' disabled' : '') + '>' +
         (left <= 0 ? 'خلصت مرات السماع' : (left === PLAYS ? '▶ اسمع المقطع' : (left === 1 ? '▶ اسمع تاني · فضل لك محاولة واحدة' : '▶ اسمع تاني (' + ar(left) + ')'))) + '</button>' +
         '<small id="auinfo">مقطع ' + ar(ci + 1) + ' من ' + ar(LS_CLIPS) + (left <= 0 ? '' : ' · بيتسمع مرتين بس') + '</small>' +
         '<div class="note" id="audone" style="margin-top:6px">' + (left <= 0 ? 'خلصت محاولتي الاستماع — جاوب على السؤال.' : '') + '</div></div>';
    h += '<div class="q"><span class="en">' + esc(q.q) + '</span></div>';
    ordFor('ls' + g.p.l + '_' + ci + '_' + qi, q.o.length).forEach(function(orig, k){
      h += '<button class="opt" data-k="' + orig + '"><span class="k">' + 'ABCD'[k] + '</span><span class="t">' + esc(q.o[orig]) + '</span></button>';
    });
    h += unsureBtn();
    app.innerHTML = h;
    topOfTest();
    var a = audioEl();
    if (a.getAttribute('src') !== g.p.f) a.setAttribute('src', g.p.f);
    a.onerror = function(){ audioFail(); };
    S.qStart = Date.now(); save();
    var play = document.getElementById('play');
    play.onclick = function(){
      if (g.plays >= PLAYS) return;
      g.plays++;
      a.currentTime = 0;
      var pr = a.play();
      if (pr && pr.catch) pr.catch(function(){ audioFail(); });
      var lft = PLAYS - g.plays;
      play.textContent = lft > 0 ? (lft === 1 ? '▶ اسمع تاني · فضل لك محاولة واحدة' : '▶ اسمع تاني (' + ar(lft) + ')') : 'خلصت مرات السماع';
      if (lft <= 0) {
        play.disabled = true;
        var dn = document.getElementById('audone');
        if (dn) dn.textContent = 'خلصت محاولتي الاستماع — جاوب على السؤال.';
        var info = document.getElementById('auinfo');
        if (info) info.textContent = 'مقطع ' + ar(ci + 1) + ' من ' + ar(LS_CLIPS);
      }
      save();
    };
    function answer(k) {
      var ms = S.qStart ? Date.now() - S.qStart : 0;
      S.lAns.push({ ok: k !== null && k === q.a, unsure: k === null, ms: ms, u: markUnreliable(ms) });
      if (k !== null) logItem('listening', itemId('ls', g.p.x + '|' + q.q), g.p.l, gvLevelEstimate(), k === q.a, ms);
      S.lq++; save(); listenScreen();
    }
    app.querySelectorAll('.opt').forEach(function(btn){
      btn.onclick = function(){ answer(+btn.dataset.k); };
    });
    document.getElementById('unsure').onclick = function(){ answer(null); };
  }

  /* If the browser cannot play the clip, the listening section is dropped whole: no transcript
     (the script is the answer key), no penalty, and the level is computed from what was
     actually answered. A neutral message, then straight on to writing. */
  function audioFail() {
    if (S.audioFailed) return;
    S.audioFailed = true;
    S.lAns = []; S.lq = 0; S.ls = [];
    save();
    var h = '<div class="meta"><span>الجزء التالت · استماع</span></div>' +
            '<div class="q"><span>الصوت مش راضي يشتغل على الجهاز ده.</span></div>' +
            '<div class="note" style="text-align:start">مش مشكلة ومش هيتحسب عليك حاجة — هنكمّل الاختبار من غير جزء الاستماع، ومستواك هيتحدد من باقي الأجزاء. لو تحب تجرب تاني، اتأكد إن صوت المتصفح مش مكتوم.</div>' +
            '<button class="btn" id="skipls" type="button">كمّل</button>';
    app.innerHTML = h;
    topOfTest();
    document.getElementById('skipls').onclick = function(){ writeScreen(); };
  }

  /* ---------- writing ---------- */
  window.PSCORE = function(t, m, l){ return scoreWriting(t, m, l); };
  window.PEST = function(){ return abilityEstimate(); };

  var SUBORD = ['because','although','though','while','whereas','which','who','if','unless','since','after','before','when','so that','in order to','despite','even though','whose','as long as','that'];
  var CONN = ['however','therefore','moreover','furthermore','in addition','on the other hand','nevertheless','consequently','in contrast','first','second','finally','also','besides','as a result','for example','for instance','that said','thus','hence','but','and','so','then','because','when','while','after','before','if','or'];
  var ERRS = [
    /\b(he|she|it)\s+don't\b/i,
    /\b(they|we|you)\s+is\b/i,
    /\b(he|she|it)\s+are\b/i,
    /\bi\s+has\b/i,
    /\bpeoples\b/i,
    /\binformations\b/i,
    /\bmore\s+better\b/i,
    /\bmost\s+\w+est\b/i,
    /\b(am|is|are)\s+agree\b/i,
    /\b(have|has)\s+(went|saw|came|took|gave|wrote|spoke|broke|chose|drove|ate|ran|began|knew|grew)\b/i,
    /\b(didn't|did not)\s+([a-z]+ed|went|saw|came|took|gave|wrote|spoke|broke|chose)\b/i
  ];

  /* Basic errors that a text at any level should not contain: subject-verb agreement with a
     third-person singular subject, a/an with the wrong sound, "there is" + plural, a doubled
     word. Each occurrence counts, so a text full of them cannot come out clean. */
  var BASE_VERBS = ('work study live like want need make take give get go come see know think say tell find ' +
    'feel try use help show call keep hold bring happen write read speak play run move turn start begin seem ' +
    'look sound become leave put mean let set sit stand lose pay meet include continue learn change lead ' +
    'understand watch follow stop create cost arrive measure contain provide suggest allow add spend grow ' +
    'open walk win offer remember love hate prefer agree argue believe depend describe discuss explain ' +
    'improve increase reduce remain require respond return send serve support travel visit wait ask answer ' +
    'choose decide develop expect fail finish forget hope imagine judge manage matter mention notice occur ' +
    'prepare present produce protect realize receive recognize refer reflect refuse regard relate rely repeat ' +
    'represent respect reveal satisfy save share solve stay succeed suffer suppose survive tend test thank ' +
    'treat trust value vary wonder').split(' ');
  var SINGULAR_NOUNS = ('exam project presentation student teacher sister brother father mother phone company ' +
    'government city school film book plan idea team group family job boss friend doctor problem result ' +
    'answer question reason system machine policy law test essay report class lesson university price cost ' +
    'number effect change decision person man woman child country town house room car bus train shop market ' +
    'money work life world point part way case fact example').split(' ');

  function basicErrs(text){
    var hits = [];
    var low = ' ' + String(text || '').toLowerCase().replace(/[^a-z' ]+/g, ' ').replace(/\s+/g, ' ') + ' ';
    var base = '(?:' + BASE_VERBS.join('|') + ')';
    var nouns = '(?:' + SINGULAR_NOUNS.join('|') + ')';
    var m;

    var pron = /\b(he|she|it|everyone|everybody|someone|somebody|nobody|nothing|everything|something|anyone|anybody)\s+/g;
    while ((m = pron.exec(low))) {
      var rest = low.slice(pron.lastIndex);
      var w = (rest.match(/^([a-z']+)/) || [])[1] || '';
      if (BASE_VERBS.indexOf(w) >= 0) hits.push('sv-pronoun:' + m[1] + ' ' + w);
    }
    var det = new RegExp('\\b(?:a|an|the|my|your|his|her|our|their|each)\\s+' + nouns + '\\s+' + base + '\\b', 'g');
    while ((m = det.exec(low))) hits.push('sv-noun:' + m[0].trim());
    var rel = new RegExp('\\b' + nouns + '\\s+(?:that|who|which)\\s+' + base + '\\b', 'g');
    while ((m = rel.exec(low))) hits.push('sv-relative:' + m[0].trim());

    var A_OK = { university:1, universities:1, user:1, users:1, useful:1, unique:1, union:1, unit:1, european:1, one:1, once:1, usual:1, uniform:1, universal:1, united:1, us:1, uk:1, url:1 };
    var AN_OK = { hour:1, hours:1, honest:1, honour:1, honor:1, heir:1, mba:1, fbi:1, ngo:1, mri:1, ll:1 };
    var reA = /\ba\s+([a-z][a-z'-]*)/g;
    while ((m = reA.exec(low))) { var wa = m[1]; if (/^[aeiou]/.test(wa) && !A_OK[wa]) hits.push('article-a:' + wa); }
    var reAn = /\ban\s+([a-z][a-z'-]*)/g;
    while ((m = reAn.exec(low))) { var wn = m[1]; if (!/^[aeiou]/.test(wn) && !AN_OK[wn]) hits.push('article-an:' + wn); }

    var reThere = /\bthere\s+is\s+(two|three|four|five|six|seven|eight|nine|ten|many|several|few)\b/g;
    while ((m = reThere.exec(low))) hits.push('there-is-plural:' + m[0].trim());

    var reDup = /\b([a-z]{2,})\s+\1\b/g;
    while ((m = reDup.exec(low))) hits.push('double-word:' + m[0].trim());

    return { n: hits.length, hits: hits };
  }

  /* the prompt is shown as written; only a bare "write N lines" is normalised */
  function taskText(x){
    return String(x || '');
  }

  function capSum(sc, cap){
    var keys = ['tc','gr','vo','co'];
    var sum = sc.tc + sc.gr + sc.vo + sc.co;
    while (sum > cap) {
      var big = keys[0];
      keys.forEach(function(k){ if (sc[k] > sc[big]) big = k; });
      if (sc[big] === 0) break;
      sc[big]--; sum--;
    }
    return sc;
  }

  /* Four criteria, 3 marks each. `expected` is the length the prompt is written for at that
     level; it is a reference for how much of the task was covered, never a gate: a short
     answer is scored on what it does, not on what it is missing. */
  function scoreWriting(text, expected, level) {
    text = String(text || '');
    expected = expected || 30;
    var words = text.match(/[A-Za-z][A-Za-z'\u2019\-]*/g) || [];
    var n = words.length;
    var sentences = text.split(/[.!?]+/).map(function(x){ return x.trim(); }).filter(function(x){ return x.length > 1; });
    var arabic = /[\u0600-\u06FF]/.test(text);
    var low = ' ' + text.toLowerCase().replace(/\s+/g, ' ') + ' ';
    var uniq = {};
    words.forEach(function(w){ uniq[w.toLowerCase()] = 1; });
    var distinct = Object.keys(uniq).length;
    var longWords = words.filter(function(w){ return w.length >= 7; }).length;
    var rareWords = words.filter(function(w){ return w.length >= 9; }).length;
    var avgLen = sentences.length ? n / sentences.length : 0;
    var capOk = sentences.length ? sentences.filter(function(x){ return /^["'(\[]?[A-Z]/.test(x); }).length / sentences.length : 0;
    function count(list){ return list.filter(function(c){ return low.indexOf(' ' + c + ' ') >= 0 || low.indexOf(' ' + c + ',') >= 0; }).length; }
    var subCount = count(SUBORD);
    var connCount = count(CONN);
    var errs = 0, errList = [];
    ERRS.forEach(function(r){ if (r.test(text)) { errs++; errList.push(String(r).slice(0, 40)); } });
    var basic = basicErrs(text);
    errs += basic.n; errList = errList.concat(basic.hits);
    if (sentences.length && !/[.!?][")'\]]*\s*$/.test(text)) { errs++; errList.push('no-final-punctuation'); }
    if (errs > 12) errs = 12;
    var lens = sentences.map(function(x){ return x.split(/\s+/).length; });
    var avgS = lens.length ? lens.reduce(function(a,b){return a+b;},0) / lens.length : 0;
    var vary = lens.length > 1 ? lens.some(function(l){ return Math.abs(l - avgS) >= 3; }) : false;

    /* task: how much of the prompt was actually covered */
    var tc = 0;
    if (n >= 4) tc = 1;
    if (n >= Math.round(expected * 0.35) && sentences.length >= 2) tc = 2;
    if (n >= Math.round(expected * 0.7) && sentences.length >= 3) tc = 3;

    /* grammar: capital letters, sentence length, error patterns, some subordination */
    var gr = 0;
    if (n >= 6) gr++;
    if (capOk >= 0.9 && errs === 0) gr++;
    if (capOk >= 0.9 && errs === 0 && (subCount >= 2 || (subCount >= 1 && sentences.length >= 4))) gr++;
    if (errs >= 1) gr = Math.min(gr, 2);
    if (errs >= 2) gr = Math.min(gr, 1);
    if (errs >= 5) gr = 0;
    if (avgLen > 34) gr = Math.min(gr, 1);

    /* vocabulary: range, not length - short texts are judged on distinct words */
    var vo = 0;
    if (distinct >= 8) vo = 1;
    if (distinct >= 14 && longWords >= 3) vo = 2;
    if (distinct >= 22 && longWords >= 6 && rareWords >= 2) vo = 3;
    if (n >= 6 && distinct / n < 0.45) vo = Math.min(vo, 1);

    /* cohesion: punctuation, sentence variety and linking, not one fixed word list */
    var punct = (text.match(/[,;:]/g) || []).length;
    var co = 0;
    if (sentences.length >= 2) co = 1;
    if (sentences.length >= 3 && (punct >= 1 || connCount >= 1)) co = 2;
    if (sentences.length >= 3 && punct >= 1 && (connCount >= 2 || vary) && subCount >= 1) co = 3;

    var sc = { tc:tc, gr:gr, vo:vo, co:co };
    var total = tc + gr + vo + co;
    if (sentences.length < 2) total = Math.min(total, 3);
    if (arabic) total = Math.min(total, 2);
    capSum(sc, total);
    total = sc.tc + sc.gr + sc.vo + sc.co;

    /* writing level: the prompt's own level, moved by how well the text did. A short prompt
       cannot demonstrate advanced writing, and a strong text on a hard prompt must be able
       to show the top of the scale. */
    var delta = total <= 3 ? -2 : (total <= 6 ? -1 : (total <= 9 ? 0 : 1));
    var band = clamp((level || 1) + delta);
    /* basic errors pull the writing level down: two of them cancel the bonus above the
       prompt level, three put the text below it, six below that */
    if (errs >= 2) band = clamp(Math.min(band, (level || 1)));
    if (errs >= 3) band = clamp(Math.min(band, (level || 1) - 1));
    if (errs >= 6) band = clamp(Math.min(band, (level || 1) - 2));
    return { tc:sc.tc, gr:sc.gr, vo:sc.vo, co:sc.co, total:total, band:band, words:n,
             sentences:sentences.length, errs:errs, errList:errList, conns:connCount, sub:subCount,
             distinct:distinct };
  }

  function writeScreen() {
    var b = gvLevelEstimate();
    var pool = B.wr.filter(function(x){ return x.level === b; });
    if (!pool.length) {
      for (var d = 1; d <= 11 && !pool.length; d++) {
        pool = B.wr.filter(function(x){ return Math.abs(x.level - b) === d; });
      }
    }
    var w = pool[0] || B.wr[0];
    S.stage = 'write'; save();
    var h = '<div class="meta"><span>الجزء الرابع · كتابة</span><span dir="rtl">آخر خطوة</span></div>' +
            '<div class="bar"><i style="width:100%"></i></div>';
    h += '<h2>مهمة كتابة</h2>';
    h += '<p class="lead">' + esc(taskText(w.ar)) + '</p>';
    h += '<p class="lead" style="direction:ltr;text-align:left">' + esc(taskText(w.en)) + '</p>';
    h += '<p class="lead" style="font-size:13px">اكتب بالإنجليزي. اكتب اللي تقدر عليه — مفيش حد أدنى للسطور أو الكلمات، والأفضل ' + ar(4) + ' سطور. اللي هيكتبه بيتصحح ويتحسبله درجة.</p>';
    h += '<textarea id="ta" placeholder="Write here..." spellcheck="false">' + (S.wr && S.wr.text ? esc(S.wr.text) : '') + '</textarea>';
    h += '<div class="wc" id="wc">٠ كلمة</div>';
    h += '<button class="btn" id="sub">سلّم وشوف النتيجة</button>';
    app.innerHTML = h;
    topOfTest();
    var ta = document.getElementById('ta'), wc = document.getElementById('wc'), sub = document.getElementById('sub');
    function count(){ return (ta.value.match(/[A-Za-z][A-Za-z'\u2019\-]*/g) || []).length; }
    function paint(){
      var n = count();
      wc.textContent = ar(n) + ' كلمة' + (n ? '' : ' · كلمة واحدة تكفي عشان تبدأ');
      wc.className = 'wc' + (n ? ' good' : '');
    }
    ta.oninput = paint; paint();
    sub.onclick = function(){
      var n = count();
      if (n < 1) { wc.textContent = 'اكتب أي حاجة الأول — كلمة واحدة تكفي عشان تبدأ'; wc.className = 'wc low'; ta.focus(); return; }
      S.wr = { l:w.level, text:ta.value, words:n, min:w.min, sc:scoreWriting(ta.value, w.min, w.level) };
      logItem('writing', itemId('wr', w.ar || w.en || String(w.level)), w.level, gvLevelEstimate(), null,
              S.qStart ? Date.now() - S.qStart : 0);
      S.stage = 'result'; save(); resultScreen();
    };
  }

  /* ---------- signup gate ---------- */
  var CC = [['+20','مصر'],['+966','السعودية'],['+971','الإمارات'],['+965','الكويت'],['+974','قطر'],['+973','البحرين'],['+968','عمان'],['+962','الأردن'],['+961','لبنان'],['+964','العراق'],['+218','ليبيا'],['+216','تونس'],['+213','الجزائر'],['+212','المغرب'],['+249','السودان'],['+90','تركيا'],['+44','بريطانيا'],['+1','أمريكا وكندا'],['+49','ألمانيا'],['+33','فرنسا'],['+34','إسبانيا'],['+39','إيطاليا'],['+7','روسيا'],['+91','الهند'],['+92','باكستان'],['+880','بنغلاديش'],['+63','الفلبين'],['+60','ماليزيا'],['+62','إندونيسيا'],['+234','نيجيريا'],['+254','كينيا'],['+27','جنوب أفريقيا']];

  function contactFormHtml(idp){
    var h = '<div class="cf">';
    h += '<input id="' + idp + 'n" placeholder="الاسم" autocomplete="name" style="width:100%;margin-bottom:10px;padding:13px;border-radius:12px;border:1px solid var(--line);background:rgba(255,255,255,.05);color:var(--ink);font-family:inherit">';
    h += '<div style="display:flex;gap:8px">';
    h += '<select id="' + idp + 'c" dir="ltr" style="width:140px;padding:13px;border-radius:12px;border:1px solid var(--line);background:#151a26;color:var(--ink);font-family:inherit">';
    CC.forEach(function(x){ h += '<option value="' + x[0] + '"' + (x[0] === '+20' ? ' selected' : '') + '>' + x[0] + ' ' + x[1] + '</option>'; });
    h += '</select>';
    h += '<input id="' + idp + 'w" inputmode="tel" dir="ltr" placeholder="رقم الواتساب" autocomplete="tel" style="flex:1;padding:13px;border-radius:12px;border:1px solid var(--line);background:rgba(255,255,255,.05);color:var(--ink);font-family:inherit">';
    h += '</div></div>';
    return h;
  }

  function readContact(idp){
    var n = (document.getElementById(idp + 'n').value || '').trim();
    var cc = document.getElementById(idp + 'c').value;
    var raw = (document.getElementById(idp + 'w').value || '').replace(/[^0-9]/g, '');
    if (raw.charAt(0) === '0') raw = raw.slice(1);
    return { name:n, cc:cc, local:raw, phone: cc + raw };
  }

  function contactError(c){
    if (c.name.length < 2 || !/[A-Za-z\u0600-\u06FF]/.test(c.name)) return 'اكتب الاسم.';
    if (c.local.length < 6) return 'رقم الواتساب ناقص. اكتب الرقم بعد كود الدولة من غير الصفر.';
    if (c.local.length > 12) return 'رقم الواتساب طويل زيادة. راجع الرقم.';
    return '';
  }

  var SB_URL = 'https://gragwxrldlovyncaawye.supabase.co';
  var SB_KEY = 'sb_publishable_njtVIEZBpeBDLADRBaLkBw_HeWSrTst';

  /* ---------- anonymous item log ----------
     One row per answered question, insert-only through a Supabase function: no name, no phone,
     no IP, and the session id is random per attempt. Skipped questions ("مش متأكد") are not
     logged - they were never scored. A failed write is swallowed: logging must never stand
     between a student and their result. */
  var LOG_ON = true;
  function uuid4(){
    try { if (window.crypto && crypto.randomUUID) return crypto.randomUUID(); } catch(e){}
    var b = [], i, hx;
    for (i = 0; i < 16; i++) b.push(Math.floor(Math.random() * 256));
    b[6] = (b[6] & 15) | 64; b[8] = (b[8] & 63) | 128;
    hx = b.map(function(x){ return ('0' + x.toString(16)).slice(-2); });
    return hx.slice(0,4).join('') + '-' + hx.slice(4,6).join('') + '-' + hx.slice(6,8).join('') + '-' +
           hx.slice(8,10).join('') + '-' + hx.slice(10).join('');
  }
  /* ids are derived from the question text, not from its position, so a reshuffle of the bank
     never silently renames an item that is already in the log */
  function itemId(prefix, text){
    var h = 5381, i;
    for (i = 0; i < text.length; i++) h = ((h * 33) ^ text.charCodeAt(i)) >>> 0;
    return (prefix + '-' + h.toString(36)).slice(0, 64);
  }
  function logItem(kind, id, level, est, correct, ms){
    if (!LOG_ON || !S || !S.sess) return;
    var body = {
      p_session_id: S.sess,
      p_item_id: String(id).slice(0, 64),
      p_kind: kind,
      p_item_level: clamp(Math.round(level || 1)),
      p_est_level: Math.max(0, Math.min(12, Math.round((est || 0) * 100) / 100)),
      p_ms: Math.max(0, Math.min(600000, Math.round(ms || 0)))
    };
    if (correct !== null && correct !== undefined) body.p_correct = !!correct;
    try {
      fetch(SB_URL + '/rest/v1/rpc/log_placement_item', {
        method:'POST', keepalive:true,
        headers:{ 'apikey':SB_KEY, 'Authorization':'Bearer ' + SB_KEY, 'Content-Type':'application/json' },
        body: JSON.stringify(body)
      }).catch(function(){});
    } catch(e){}
  }

  /* the result is held server-side the moment the test ends, so a visitor who leaves the form can
     come back and still have it. Nothing about the level is put on screen until they register. */
  /* a retake replaces the held result instead of adding a second one for the same visitor */
  function dropHeld(){
    var t = '';
    try { t = localStorage.getItem('stepsy-held-result') || ''; localStorage.removeItem('stepsy-held-result'); } catch(e) {}
    if (!t) return;
    try {
      fetch(SB_URL + '/rest/v1/rpc/placement_drop_result', {
        method:'POST', keepalive:true,
        headers:{ 'apikey':SB_KEY, 'Authorization':'Bearer ' + SB_KEY, 'Content-Type':'application/json' },
        body: JSON.stringify({ p_token: t })
      }).catch(function(){});
    } catch(e) {}
  }

  function heldToken(){
    try { return localStorage.getItem('stepsy-held-result') || ''; } catch(e) { return ''; }
  }

  function holdResult(level, cefr, cnt){
    try {
      fetch(SB_URL + '/rest/v1/rpc/save_placement_result', {
        method:'POST', keepalive:true,
        headers:{ 'apikey':SB_KEY, 'Authorization':'Bearer ' + SB_KEY, 'Content-Type':'application/json' },
        body: JSON.stringify({ p_level: level, p_cefr: cefr || null, p_total: null, p_count: cnt || null })
      }).then(function(r){ return r.ok ? r.json() : null; }).then(function(t){
        if (typeof t === 'string' && t) { try { localStorage.setItem('stepsy-held-result', t); } catch(e){} }
      }).catch(function(){});
    } catch(e) {}
  }

  function submitAttempt(rec, cb){
    var body = { p_name: rec.name, p_whatsapp: rec.phone, p_level: rec.level,
                 p_cefr: rec.cefr || null, p_score: rec.score || {}, p_writing: rec.writing || {},
                 p_source: 'level-test' };
    var done = false;
    var finish = function(ok, txt){ if (done) return; done = true; cb(ok, txt); };
    try {
      fetch(SB_URL + '/rest/v1/rpc/submit_placement_attempt', {
        method: 'POST',
        headers: { 'apikey': SB_KEY, 'Authorization': 'Bearer ' + SB_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      }).then(function(r){
        return r.text().then(function(txt){ finish(r.ok, txt); });
      }).catch(function(){ finish(false, ''); });
    } catch (e) { finish(false, ''); }
    setTimeout(function(){ finish(false, ''); }, 9000);
  }

  function saveLead(rec){
    var all = [];
    try { all = JSON.parse(localStorage.getItem('stepsy_leads') || '[]'); } catch(e) { all = []; }
    all = all.filter(function(x){ return x.phone !== rec.phone; });
    all.push(rec);
    try { localStorage.setItem('stepsy_leads', JSON.stringify(all)); } catch(e) {}
  }

  function linkedHtml(rec, ok){
    var rid = '';
    try { rid = String(JSON.parse(rec.rid || '""')).replace(/[^a-zA-Z0-9-]/g, ''); } catch(e) { rid = ''; }
    var ref = rid ? 'STP-' + rid.slice(0, 8) : 'STP-' + rec.phone.slice(-4) + '-L' + rec.level;
    var h = '<h2>تم، نتيجتك جاهزة</h2>';
    h += '<div class="grid">' +
         '<div class="row"><span>الاسم</span><b>' + esc(rec.name) + '</b></div>' +
         '<div class="row"><span>الواتساب</span><b dir="ltr">' + esc(rec.phone) + '</b></div>' +
         '<div class="row"><span>التصنيف</span><b>' + esc(levelLabel(rec.level)) + '</b></div>' +
         '<div class="row"><span>رقم الطلب</span><b dir="ltr">' + ref + '</b></div>' +
         '</div>';
    /* one neutral line: it says where the result is and nothing about saving, mailing or an
       account, so it stays true whatever the server does with the submission */
    h += '<div class="note">النتيجة والتصنيف تحت.</div>';
    return h;
  }

  /* ---------- result ---------- */
  function count(arr){ return (arr || []).length; }
  function okCount(arr){ return (arr || []).filter(function(a){ return a && a.ok; }).length; }
  function askedCount(arr){ return (arr || []).filter(function(a){ return a && !a.unsure; }).length; }

  function resultScreen() {
    S.stage = 'result'; save();
    var gvLevel = clamp(gvLevelEstimate());
    var gvOk = okCount(S.gvAns), gvAsked = askedCount(S.gvAns);
    var gvPct = gvAsked ? gvOk / gvAsked : 0;
    var hasRead = count(S.rAns) > 0, hasListen = count(S.lAns) > 0;
    var hasWrite = !!(S.wr && S.wr.sc);
    var sc = hasWrite ? S.wr.sc : { tc:0, gr:0, vo:0, co:0, total:0, band:0, words:0 };

    var rOk = okCount(S.rAns), rN = Math.max(1, count(S.rAns));
    var rP = (S.rg && S.rg[0] && S.rg[0].p) ? S.rg[0].p.l : gvLevel;
    var readLevel = hasRead ? clamp(rOk === rN ? rP + 1 : (rOk >= Math.ceil(rN * 0.66) ? rP : (rOk >= 1 ? rP - 1 : rP - 2))) : null;

    var lOk = okCount(S.lAns), lN = Math.max(1, count(S.lAns));
    var lPctL = lOk / lN;
    /* three clips at base-1, base, base+1 with one question each: the count answered correctly
       maps straight onto the level. */
    var lBase = (S.ls && S.ls[1] && S.ls[1].p) ? S.ls[1].p.l : gvLevel;
    var listenLevel = hasListen ? clamp(lBase + [-2, -1, 0, 1][Math.min(3, lOk)]) : null;

    var writeLevel = hasWrite ? clamp(sc.band) : null;

    /* The level comes from grammar, reading and listening, as a weighted mean. Writing is
       reported on its own: it is the slowest and least reliable part to grade, and letting it
       into the level was moving results by a whole band. The old "weakest skill + 3" ceiling
       is gone too - one weak skill should pull the mean, not cap the result. */
    var parts = [{ l:gvLevel, w:0.55 }];
    if (readLevel !== null) parts.push({ l:readLevel, w:0.20 });
    if (listenLevel !== null) parts.push({ l:listenLevel, w:0.25 });
    var wsum = parts.reduce(function(s, x){ return s + x.w; }, 0);
    var raw = parts.reduce(function(s, x){ return s + x.l * x.w; }, 0) / wsum;
    var lowest = Math.min.apply(null, parts.map(function(x){ return x.l; }));
    var finalBand = clamp(Math.round(raw));
    /* floor for real evidence: eight right answers anywhere in the test means the floor is not
       the answer, whatever order they came in (14 wrong then 8 right used to land on 1). It is
       a max, so it can only lift a result, never lower one. */
    var rightTotal = okCount(S.gvAns) + okCount(S.rAns) + okCount(S.lAns);
    if (rightTotal >= 8) finalBand = clamp(Math.max(finalBand, 2));
    var unsureN = (S.gvAns || []).filter(function(a){ return a.unsure; }).length
                + (S.rAns || []).filter(function(a){ return a.unsure; }).length
                + (S.lAns || []).filter(function(a){ return a.unsure; }).length;
    var unrelN = (S.gvAns || []).filter(function(a){ return a.u; }).length
               + (S.rAns || []).filter(function(a){ return a.u; }).length
               + (S.lAns || []).filter(function(a){ return a.u; }).length;
    S.skillLevels = { gv:gvLevel, rd:readLevel, ls:listenLevel, wr:writeLevel, raw:Math.round(raw * 100) / 100,
                      lowest:lowest, unsure:unsureN, unreliable:unrelN };
    saveLevel(finalBand, CEFR[finalBand]);
    saveLast(finalBand, { gv:gvLevel, rd:readLevel, ls:listenLevel, wr:writeLevel });
    var isAdv = finalBand >= ADV_FROM;

    /* the denominator is every question the student was shown, including the ones they
       skipped with "مش متأكد", so the numbers match the progress counter */
    function rowText(ok, all, skip){
      var t = ar(ok) + ' صح من ' + ar(all);
      if (skip > 0) t += ' · عدّيت ' + ar(skip);
      return t;
    }
    var gvAll = count(S.gvAns);
    var rows = [{ n:'جرامر ومفردات', v:gvAll ? gvOk / gvAll : 0, c:rowText(gvOk, gvAll, gvAll - gvAsked) }];
    if (hasRead) { var rAll = count(S.rAns); rows.push({ n:'قراءة', v:rAll ? rOk / rAll : 0, c:rowText(rOk, rAll, rAll - askedCount(S.rAns)) }); }
    if (hasListen) { var lAll = count(S.lAns); rows.push({ n:'استماع', v:lAll ? lOk / lAll : 0, c:rowText(lOk, lAll, lAll - askedCount(S.lAns)) }); }
    var cmp = rows.slice();
    var sorted = cmp.slice().sort(function(a,b){ return b.v - a.v; });
    var strongest = sorted[0], weakestRow = sorted[sorted.length - 1];

    var crs = courseOf(finalBand);
    /* CEFR first, then the placement that actually matters: the student's level inside our own
       course, said in plain words so it cannot be read as a certificate */
    var h = '<div style="margin-bottom:10px"><span class="badge">CEFR تقريبي: ' + CEFR[finalBand] + '</span> ';
    if (S.skillLevels.raw - finalBand > 0.65) h += '<span class="badge">قريب من حدود مستوى · يحتاج تأكيد</span>';
    h += '</div>';
    h += '<div class="lvl"><span>' + levelLine(finalBand) + '</span></div>';
    h += '<p class="lead" style="font-size:13px">ده ترشيح لمستواك في كورس STEPSY المناسب ليك، مش شهادة مستوى.</p>';
    h += '<p class="lead">دي نتيجتك. المستوى محسوب من الجرامر والقراءة والاستماع مع بعض. الكتابة درجة منفصلة ومش داخلة في حساب المستوى.</p>';
    if (isAdv) {
      h += '<p class="lead">تصنيفك في <b>Advanced Conversation</b>. ده منتج منفصل، والخطوة الجاية جلسة تحديد مستوى قصيرة مع خبير من STEPSY عشان نثبت المستوى.</p>';
    }
    h += '<div class="grid">';
    rows.forEach(function(r){
      var cls = r.v >= 0.7 ? 'good' : (r.v >= 0.4 ? 'mid' : 'low');
      h += '<div class="row"><span>' + r.n + '</span><b class="' + cls + '" dir="rtl">' + r.c + ' · ' + ar(Math.round(r.v * 100)) + '٪</b></div>';
    });
    if (hasWrite) h += '<div class="row"><span>كتابة (تقييم منفصل)</span><b dir="ltr" class="' + (sc.total >= 7 ? 'good' : (sc.total >= 4 ? 'mid' : 'low')) + '">' + ar(sc.total) + ' من ' + ar(12) + '</b></div>';
    h += '</div>';
    if (hasWrite) {
      h += '<div class="grid">';
      h += '<div class="row"><span>تنفيذ المهمة</span><b dir="ltr">' + ar(sc.tc) + ' من ' + ar(3) + '</b></div>';
      h += '<div class="row"><span>جرامر الكتابة</span><b dir="ltr">' + ar(sc.gr) + ' من ' + ar(3) + '</b></div>';
      h += '<div class="row"><span>مفردات الكتابة</span><b dir="ltr">' + ar(sc.vo) + ' من ' + ar(3) + '</b></div>';
      h += '<div class="row"><span>ترابط الكتابة</span><b dir="ltr">' + ar(sc.co) + ' من ' + ar(3) + '</b></div>';
      h += '</div>';
    }
    h += '<div class="grid">';
    function capS(n){ return Math.min(n, finalBand); }
    var skl = SKILL_AR.gv + ' ' + skillTag(capS(gvLevel), finalBand);
    if (readLevel !== null) skl += ' · ' + SKILL_AR.rd + ' ' + skillTag(capS(readLevel), finalBand);
    if (listenLevel !== null) skl += ' · ' + SKILL_AR.ls + ' ' + skillTag(capS(listenLevel), finalBand);
    h += '<div class="row"><span>مستوى كل مهارة</span><b dir="rtl">' + skl + '</b></div>';
    if (unsureN) {
      h += '<div class="row"><span>أسئلة عدّيتها (مش متأكد)</span><b dir="ltr">' + ar(unsureN) + '</b></div>';
      h += '<div class="note">الأسئلة اللي عدّيتها بتتحسب مش صح، والمقام فوق شاملها عشان يطابق عدد الأسئلة اللي شفتها.</div>';
    }
    h += '</div>';
    h += '<div class="grid">';
    h += '<div class="row"><span>أقوى نقطة</span><b class="good">' + strongest.n + '</b></div>';
    if (cmp.length > 1 && strongest.v - weakestRow.v >= 0.10) {
      h += '<div class="row"><span>المهارة اللي محتاجة شغل</span><b class="low">' + weakestRow.n + '</b></div>';
    }
    h += '</div>';
    /* the owner reads this line in the signups sheet: it carries the CEFR band the student was
       shown, not just the course level, so the sheet never needs the test re-run to know it */
    var plcText = 'ترشيحك لكورس STEPSY: ' + levelLabel(finalBand) + ' · CEFR ' + (CEFR[finalBand] || '');
    /* Hold the result: no level, no CEFR band and no course recommendation on screen until the
       signup form is submitted. The full result markup is already built in h and is only put on
       the page from the form's own success event, so nothing is recomputed and the test is never
       retaken. The result is also saved server-side against a token the moment the test ends. */
    /* One held result per finished test: this screen also renders when a finished test is
       reloaded, and saving again there wrote a second anonymous row for the same visitor (a
       refresh looked like a new test in the table). A retake drops the held result first, so the
       next finish still saves its own. */
    if (!heldToken()) holdResult(finalBand, CEFR[finalBand], gvAsked + askedCount(S.rAns) + askedCount(S.lAns));
    /* The form is on the screen as soon as the test ends, so registering is the obvious next
       step and there is no button to find first. Nothing about the level can be read off this
       screen: the result markup only reaches the page from the form's own success event. A
       retake drops the held result first, so one visitor never holds two results. */
    /* the end screen says what happened, not what the build does with it: no claim that the result
       was saved, mailed or tied to an account */
    var gateHtml = '<div class="gate"><h2>تم الاختبار</h2>' +
         '<p class="lead">سجّل بياناتك عشان تشوف نتيجتك وتصنيفك، أو ابدأ الاختبار من جديد.</p>' +
         '<div id="formWrap" style="margin-top:14px">' +
         '<div class="sx-signup" id="sxform"></div>' +
         '<a class="btn wa" id="waBtn" href="' + waHref(finalBand) + '" target="_blank" rel="noopener">' +
         '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">' +
         '<path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.6-6.1c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.3-.7.8-.8 1-.1.2-.3.2-.6.1-.3-.1-1.1-.4-2-1.2-.7-.6-1.2-1.4-1.3-1.6-.1-.3 0-.4.1-.5l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.1-.6-1.4-.8-1.9-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 2.6 1.1 2.9.9 3.4.9.5 0 1.6-.7 1.8-1.3.2-.6.2-1.2.2-1.3-.1-.1-.3-.2-.6-.3z"/></svg>' +
         'كلّمنا على واتساب</a>' +
         '</div>' +
         '<button class="btn ghost" id="again" type="button" style="margin-top:10px;display:flex;align-items:center;justify-content:center;gap:8px;background:transparent!important;border:1px solid var(--line,rgba(17,24,39,.16))!important;color:inherit!important;box-shadow:none!important;font-weight:600">' +
         '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
         '<path d="M3 12a9 9 0 0 1 15.3-6.4L21 8"/><path d="M21 3v5h-5"/>' +
         '<path d="M21 12a9 9 0 0 1-15.3 6.4L3 16"/><path d="M3 21v-5h5"/></svg>' +
         'أعد الاختبار</button>' +
         '<div class="note" id="gnote"></div></div>';
    app.innerHTML = gateHtml;
    topOfTest();
    /* the form is on the screen the moment the test ends: no extra tap between finishing and
       registering (Tofi, 29 Dec: a student finished and could not find how to sign up) */
    if (window.SXSignup) {
      SXSignup.mount(document.getElementById('sxform'), 'placement', {
        cefr: CEFR[finalBand], num: String(finalBand),
        lvl: 'المستوى', of: 'من ١٢',
        text: plcText, line: false
      }, 'ar');
      /* the form's own heading and line speak to a visitor arriving on the site; here the test is
         already done, so this page says what is actually left to do (Tofi, 29 Dec). The shared
         form keeps its own words on /join. */
      var shd = document.querySelector('#sxform h3');
      if (shd) shd.textContent = 'فاضل خطوة واحدة';
      var ssub = document.querySelector('#sxform p.sub');
      if (ssub) ssub.textContent = 'سجّل بياناتك وهنكلمك على واتساب نحدد معاك ميعاد البداية.';
      /* «سجّلني» alone did not say that this is the step that shows the result (copy for Tofi) */
      var sbtn = document.querySelector('#sxform button[type=submit]');
      if (sbtn) sbtn.textContent = 'سجّل بياناتك وشوف نتيجتك';
    }
    /* signup-google.v1.js looks for a signup form for twenty seconds after the page loads, and
       gives up. This form only appears when the test ends, minutes later, so the Google block it
       adds would never show up here. Ask it again now that the form is on the page, so the
       placement form carries the same «التسجيل بجوجل» block as the homepage form. */
    if (window.SXGoogle && window.SXGoogle.refresh) { try { SXGoogle.refresh(); } catch (e) {} }
    function revealResult(){
      app.innerHTML = h + '<div class="gate done"><div class="note">النتيجة دي ظهرت بعد ما سجلت بياناتك.</div>' +
        '<button class="btn ghost" id="again" type="button" style="margin-top:10px">أعد الاختبار</button></div>';
      topOfTest();
      var a2 = document.getElementById('again');
      if (a2) a2.onclick = function(){ startOver(); };
    }
    var gateEl = document.querySelector('.gate');
    if (gateEl) gateEl.addEventListener('sx-signup-done', revealResult);
    document.getElementById('again').onclick = function(){ dropHeld(); startOver(); };
    save();
  }

  /* ---------- saved result ---------- */
  function lastResultScreen(rec, shared){
    var c = courseOf(rec.band);
    var h = '<div style="margin-bottom:10px"><span class="badge">CEFR تقريبي: ' + CEFR[rec.band] + '</span></div>';
    h += '<div class="lvl"><span>' + levelLine(rec.band) + '</span></div>';
    h += '<p class="lead">' + (shared ? 'دي نتيجة اختبار تحديد المستوى اللي اتبعتلك في اللينك. من غير أي بيانات شخصية.'
                                        : 'دي نتيجتك المحفوظة على الجهاز ده. مش مربوطة باسم ولا رقم.') + '</p>';
    h += '<div class="grid">';
    var names = { gv:'قواعد ومفردات', rd:'قراءة', ls:'استماع', wr:'كتابة' };
    ['gv','rd','ls','wr'].forEach(function(k){
      var lv = rec.skills ? rec.skills[k] : null;
      if (lv === null || lv === undefined) return;
      var c2 = courseOf(clamp(lv));
      var txt = ar(c2.pos);
      if (c2.name !== c.name) txt += ' من ' + ar(c2.of) + ' (' + (c2.name === 'Advanced Conversation' ? 'متقدم' : 'أساسي') + ')';
      h += '<div class="row"><span>' + names[k] + '</span><b>' + txt + '</b></div>';
    });
    h += '</div>';
    if (rec.at) {
      var d = new Date(rec.at);
      h += '<div class="note">تاريخ النتيجة: ' + d.getDate() + '/' + (d.getMonth() + 1) + '/' + d.getFullYear() + '</div>';
    }
    h += '<button class="btn" id="again2" type="button">ابدأ اختبار جديد</button>';
    h += '<button class="btn" id="copyres" type="button" style="margin-top:10px;background:transparent;border:1px solid var(--line)">انسخ لينك نتيجتك</button>';
    h += '<div class="note" id="copynote"></div>';
    app.innerHTML = h;
    topOfTest();
    document.getElementById('again2').onclick = function(){ startOver(); };
    document.getElementById('copyres').onclick = function(){
      var parts = [rec.band, (rec.skills||{}).gv, (rec.skills||{}).rd, (rec.skills||{}).ls, (rec.skills||{}).wr]
        .map(function(x){ return (x === null || x === undefined) ? 'x' : x; });
      var url = location.origin + location.pathname + '#r=' + parts.join('-');
      var note = document.getElementById('copynote');
      var done = function(){ note.textContent = 'اللينك اتنسخ. اللي يفتحه يشوف المستوى، ومن غير أي بيانات شخصية.'; };
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, function(){ note.textContent = url; });
        else note.textContent = url;
      } catch(e) { note.textContent = url; }
    };
  }

  /* ---------- intro ---------- */
  function intro() {
    S = fresh(); clear();
    var h = '<h1>اختبار تحديد المستوى</h1>' +
      '<p class="lead">أول اختبار تحديد مستوى تكيفي في مصر والوطن العربي. بيفهم مستواك سؤال بسؤال، وكل سؤال بيتظبط على إجابتك، وبيوصلك لأدق نتيجة في أقل من 10 دقايق.</p>' +
      '<p class="lead">4 مهارات، من غير تسجيل، والنتيجة بتظهر بعد ما تسجّل بياناتك.</p>' +
      '<ul class="pts">' +
      '<li><b>الأسئلة بتتظبط على مستواك</b> — كل سؤال بيتختار على إجابة اللي قبله، والاختبار بيقف لما يبقى عنده صورة واضحة عن مستواك</li>' +
      '<li><b>من ' + ar(MIN_GV) + ' إلى ' + ar(MAX_GV) + ' سؤال جرامر ومفردات</b></li>' +
      '<li><b>' + ar(RD_Q) + ' أسئلة قراءة</b> على قطعة واحدة، و<b>' + ar(LS_Q) + ' أسئلة استماع</b> على ' + ar(LS_CLIPS) + ' مقاطع — وكل مقطع بيتسمع <b>مرتين بس</b></li>' +
      '<li><b>مهمة كتابة واحدة</b> — اكتب اللي تقدر عليه، مفيش حد أدنى للكلمات، ودرجتها تقييم منفصل مش بتحدد المستوى</li>' +
      '<li>مفيش مؤقت بيقطع عليك، والوقت المتوقع أقل من 10 دقايق. لو مش متأكد من إجابة اضغط «مش متأكد» وعدّي السؤال</li>' +
      '<li>النتيجة: تصنيفك في الكورس (Basic Course أو Advanced Conversation) + تقرير قصير بالقوة والضعف</li>' +
      '</ul>' +
      '<button class="btn" id="go" type="button">ابدأ الاختبار</button>' +
      '<button class="btn" id="sndchk" type="button" style="margin-top:8px;background:transparent;border:1px solid var(--line)">🔊 اتأكد إن الصوت شغال</button>' +
      '<div class="note" id="sndnote"></div>' +
      '<div class="note">لو قفلت الصفحة ورجعت، الاختبار بيكمّل من نفس السؤال.</div>';
    var last = readLast();
    if (last) {
      h += '<div class="note" style="margin-top:16px">آخر نتيجة محفوظة على الجهاز ده: ' + esc(levelLabel(last.band)) + ' · CEFR ' + CEFR[last.band] + '</div>' +
           '<button class="btn" id="lastres" type="button" style="margin-top:8px;background:transparent;border:1px solid var(--line)">شوف نتيجتك الأخيرة</button>';
    }
    app.innerHTML = h;
    topOfTest();
    document.getElementById('go').onclick = function(){
      S.started = Date.now(); S.stage = 'gv'; save(); gvScreen();
    };
    var scBtn = document.getElementById('sndchk'), scNote = document.getElementById('sndnote');
    if (scBtn) scBtn.onclick = function(){
      var t = new Audio();
      t.preload = 'auto';
      t.src = 'audio/check-en.mp3';
      var done = false;
      function finish(msg, label){ done = true; scBtn.disabled = false; scBtn.textContent = label; scNote.textContent = msg; }
      t.onended = function(){ if (!done) finish('تمام، الصوت شغال — تقدر تبدأ الاختبار.', '🔊 اسمع الفحص تاني'); };
      t.onerror = function(){ if (!done) finish('الصوت مش راضي يشتغل على الجهاز ده. تقدر تكمّل عادي — ولو حصلت مشكلة في جزء الاستماع بنعديه من غير خصم.', '🔊 جرّب الفحص تاني'); };
      scBtn.disabled = true; scBtn.textContent = '🔊 بيتشغّل…';
      scNote.textContent = 'بتسمع؟ لو مفيش صوت، ارفع صوت المتصفح أو شيل الـmute وجرب تاني.';
      var pr = t.play();
      if (pr && pr.catch) pr.catch(function(){ if (!done) finish('الصوت مش راضي يشتغل على الجهاز ده. تقدر تكمّل عادي — ولو حصلت مشكلة في جزء الاستماع بنعديه من غير خصم.', '🔊 جرّب الفحص تاني'); });
      setTimeout(function(){ if (!done) { scBtn.disabled = false; scBtn.textContent = '🔊 اسمع الفحص تاني'; } }, 12000);
    };
    var lr = document.getElementById('lastres');
    if (lr) lr.onclick = function(){ lastResultScreen(readLast()); };
  }

  function resumeScreen(){
    var where = { gv:'الجرامر', read:'القراءة', listen:'الاستماع', write:'الكتابة' }[S.stage] || 'الاختبار';
    var at = (S.gi || 0) + 1;
    var h = '<h1>فيه اختبار مش مكتمل</h1>' +
      '<p class="lead">وقفت في جزء ' + where + ' — سؤال ' + ar(at) + '. تحب تكمّل من هناك ولا تبدأ من الأول؟</p>' +
      '<button class="btn" id="cont" type="button">كمّل من حيث وقفت</button>' +
      '<button class="btn" id="again" type="button" style="margin-top:8px;background:transparent;border:1px solid var(--line)">ابدأ من الأول</button>' +
      '<div class="note">البداية من الأول بتمسح الإجابات اللي فاتت.</div>';
    app.innerHTML = h;
    topOfTest();
    document.getElementById('cont').onclick = function(){
      if (S.stage === 'gv') gvScreen();
      else if (S.stage === 'read') readScreen();
      else if (S.stage === 'listen') listenScreen();
      else if (S.stage === 'write') writeScreen();
      else intro();
    };
    document.getElementById('again').onclick = function(){ startOver(); };
  }

  function startOver() {
    try { localStorage.removeItem(SK); } catch(e){}
    S = fresh();
    S.stage = 'gv'; S.started = Date.now(); save(); gvScreen();
  }

  /* ---------- boot ---------- */
  var shared = (location.hash || '').match(/^#r=(\d+|x)-(\d+|x)-(\d+|x)-(\d+|x)-(\d+|x)$/);
  if (shared) {
    var num = function(i){ return shared[i] === 'x' ? null : +shared[i]; };
    lastResultScreen({ band:+shared[1], skills:{ gv:num(2), rd:num(3), ls:num(4), wr:num(5) } }, true);
    return;
  }
  var resumed = load();
  if (S && !S.sess) { S.sess = uuid4(); save(); }
  if (resumed) {
    S = resumed;
    S.ord = S.ord || {};
    if (S.ladder === undefined) S.ladder = Math.max(1, Math.min(12, S.lvl || 1));
    /* a saved mid-test run is offered, never resumed silently: landing on question 12 of a
       hard bank looks exactly like a test that starts hard */
    if (S.stage === 'result') resultScreen();
    else if (Date.now() - (S.savedAt || 0) < 60 * 60 * 1000) {
      if (S.stage === 'gv') gvScreen();
      else if (S.stage === 'read') readScreen();
      else if (S.stage === 'listen') listenScreen();
      else if (S.stage === 'write') writeScreen();
      else intro();
    } else resumeScreen();
  } else {
    intro();
  }
})();

/* placement gate: stacked primary/secondary buttons (cache-bust 2) */
