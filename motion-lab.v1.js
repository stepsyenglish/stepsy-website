/* motion-lab v1 — the preview motion layer, built after studying premotio.com.
   Four effects, all additive: nothing here changes a layout box, loads a library, or draws
   to a canvas. Each one is skipped when the visitor asks for reduced motion.

     1. ml-band      a marquee strip of the level names between the stats and the courses
     2. ml-rail      a 3px scroll-progress rail on the page edge
     3. .ldr-card    the level card nearest the middle of the screen gets a raised state
     4. [data-ml-words]  a heading or paragraph whose words light up one by one as you scroll

   The word splitter waits for the page's own text to land (the bundles fill the copy from
   the language table after load), so it never splits an empty heading. */
(function () {
  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var raf = window.requestAnimationFrame || function (f) { return setTimeout(f, 16); };

  /* ---------- 1. marquee: the markup ships in the page; nothing to script ---------- */

  /* ---------- 2. progress rail ---------- */
  function rail() {
    if (reduce) return;
    var el = document.createElement('div');
    el.className = 'ml-rail';
    el.setAttribute('aria-hidden', 'true');
    var bar = document.createElement('i');
    el.appendChild(bar);
    document.body.appendChild(el);
    var tick = false;
    function paint() {
      tick = false;
      var h = document.documentElement.scrollHeight - window.innerHeight;
      var p = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
      bar.style.height = (p * 100).toFixed(2) + '%';
    }
    function onScroll() { if (!tick) { tick = true; raf(paint); } }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    paint();
  }

  /* ---------- 3. the level card in the middle of the screen ---------- */
  function activeCard() {
    if (reduce || !window.IntersectionObserver) return;
    var cards = document.querySelectorAll('.ldr-card');
    if (!cards.length) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        en.target.classList.toggle('is-now', en.isIntersecting);
      });
    }, { rootMargin: '-42% 0px -42% 0px', threshold: 0 });
    Array.prototype.forEach.call(cards, function (c) { io.observe(c); });
  }

  /* ---------- 4. words that light up as the section crosses the screen ---------- */
  var wordEls = [];

  function splitWords(el) {
    if (!el || el.getAttribute('data-ml-done')) return;
    var text = (el.textContent || '').trim();
    if (!text) return;
    var words = text.split(/\s+/);
    el.textContent = '';
    words.forEach(function (w, i) {
      var s = document.createElement('span');
      s.className = 'ml-w';
      s.textContent = w;
      el.appendChild(s);
      if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
    });
    el.setAttribute('data-ml-done', '1');
    el.classList.add('ml-words');
    wordEls.push(el);
  }

  function paintWords() {
    var vh = window.innerHeight;
    wordEls.forEach(function (el) {
      var r = el.getBoundingClientRect();
      /* 0 when the block's top reaches 85% of the viewport, 1 once its bottom passes 45% */
      var start = vh * 1.0, end = vh * 0.55;
      var span = Math.max(1, (r.height + (start - end)));
      var p = (start - r.top) / span;
      p = Math.min(1, Math.max(0, p));
      var ws = el.querySelectorAll('.ml-w');
      var n = ws.length;
      for (var i = 0; i < n; i++) {
        var lo = i / n, hi = (i + 1) / n;
        var q = (p - lo) / (hi - lo);
        q = Math.min(1, Math.max(0, q));
        ws[i].style.opacity = (0.40 + 0.60 * q).toFixed(3);
      }
    });
  }

  function words() {
    var targets = document.querySelectorAll('[data-ml-words]');
    if (!targets.length) return;
    if (reduce) return;              /* plain text stays as it is */
    var tries = 0;
    (function wait() {
      var filled = 0;
      Array.prototype.forEach.call(targets, function (el) {
        if (el.textContent && el.textContent.trim().length > 1) { splitWords(el); filled++; }
      });
      if (filled < targets.length && tries++ < 40) { setTimeout(wait, 150); return; }
      if (!wordEls.length) return;
      var tick = false;
      function onScroll() { if (!tick) { tick = true; raf(function () { tick = false; paintWords(); }); } }
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
      paintWords();
    })();
  }

  /* ---------- 5. the band's track moves as you scroll ----------
     Tried first as a pinned strip (180vh of sticky). Rejected: for a 59px band it just adds a
     long empty scroll on a phone. Driving the track from the scroll keeps the same "the content
     moves with you" feel and adds no page height at all. */
  function bandDrift() {
    if (reduce) return;
    var band = document.querySelector('.ml-band');
    var track = band && band.querySelector('.ml-track');
    if (!track) return;
    band.classList.add('ml-band-live');
    var tick = false;
    function paint() {
      tick = false;
      var r = band.getBoundingClientRect();
      var vh = window.innerHeight;
      if (r.bottom < -200 || r.top > vh + 200) return;
      var half = track.scrollWidth / 2;
      if (!half) return;
      /* -0.45 of the distance the band has travelled, wrapped inside one copy of the set */
      var tx = -(r.top * 0.45) % half;
      track.style.transform = 'translate3d(' + tx.toFixed(1) + 'px,0,0)';
    }
    function onScroll() { if (!tick) { tick = true; raf(paint); } }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    paint();
  }

  /* ---------- 6. buttons that lean toward the pointer (desktop pointers only) ---------- */
  function magnetic() {
    if (reduce || !window.matchMedia || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    var els = document.querySelectorAll('.btn, .cta-wa');
    Array.prototype.forEach.call(els, function (el) {
      el.classList.add('ml-mag');
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
        var dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
        el.style.transform = 'translate(' + (dx * 5).toFixed(1) + 'px,' + (dy * 4 - 1).toFixed(1) + 'px)';
      });
      el.addEventListener('pointerleave', function () { el.style.transform = ''; });
    });
  }

  /* ---------- 7. cards uncovered from the top edge as they arrive ---------- */
  function clipCards() {
    if (reduce || !window.IntersectionObserver) return;
    var els = document.querySelectorAll('.ldr-card, .acc, .glass.course');
    if (!els.length) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('ml-clip-in');
        io.unobserve(en.target);
      });
    }, { threshold: 0.15 });
    Array.prototype.forEach.call(els, function (el) {
      el.classList.add('ml-clip');
      io.observe(el);
    });
  }

  function boot() { rail(); activeCard(); words(); bandDrift(); magnetic(); clipCards(); }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  /* the level cards are rendered by courses-ladder.v1.js after load, so watch for them once */
  if (window.MutationObserver) {
    var seen = false;
    var mo = new MutationObserver(function () {
      if (seen || !document.querySelector('.ldr-card')) return;
      seen = true;
      activeCard(); clipCards();
      mo.disconnect();
    });
    mo.observe(document.body, { childList: true, subtree: true });
  }
})();
