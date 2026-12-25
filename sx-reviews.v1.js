/* STEPSY — student reviews filmstrip (final build).
   Builds the strip from window.REVIEWS: cards repeat three times so the loop has no seam,
   it drifts on its own, pauses on hover/touch, can be dragged, and has prev/next arrows
   (desktop: at the edges over the fades; mobile: in the row under the strip). */
(function () {
  var host = document.getElementById('sx-reviews');
  if (!host) return;
  var R = window.REVIEWS || [];
  if (!R.length) return;

  var isRTL = function () { return (document.documentElement.dir || 'rtl') === 'rtl'; };
  var lang = function () { return document.documentElement.lang === 'en' ? 'en' : 'ar'; };
  var who = function () { try { return ((window.T[lang()] || {}).who || '').split('\u00b7')[0].trim(); } catch (e) { return ''; } };
  var whoLabel = function (name) {
    if (!name) return who();
    return name + (lang() === 'en' ? ' - A STEPSY student' : ' - طالب في STEPSY');
  };
  var hintText = function () { return lang() === 'en' ? 'Drag to see more' : 'اسحب لعرض المزيد'; };
  var labels = function () {
    return lang() === 'en'
      ? { prev: 'Previous review', next: 'Next review' }
      : { prev: 'الرأي السابق', next: 'الرأي التالي' };
  };

  function card(r) {
    var dir = r.dir || 'rtl';
    var long = (r.text || '').length > 300 ? ' is-long' : '';
    return '<figure class="sx-card glass' + long + '">' +
      '<span class="sx-q" aria-hidden="true">&rdquo;</span>' +
      '<blockquote dir="' + dir + '">' + r.text + '</blockquote>' +
      '<figcaption class="sx-foot"><span class="sx-who"' + (r.name ? ' data-nm="' + String(r.name).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;') + '"' : '') + '>' + whoLabel(r.name) + '</span></figcaption></figure>';
  }

  var chevL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
  var chevR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
  var L = labels();

  var one = R.map(card).join('');
  host.innerHTML =
    '<div class="sx-strip"><div class="sx-strip-inner" id="sxStrip">' + one + one + one + '</div>' +
    '<span class="sx-fade l"></span><span class="sx-fade r"></span></div>' +
    '<div class="sx-hint">' +
    '<button class="sx-arrow sx-prev" type="button" aria-label="' + L.prev + '">' + chevL + '</button>' +
    '<svg class="sx-hint-i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M9 8l-4 4 4 4M15 8l4 4-4 4"/></svg>' +
    '<span class="sx-hint-t">' + hintText() + '</span>' +
    '<button class="sx-arrow sx-next" type="button" aria-label="' + L.next + '">' + chevR + '</button>' +
    '</div>';

  var inner = host.querySelector('#sxStrip');
  var stripEl = host.querySelector('.sx-strip');
  var prevBtn = host.querySelector('.sx-prev');
  var nextBtn = host.querySelector('.sx-next');
  var cards = [].slice.call(inner.children);

  // Each arrow moves the strip the way its chevron points, in both languages: the right arrow
  // slides the strip right, the left arrow slides it left. What changes in Arabic is the MEANING
  // of those two directions - the first card sits on the right, so sliding left is what brings
  // the next review in. The pair is swapped here and the labels follow the swap, so a button
  // never says "next" while showing the previous review.
  var swapSides = function () {
    var hintRow = host.querySelector('.sx-hint');
    hintRow.insertBefore(nextBtn, hintRow.firstChild);
    hintRow.appendChild(prevBtn);
  };
  function paintLabels() {
    var lb = labels();
    var rtl = isRTL();
    nextBtn.setAttribute('aria-label', rtl ? lb.prev : lb.next);
    prevBtn.setAttribute('aria-label', rtl ? lb.next : lb.prev);
  }
  if (isRTL()) swapSides();
  paintLabels();


  // equal card heights across the whole set
  var h = 0;
  cards.forEach(function (c) { c.style.minHeight = '0px'; h = Math.max(h, c.offsetHeight); });
  cards.forEach(function (c) { c.style.minHeight = h + 'px'; });

  var half = 0, x = 0, paused = false, drag = null, anim = null, pitch = 0;
  // Drift speed in px per second (time-based, so 60Hz and 120Hz screens move the same).
  // Was 0.32px per frame (~19px/s at 60Hz) - now ~2.4x faster but still a calm drift.
  var PPS = window.innerWidth <= 800 ? 50 : 46;
  var mv = 0;        // momentum after a flick, px per second
  var track = null;  // last pointer sample, for flick velocity
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function measure() {
    var cs = getComputedStyle(inner);
    var gap = parseFloat(cs.columnGap || cs.gap) || 20;
    pitch = cards[0].getBoundingClientRect().width + gap;
    // the strip holds three copies of the set, so shifting by exactly one copy is
    // invisible. scrollWidth/2 was half a gap short of that, which made the whole
    // strip jolt ~10px every time it wrapped (about once every 39s at drift speed).
    half = pitch * cards.length / 3;
    host.style.setProperty('--sx-nav-top', Math.max(6, Math.round((stripEl.offsetHeight - 44) / 2)) + 'px');
  }
  measure();
  addEventListener('resize', measure);

  function render() { inner.style.transform = 'translateX(' + x.toFixed(2) + 'px)'; }

  inner.addEventListener('pointerenter', function () { paused = true; });
  inner.addEventListener('pointerleave', function () { paused = false; });
  inner.addEventListener('pointerdown', function (e) {
    drag = { x: e.clientX, x0: x };
    mv = 0; track = null; anim = null;
    inner.classList.add('is-dragging');
    if (inner.setPointerCapture) inner.setPointerCapture(e.pointerId);
  });
  inner.addEventListener('pointermove', function (e) {
    if (!drag) return;
    x = drag.x0 + (e.clientX - drag.x);
    if (reduced) { wrap(); render(); }
    var now = performance.now();
    if (track) {
      var dt = now - track.t;
      if (dt > 0) mv = (e.clientX - track.x) / (dt / 1000);
    }
    track = { x: e.clientX, t: now };
  });
  function release(e) {
    if (!drag) return;
    var rested = track ? performance.now() - track.t : 999;
    drag = null; track = null;
    inner.classList.remove('is-dragging');
    if (e && e.pointerType !== 'mouse') paused = false;
    // a flick keeps gliding for a moment, then hands back to the drift
    if (rested > 110) mv = 0;
    if (mv > 1600) mv = 1600; else if (mv < -1600) mv = -1600;
    if (Math.abs(mv) < 140) mv = 0;
  }
  inner.addEventListener('pointerup', release);
  inner.addEventListener('pointercancel', release);

  function wrap() {
    if (!half) return;
    while (x >= half) x -= half;
    while (x <= -half) x += half;
  }

  // one card per press, eased in and out. No hold afterwards: the drift picks the
  // strip up the instant the slide lands, so a tap never freezes the filmstrip.
  // A second tap mid-slide retargets from the current position instead of restarting.
  function step(sign) {
    var d = sign;   // the strip slides the way the chevron points, in both languages
    var base = anim ? anim.to : x;   // a second tap stacks on the pending target
    var to = base + d * pitch;
    if (half) {                      // keep the slide short so the lerp never runs across a wrap
      while (to - x >= half) to -= half;
      while (x - to >= half) to += half;
    }
    mv = 0; track = null;
    if (reduced) { x = to; wrap(); render(); return; }
    anim = { from: x, to: to, t0: performance.now(), dur: 460 };
  }
  // Each button moves the strip the way its own chevron points: prev (‹) slides it left,
  // next (›) slides it right, in Arabic and English alike.
  prevBtn.addEventListener('click', function () { step(-1); });
  nextBtn.addEventListener('click', function () { step(1); });
  [prevBtn, nextBtn].forEach(function (b) {
    b.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { step(-1); e.preventDefault(); }
      else if (e.key === 'ArrowRight') { step(1); e.preventDefault(); }
    });
  });

  if (!reduced) {
    var last = 0;
    (function frame(t) {
      if (!t) t = performance.now();
      var dt = last ? Math.min(t - last, 64) / 1000 : 0;   // clamp after tab switches
      last = t;
      if (anim) {
        var p = Math.min(1, (t - anim.t0) / anim.dur);
        var e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;  // ease-in-out cubic
        x = anim.from + (anim.to - anim.from) * e;
        if (p >= 1) anim = null;
      } else if (!drag) {
        if (mv) {
          x += mv * dt;
          mv *= Math.exp(-dt / 0.32);          // glide settles in about a third of a second
          if (Math.abs(mv) < PPS * 1.6) mv = 0;
        } else if (!paused) {
          x += (isRTL() ? 1 : -1) * PPS * dt;
        }
      }
      wrap();
      render();
      requestAnimationFrame(frame);
    })();
  }

  // follow the site's language toggle without rebuilding the strip
  new MutationObserver(function () {
    host.querySelectorAll('.sx-who').forEach(function (s) { s.textContent = whoLabel(s.getAttribute('data-nm') || ''); });
    var t = host.querySelector('.sx-hint-t');
    if (t) t.textContent = hintText();
    paintLabels();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'dir'] });
})();
