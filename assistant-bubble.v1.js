/* STEPSY - the assistant bubble leaves the screen while the page is moving, and never sits on a
   line of text while the page is still.
   1. During scroll the bubble is fully transparent, so it covers nothing at any scroll position.
   2. When the page stops, the bubble checks the words under its own circle. If a word is there,
      it stays tucked away and a 14px tab shows in the page's side margin (which holds no text);
      tapping the tab brings the bubble back. If the circle is over empty space, the bubble shows.
   3. Any scroll restores the normal behaviour, so the tab is never the only way in.
   The host page owns this because the widget itself is served from the stepsy-agent-v2 worker.
   Desktop is untouched: everything here runs under 720px. */
(function () {
  var d = document.documentElement;
  var wrap = null, btn = null, tab = null;
  var idleTimer = 0, settleTimer = 0, pinned = false, hidden = false;

  /* The widget paints the moment its own script runs, but the resting state is only decided on the
     first settle() - so for a few frames the bubble sits on a line of text and then jumps away.
     Hold it hidden until that first decision, then release it in whatever state was chosen. The
     tuck logic itself is untouched: this only stops the bubble being painted before it has one. */
  d.classList.add('bubble-pending');
  var pendingStyle = document.createElement('style');
  pendingStyle.textContent = 'html.bubble-pending .st-wrap{visibility:hidden !important;opacity:0 !important}';
  (document.head || d).appendChild(pendingStyle);
  /* A settle that runs before the page has finished loading, or in the first frames after it, is
     deciding on half a layout: the text is not laid out yet, so it reads as empty space, the bubble
     is shown, and the real decision arrives half a second later and tucks it - that is the flash
     Ziad measured. So the widget stays hidden until the decision is trustworthy:
       - a tucked decision can be released at once: the bubble is hidden by it anyway and the tab
         lives outside the wrapper, so nothing paints over the page;
       - a shown decision waits for the last of the post-load re-checks (700ms), because that is the
         first moment the words under the bubble have stopped moving.
     If no decision ever runs, the 4s net below still releases it. */
  var loadedAt = document.readyState === 'complete' ? Date.now() : 0;
  addEventListener('load', function () { loadedAt = Date.now(); });
  function reveal(tucked) {
    if (document.readyState !== 'complete') return;
    if (!tucked && loadedAt && Date.now() - loadedAt < 700) return;
    d.classList.remove('bubble-pending');
  }
  addEventListener('load', function () { setTimeout(function () { d.classList.remove('bubble-pending'); }, 4000); });

  function pick() {
    if (!wrap || !wrap.isConnected) wrap = document.querySelector('.st-wrap');
    if (!btn || !btn.isConnected) btn = document.querySelector('.st-btn');
    return !!(wrap && btn);
  }

  function tabLabel() {
    var en = String(document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
    return en ? 'Open the assistant' : '\u0627\u0641\u062a\u062d \u0627\u0644\u0645\u0633\u0627\u0639\u062f';
  }

  function makeTab() {
    if (tab && tab.isConnected) return tab;
    tab = document.createElement('button');
    tab.type = 'button';
    tab.className = 'st-tab';
    tab.setAttribute('aria-label', tabLabel());
    tab.textContent = '\ud83d\udcac';
    tab.addEventListener('click', function (e) {
      e.preventDefault();
      pinned = true;
      /* Removing the class was not enough: the tuck had already written the hidden state onto the
         wrapper as inline styles, so the tap swallowed the tab and left the bubble invisible. apply()
         is what paints the wrapper back, and it is the same call every other shown decision uses.
         Then the assistant opens, which is what the tab's label promises - and if the widget is not
         ready to open, the bubble is at least back and the visitor can tap it. */
      apply(false);
      if (btn && btn.isConnected) { try { btn.click(); } catch (err) { } }
      /* the tab has done its job: it goes away with the state that showed it */
      var me = tab;
      setTimeout(function () { if (tab === me && me.isConnected && !d.classList.contains('bubble-tucked')) { me.remove(); tab = null; } }, 0);
      me.blur();
    });
    document.body.appendChild(tab);
    return tab;
  }

  /* the words that can be under the bubble: every element whose box touches the bubble, then the
     exact rects of the text it holds. Rect-vs-circle, so a word whose edge just clips the bubble
     counts as covered. Bounded by one layout read per element and a walk only over the few boxes
     that actually touch the bubble. */
  function covered() {
    var b = btn.getBoundingClientRect();
    var cx = (b.left + b.right) / 2, cy = (b.top + b.bottom) / 2, R = Math.min(b.width, b.height) / 2 - 1;
    var pad = 2;
    var all = document.body.querySelectorAll('*');
    var hit = false;
    for (var i = 0; i < all.length && !hit; i++) {
      var e = all[i];
      if (e.classList && (e.classList.contains('st-wrap') || e.classList.contains('st-tab'))) continue;
      if (e.closest && (e.closest('.st-wrap') || e.closest('.st-tab'))) continue;
      var br = e.getBoundingClientRect();
      if (br.width < 1 || br.height < 1) continue;
      if (br.right < b.left - pad || br.left > b.right + pad || br.bottom < b.top - pad || br.top > b.bottom + pad) continue;
      for (var c = 0; c < e.childNodes.length && !hit; c++) {
        var n = e.childNodes[c];
        if (n.nodeType !== 3 || !n.textContent || !n.textContent.trim()) continue;
        var r = document.createRange();
        r.selectNodeContents(n);
        var rects = r.getClientRects();
        for (var q = 0; q < rects.length; q++) {
          var rc = rects[q];
          if (rc.width < 1 || rc.height < 1) continue;
          var nx = Math.max(rc.left, Math.min(cx, rc.right));
          var ny = Math.max(rc.top, Math.min(cy, rc.bottom));
          if (Math.sqrt((nx - cx) * (nx - cx) + (ny - cy) * (ny - cy)) < R) { hit = true; break; }
        }
      }
    }
    return hit;
  }

  /* A tap target under the bubble is worse than a word under it: the text is still readable, but the
     chip or the social button silently stops working. Any interactive box that touches the circle
     tucks the bubble away, whether or not it carries text. */
  function coveredTap() {
    var b = btn.getBoundingClientRect();
    var pad = 2;
    var sel = 'a,button,input,select,textarea,label,summary,[role="button"],[role="link"],[onclick]';
    var nodes = document.body.querySelectorAll(sel);
    for (var i = 0; i < nodes.length; i++) {
      var e = nodes[i];
      if (e.classList && (e.classList.contains('st-wrap') || e.classList.contains('st-tab'))) continue;
      if (e.closest && (e.closest('.st-wrap') || e.closest('.st-tab'))) continue;
      var r = e.getBoundingClientRect();
      if (r.width < 1 || r.height < 1) continue;
      if (r.right < b.left - pad || r.left > b.right + pad || r.bottom < b.top - pad || r.top > b.bottom + pad) continue;
      return true;
    }
    return false;
  }

  /* One function owns the resting state, and it always sets both halves together: the bubble's
     tucked class and the tab's presence. The tab is removed from the page when it is not needed, so
     a stale tab cannot outlive the state that put it there. */
  /* The class alone was not enough: on a real device the wrapper kept painting over the page while
     the state said it was hidden, because the widget's own styles win in places the page cannot
     see. The decision is therefore written straight onto the elements as inline styles, which no
     later stylesheet can outrank, and the class stays only as the hook other rules read. */
  function paint(el, shown) {
    if (!el) return;
    if (shown) {
      el.style.removeProperty('opacity');
      el.style.removeProperty('visibility');
      el.style.removeProperty('pointer-events');
    } else {
      el.style.setProperty('opacity', '0', 'important');
      el.style.setProperty('visibility', 'hidden', 'important');
      el.style.setProperty('pointer-events', 'none', 'important');
    }
  }

  function apply(tucked) {
    if (tucked) {
      makeTab();
      d.classList.add('bubble-tucked');
      paint(wrap, false);
      if (tab) { tab.style.removeProperty('opacity'); tab.style.removeProperty('visibility'); tab.style.removeProperty('pointer-events'); }
    } else {
      d.classList.remove('bubble-tucked');
      paint(wrap, true);
      if (tab && tab.isConnected) { tab.remove(); tab = null; }
    }
    d.classList.add('bubble-checked');
    reveal(tucked);
  }

  function settle() {
    if (!pick()) { d.classList.add('bubble-checked'); return; }
    if (innerWidth > 720 || pinned) { apply(false); return; }
    apply(covered() || coveredTap());
  }

  /* A phone changes size under the page all the time: rotation, the keyboard opening, the browser
     chrome sliding away. Every one of those moves the bubble and re-lays out the text, so the
     decision is recomputed from the current geometry instead of being carried over. */
  function resized() {
    pinned = false;
    clearTimeout(settleTimer);
    settle();
    [60, 200, 500, 900].forEach(function (ms) {
      setTimeout(function () { if (!hidden && !pinned) settle(); }, ms);
    });
  }

  function hide() {
    if (hidden) return;
    hidden = true;
    d.classList.add('is-scrolling');
  }

  function show() {
    if (!hidden) return;
    hidden = false;
    d.classList.remove('is-scrolling');
    clearTimeout(settleTimer);
    settleTimer = setTimeout(settle, 60);
    /* the page can still move under the bubble after it settles - the install bar slides in, an
       image finishes, a webfont swaps. Each of those moves text into the corner, so the check
       runs again a few times before the resting state is trusted. */
    [320, 900, 2000].forEach(function (ms) {
      setTimeout(function () { if (!hidden && !pinned) settle(); }, ms);
    });
  }

  function tick() {
    hide();
    pinned = false;
    clearTimeout(idleTimer);
    idleTimer = setTimeout(show, 220);
  }

  try {
    new MutationObserver(function () { if (!hidden && !pinned) { clearTimeout(settleTimer); settleTimer = setTimeout(settle, 120); } })
      .observe(document.body, { attributes: true, attributeFilter: ['class'] });
  } catch (e) { }

  addEventListener('scroll', tick, { passive: true });
  addEventListener('touchmove', tick, { passive: true });
  addEventListener('wheel', tick, { passive: true });
  try {
    new MutationObserver(function () {
      if (tab && tab.isConnected) tab.setAttribute('aria-label', tabLabel());
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  } catch (e) { }

  addEventListener('resize', resized, { passive: true });
  addEventListener('orientationchange', resized, { passive: true });
  try { if (window.visualViewport) window.visualViewport.addEventListener('resize', resized, { passive: true }); } catch (e) { }
  try {
    if (window.ResizeObserver) new ResizeObserver(function () { resized(); }).observe(document.documentElement);
  } catch (e) { }
  /* the widget is injected by the worker, so the wrap can appear later than this script. Wait for it
     instead of guessing a delay, and settle the moment it exists: until then the CSS keeps the
     bubble hidden, so it never lands on a word during the first second of the visit. */
  (function waitForWidget(n) {
    if (pick()) {
      clearTimeout(settleTimer);
      settle();
      /* the hero, the cards and the install bar keep moving for a few seconds after the first
         check, and a settled decision can go stale under them. Re-decide while the page is still
         arriving, then trust the resting state. */
      [60, 120, 200, 300, 450, 700, 1000, 1600, 2600, 4000].forEach(function (ms) {
        setTimeout(function () { if (!hidden && !pinned) settle(); }, ms);
      });
      return;
    }
    if (n > 60) { d.classList.add('bubble-checked'); return; }
    setTimeout(function () { waitForWidget(n + 1); }, 120);
  })(0);

  /* switching the language re-lays out the page and moves the bubble to the other edge, so the
     decision is made again at once instead of waiting for the next scroll. */
  try {
    new MutationObserver(function () {
      pinned = false;
      clearTimeout(settleTimer);
      settleTimer = setTimeout(settle, 40);
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'dir'] });
  } catch (e) { }

  try {
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (!pinned) settle(); });
  } catch (e) { }

  if (document.readyState === 'complete') { setTimeout(settle, 600); }
  else addEventListener('load', function () { setTimeout(settle, 600); });
})();
