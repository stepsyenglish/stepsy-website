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

  /* is there a real character under this point? caretRangeFromPoint alone answers "nearest
     caret", so the character's own rect is checked against the point before saying yes. */
  function charAt(x, y) {
    var r = null, p = null;
    if (document.caretRangeFromPoint) r = document.caretRangeFromPoint(x, y);
    else if (document.caretPositionFromPoint) {
      p = document.caretPositionFromPoint(x, y);
      if (p && p.offsetNode) { r = document.createRange(); r.setStart(p.offsetNode, p.offset); }
    }
    if (!r || !r.startContainer || r.startContainer.nodeType !== 3) return false;
    var n = r.startContainer, t = n.textContent || '';
    var off = Math.min(r.startOffset, t.length - 1);
    if (off < 0) return false;
    var rr = document.createRange();
    rr.setStart(n, off);
    rr.setEnd(n, off + 1);
    var rects = rr.getClientRects();
    for (var i = 0; i < rects.length; i++) {
      var q = rects[i];
      if (q.width < 1) continue;
      if (x >= q.left - 1 && x <= q.right + 1 && y >= q.top - 1 && y <= q.bottom + 1) return true;
    }
    return false;
  }

  function covered() {
    var b = btn.getBoundingClientRect();
    var cx = (b.left + b.right) / 2, cy = (b.top + b.bottom) / 2, R = Math.min(b.width, b.height) / 2;
    var pts = [[cx, cy]], k, a;
    for (k = 0; k < 8; k++) {
      a = k * Math.PI / 4;
      pts.push([cx + Math.cos(a) * R * 0.6, cy + Math.sin(a) * R * 0.6]);
    }
    var wasHidden = wrap.style.visibility === 'hidden';
    if (!wasHidden) wrap.style.visibility = 'hidden';
    var hit = false;
    for (var i = 0; i < pts.length && !hit; i++) hit = charAt(pts[i][0], pts[i][1]);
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
