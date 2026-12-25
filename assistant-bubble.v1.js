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

  function pick() {
    if (!wrap || !wrap.isConnected) wrap = document.querySelector('.st-wrap');
    if (!btn || !btn.isConnected) btn = document.querySelector('.st-btn');
    return !!(wrap && btn);
  }

  function makeTab() {
    if (tab && tab.isConnected) return tab;
    tab = document.createElement('button');
    tab.type = 'button';
    tab.className = 'st-tab';
    tab.setAttribute('aria-label', '\u0627\u0641\u062a\u062d \u0627\u0644\u0645\u0633\u0627\u0639\u062f');
    tab.textContent = '\u203a';
    tab.addEventListener('click', function (e) {
      e.preventDefault();
      pinned = true;
      d.classList.remove('bubble-tucked');
      tab.blur();
    });
    document.body.appendChild(tab);
    return tab;
  }

  /* the words that can be under the bubble: the elements found at points across the circle, then
     the exact rects of their text. Rect-vs-circle, not a single centre point, so a word whose edge
     just clips the bubble counts as covered. */
  function covered() {
    var b = btn.getBoundingClientRect();
    var cx = (b.left + b.right) / 2, cy = (b.top + b.bottom) / 2, R = Math.min(b.width, b.height) / 2 - 1;
    var wasHidden = wrap.style.visibility === 'hidden';
    if (!wasHidden) wrap.style.visibility = 'hidden';
    var pts = [[cx, cy]], k, a;
    for (k = 0; k < 12; k++) {
      a = k * Math.PI / 6;
      pts.push([cx + Math.cos(a) * R * 0.55, cy + Math.sin(a) * R * 0.55]);
      pts.push([cx + Math.cos(a) * R * 0.9, cy + Math.sin(a) * R * 0.9]);
    }
    var seen = [], cand = [];
    for (var i = 0; i < pts.length; i++) {
      var list = document.elementsFromPoint(pts[i][0], pts[i][1]) || [];
      for (var j = 0; j < list.length; j++) {
        var e = list[j];
        if (!e || e === document.body || e === document.documentElement) continue;
        if (e.closest && (e.closest('.st-wrap') || e.closest('.st-tab'))) continue;
        if (seen.indexOf(e) === -1) { seen.push(e); cand.push(e); }
      }
    }
    var hit = false, budget = 600;
    for (var c = 0; c < cand.length && !hit; c++) {
      var walker = document.createTreeWalker(cand[c], NodeFilter.SHOW_TEXT);
      var n;
      while ((n = walker.nextNode())) {
        if (--budget < 0) break;
        if (!n.textContent || !n.textContent.trim()) continue;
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
        if (hit) break;
      }
    }
    if (!wasHidden) wrap.style.visibility = '';
    return hit;
  }

  function settle() {
    if (!pick()) { settleTimer = setTimeout(settle, 400); return; }
    if (pinned || innerWidth > 720) { d.classList.remove('bubble-tucked'); return; }
    if (covered()) { makeTab(); d.classList.add('bubble-tucked'); }
    else d.classList.remove('bubble-tucked');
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
  }

  function tick() {
    hide();
    pinned = false;
    clearTimeout(idleTimer);
    idleTimer = setTimeout(show, 220);
  }

  addEventListener('scroll', tick, { passive: true });
  addEventListener('touchmove', tick, { passive: true });
  addEventListener('wheel', tick, { passive: true });
  addEventListener('resize', function () { clearTimeout(settleTimer); settleTimer = setTimeout(settle, 200); }, { passive: true });
  if (document.readyState === 'complete') { settleTimer = setTimeout(settle, 600); }
  else addEventListener('load', function () { settleTimer = setTimeout(settle, 600); });
})();
