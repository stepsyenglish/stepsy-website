/* build-guard v2 - a tab that was opened before a deploy must not keep running the old page,
   and it must never throw away work in progress.
   On boot, every minute, and when the tab comes back to the front, it asks the server for the
   page it would serve now, compares the build id, and reloads once when they differ.
   It refuses to reload while someone is working: a field is focused, a field was edited and not
   saved, a dialog is open, or a request is in flight. It never loops (one reload per minute per
   tab). If a reload does not settle it, the page's own failure card takes over as before. */
(function () {
  var KEY = 'stepsy-build-reload-at';
  var dirty = false;          // a field was edited and no save has come back yet
  var busy = 0;               // requests in flight
  var ready = false;          // the page has settled once

  function buildOf(html) {
    var m = /<meta[^>]+name=["']stepsy-build["'][^>]+content=["']([^"']+)["']/i.exec(html || '');
    return m ? m[1] : '';
  }

  /* a focused field of any kind, empty or not: the person is somewhere in a form */
  function typing() {
    var a = document.activeElement;
    if (!a) return false;
    if (a.isContentEditable) return true;
    var tag = (a.tagName || '').toLowerCase();
    if (tag !== 'input' && tag !== 'textarea' && tag !== 'select') return false;
    var t = (a.type || '').toLowerCase();
    if (t === 'checkbox' || t === 'radio' || t === 'button' || t === 'submit') return false;
    return true;
  }

  /* any visible dialog, drawer or scrim on top of the page */
  function dialogOpen() {
    var sel = '[role="dialog"],[aria-modal="true"],dialog[open],.ad-modal,.ad-drawer,.ad-scrim,.modal,.sheet,.ad-sheet';
    var list = document.querySelectorAll(sel);
    for (var i = 0; i < list.length; i++) {
      var el = list[i], st;
      try { st = getComputedStyle(el); } catch (e) { continue; }
      if (st.display === 'none' || st.visibility === 'hidden' || Number(st.opacity) === 0) continue;
      if (el.getClientRects().length) return true;
    }
    return false;
  }

  function allowed() {
    try {
      var prev = Number(sessionStorage.getItem(KEY) || 0);
      return !prev || (Date.now() - prev) > 60000;
    } catch (e) { return true; }
  }
  function mark() { try { sessionStorage.setItem(KEY, String(Date.now())); } catch (e) {} }

  /* ---- work in progress ---- */
  function dirtied() { dirty = true; }
  function clean() { dirty = false; }
  document.addEventListener('input', dirtied, true);
  document.addEventListener('change', dirtied, true);
  document.addEventListener('submit', clean, true);
  window.addEventListener('stepsy-saved', clean);
  window.addEventListener('stepsy-clean', clean);
  window.__stepsyClean = clean;

  function track(p, isWrite) {
    busy++;
    var done = function (ok) {
      busy = Math.max(0, busy - 1);
      if (isWrite && ok) clean();
    };
    try {
      p.then(function (r) { done(!r || r.ok !== false); }, function () { done(false); });
    } catch (e) { done(false); }
    return p;
  }
  var of = window.fetch;
  if (typeof of === 'function') {
    window.fetch = function (input, init) {
      var method = String((init && init.method) || (input && input.method) || 'GET').toUpperCase();
      return track(of.apply(this, arguments), method !== 'GET' && method !== 'HEAD');
    };
  }
  var oo = XMLHttpRequest.prototype.open, os = XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.open = function (m) {
    this.__bgWrite = String(m || 'GET').toUpperCase() !== 'GET';
    return oo.apply(this, arguments);
  };
  XMLHttpRequest.prototype.send = function () {
    var xhr = this;
    busy++;
    xhr.addEventListener('loadend', function () {
      busy = Math.max(0, busy - 1);
      if (xhr.__bgWrite && xhr.status >= 200 && xhr.status < 300) clean();
    });
    return os.apply(this, arguments);
  };

  function blocked() {
    if (typing()) return 'focused field';
    if (dirty) return 'unsaved edit';
    if (dialogOpen()) return 'open dialog';
    if (busy > 0) return 'request in flight';
    return '';
  }

  function check() {
    var mine = buildOf(document.documentElement.outerHTML);
    if (!mine) return;
    var why = blocked();
    if (why) { window.__bgBlocked = why; return; }
    fetch(location.pathname + location.search, { cache: 'no-store', credentials: 'same-origin' })
      .then(function (r) { return r.ok ? r.text() : ''; })
      .then(function (html) {
        var theirs = buildOf(html);
        if (!theirs || theirs === mine) return;
        if (!ready) { ready = true; return; }
        var blockedNow = blocked();
        if (blockedNow) { window.__bgBlocked = blockedNow; return; }
        if (!allowed()) return;
        mark();
        location.reload();
      })
      .catch(function () {});
  }

  function start() {
    setTimeout(function () { ready = true; }, 2000);
    setTimeout(check, 900);
    /* a tab opened before a deploy only ever saw the old page at boot, so keep looking:
       one cheap fetch a minute, and immediately when the tab comes back to the front */
    setInterval(check, 60000);
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') check();
    });
    window.addEventListener('focus', check);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
