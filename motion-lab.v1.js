/* motion-lab v1 — the site's motion layer, built after studying premotio.com.
   Four effects, all additive: nothing here changes a layout box, loads a library, or draws
   to a canvas. Each one is skipped when the visitor asks for reduced motion.

     1. ml-rail      a 3px scroll-progress rail on the page edge
     2. .ldr-card    the one level card nearest the middle of the screen gets a raised state
     3. [data-ml-words]  a heading whose words light up one by one as you scroll
     4. .ml-mag      buttons that lean toward the pointer on desktop

   Everything here is rebuilt from the live DOM on every paint, never remembered from a first
   pass. The site re-renders its copy and its cards when the language is switched (same heading
   element, new text; brand new card elements), so anything cached at boot - a split heading, a
   list of observed cards, a bound button - goes stale the moment someone taps EN. One paint
   function, run on scroll, resize and any DOM change, keeps all four effects working through
   any number of switches without a reload. */
(function () {
  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var raf = window.requestAnimationFrame || function (f) { return setTimeout(f, 16); };
  var finePointer = !!(window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches);

  /* ---------- 1. progress rail ---------- */
  function rail() {
    if (reduce) return;
    var el = document.createElement('div');
    el.className = 'ml-rail';
    el.setAttribute('aria-hidden', 'true');
    var bar = document.createElement('i');
    el.appendChild(bar);
    document.body.appendChild(el);
    var tick = false;
    function draw() {
      tick = false;
      var h = document.documentElement.scrollHeight - window.innerHeight;
      var p = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
      bar.style.height = (p * 100).toFixed(2) + '%';
    }
    window.addEventListener('scroll', function () { if (!tick) { tick = true; raf(draw); } }, { passive: true });
    window.addEventListener('resize', draw, { passive: true });
    draw();
  }

  /* ---------- 2. the one level card nearest the middle of the screen ----------
     Read from the DOM every paint: the ladder re-renders its cards on a language switch, so a
     list of elements captured at boot would keep watching nodes that are no longer on the page.

     Two rules keep the highlight steady, because the lift itself moves the card:
       - the geometry is taken with the lift removed, so a lifted card is never measured 3px
         closer to the middle than it really is;
       - the highlight only moves to another card when that card is clearly closer (HYST px),
         so a few pixels of scroll, or a tie, cannot make two cards take turns. */
  var activeKey = null;
  var HYST = 24;                    /* px a challenger must win by before the lift moves */

  /* the translateY the lift applies, read back so it can be taken out of the measurement */
  function liftOffset(el) {
    var t = '';
    try { t = getComputedStyle(el).transform; } catch (e) { return 0; }
    if (!t || t === 'none') return 0;
    var m = t.match(/matrix\(([^)]+)\)/);
    if (m) { var p = m[1].split(','); return parseFloat(p[5]) || 0; }
    m = t.match(/matrix3d\(([^)]+)\)/);
    if (m) { var q = m[1].split(','); return parseFloat(q[13]) || 0; }
    return 0;
  }

  function paintCards() {
    var cards = document.querySelectorAll('.ldr-card');
    if (!cards.length) { activeKey = null; return; }
    if (reduce) {
      for (var z = 0; z < cards.length; z++) {
        if (cards[z].classList.contains('is-now')) cards[z].classList.remove('is-now');
      }
      activeKey = null;
      return;
    }
    var vw = window.innerWidth, vh = window.innerHeight;
    var midX = vw / 2, midY = vh / 2;
    var best = null, bestD = Infinity, bestKey = null, cur = null, curD = Infinity;
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i], r = c.getBoundingClientRect();
      if (r.height <= 0) continue;
      var ty = c.classList.contains('is-now') ? liftOffset(c) : 0;
      var top = r.top - ty, bottom = r.bottom - ty;
      var shown = Math.min(bottom, vh) - Math.max(top, 0);
      if (shown < Math.min(r.height, vh) * 0.45) continue;   /* mostly off screen: not a candidate */
      var key = c.id || ('mlc' + i);
      /* distance to the middle of the screen on both axes: three cards side by side sit at the
         same height, so the one nearest the middle of the row is the one in the middle of the
         screen; stacked on a phone the vertical axis decides, as before */
      var dx = (r.left + r.width / 2) - midX;
      var dy = (top + bottom) / 2 - midY;
      var d = Math.sqrt(dx * dx + dy * dy);
      if (d < bestD) { bestD = d; best = c; bestKey = key; }
      if (key === activeKey) { cur = c; curD = d; }
    }
    var next = (cur && cur !== best && (bestD + HYST) > curD) ? cur : best;
    for (var j = 0; j < cards.length; j++) {
      if (cards[j] !== next && cards[j].classList.contains('is-now')) cards[j].classList.remove('is-now');
    }
    if (next && !next.classList.contains('is-now')) next.classList.add('is-now');
    activeKey = next ? (next.id || bestKey) : null;
  }

  /* ---------- 3. words that light up as the section crosses the screen ----------
     The heading is split into one span per word, and the split is checked against the text the
     element holds right now. A language switch swaps that text without touching the element, so
     the stored copy no longer matches, the heading is split again, and the reveal keeps working.
     Nothing is marked as "done": the only truth is the text on the page. */
  function splitWords(el) {
    var src = (el.textContent || '').replace(/\s+/g, ' ').trim();
    if (!src) return false;
    if (el.getAttribute('data-ml-src') === src && el.querySelector('.ml-w')) return true;
    var words = src.split(' ');
    el.textContent = '';
    for (var i = 0; i < words.length; i++) {
      var s = document.createElement('span');
      s.className = 'ml-w';
      s.textContent = words[i];
      el.appendChild(s);
      if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
    }
    el.setAttribute('data-ml-src', src);
    el.classList.add('ml-words');
    return true;
  }

  function paintWords() {
    var targets = document.querySelectorAll('[data-ml-words]');
    if (!targets.length) return;
    var vh = window.innerHeight;
    for (var t = 0; t < targets.length; t++) {
      var el = targets[t];
      if (!splitWords(el)) continue;
      var r = el.getBoundingClientRect();
      /* 0 when the block's top reaches the bottom of the viewport, 1 once its bottom passes 55% */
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
    }
  }

  /* ---------- 4. buttons that lean toward the pointer (desktop pointers only) ----------
     Buttons are re-rendered by the same language switch, so the class and the listener are
     re-attached to any button that does not have them yet. */
  var bound = typeof WeakSet === 'function' ? new WeakSet() : null;
  function paintMagnetic() {
    if (reduce || !finePointer) return;
    var els = document.querySelectorAll('.btn, .cta-wa');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (!el.classList.contains('ml-mag')) el.classList.add('ml-mag');
      if (bound && bound.has(el)) continue;
      if (bound) bound.add(el);
      el.addEventListener('pointermove', function (e) {
        var r = this.getBoundingClientRect();
        var dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
        var dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
        this.style.transform = 'translate(' + (dx * 5).toFixed(1) + 'px,' + (dy * 4 - 1).toFixed(1) + 'px)';
      });
      el.addEventListener('pointerleave', function () { this.style.transform = ''; });
    }
  }

  /* ---------- one paint, driven by the page itself ---------- */
  var queued = false;
  function paint() {
    queued = false;
    if (document.hidden) return;
    paintCards();
    paintWords();
    paintMagnetic();
  }
  function schedule() {
    if (queued) return;
    queued = true;
    raf(paint);
  }

  function boot() {
    rail();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    /* copy, cards and buttons all arrive and change after load, and again on every language
       switch: repaint whenever the document changes, not once at boot */
    if (window.MutationObserver) {
      new MutationObserver(function () { schedule(); })
        .observe(document.body, { childList: true, subtree: true, characterData: true });
    }
    paint();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
