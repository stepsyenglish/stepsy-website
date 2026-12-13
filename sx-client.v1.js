/* one Supabase client per page, and the page's client always published as window.__sxClient.

   Loaded before anything else (line 4 of every portal page). Every caller asking for the same url
   and key gets the same instance: two GoTrueClient instances on one stored token is what makes a
   reload fail, and supabase-js answers a failed refresh by deleting the stored session, which is
   how a signed-in page loses its session.

   The SDK lands as a namespace that grows after it is assigned, and an app file that read
   window.supabase in between installs its own accessor over this one. So the wrapping here does
   not depend on owning the window property: the namespace's own createClient is swapped for the
   shared one as soon as it appears, whoever put it there, and the page keeps exactly one client
   per url+key even when an app wrapper sits on top.

   window.__sxClient is an accessor, not a bare global: a read returns the instance in use even
   when a file other than this one created it, and the apps' own `window.__sxClient = sb`
   assignments keep working through the setter. */
(function () {
  if (window.__sxClientInstalled) return;
  window.__sxClientInstalled = true;

  var byKey = {}, cur = null, reloading = false;

  var pubN = 0;
  function publish(c) {
    if (c && c !== cur) {
      cur = c;
      try { if (window.__sxDbg) window.__sxDbg('PUBLISH#' + (++pubN)); } catch (e) {}
      return c;
    }
    if (c) cur = c;
    return c;
  }

  function wrapFn(l, fn) {
    if (typeof fn !== 'function' || fn.__sxPub || fn.__sxWrapped) return fn;
    var w = function (url, key) {
      var k = String(url) + '|' + String(key);
      if (byKey[k]) return publish(byKey[k]);
      return publish(byKey[k] = fn.apply(l, arguments));
    };
    w.__sxPub = 1;
    w.__sxWrapped = 1;
    /* the app files check their own marker before wrapping; satisfying both keeps this the only
       wrapper on the page where they have not already installed one */
    w.__sxShared = 1;
    w.__thShared = 1;
    return w;
  }

  /* put the shared createClient on whatever namespace is there now; returns true when the
     namespace carries the wrapper */
  function harden() {
    var l = null;
    try { l = window.supabase; } catch (e) { return false; }
    if (!l || typeof l.createClient !== 'function') return false;
    if (l.createClient.__sxPub || l.createClient.__sxWrapped) return true;
    try { l.createClient = wrapFn(l, l.createClient); } catch (e) { return false; }
    return !!(l.createClient && (l.createClient.__sxPub || l.createClient.__sxWrapped));
  }

  harden();
  /* the namespace can land or be replaced at any moment in the first seconds; a short poll costs
     nothing and stops as soon as the wrapper is in place */
  var n = 0;
  var iv = setInterval(function () {
    if (harden() || ++n > 600) clearInterval(iv);
  }, 50);
  try {
    document.addEventListener('DOMContentLoaded', harden);
    window.addEventListener('load', harden);
  } catch (e) {}

  try {
    Object.defineProperty(window, '__sxClient', {
      configurable: true,
      get: function () { return cur; },
      set: function (v) { publish(v); }
    });
  } catch (e) {}

  /* TEMP DIAGNOSTIC (preview hosts only): who writes or removes the stored session, and how many
     clients get built. Remove before any production publish. */
  try {
    if (/^preview/.test(location.hostname) || /\.stepsy\.pages\.dev$/.test(location.hostname)) {
      var dbg = function (line) {
        try {
          var a = JSON.parse(sessionStorage.getItem('sxdbg') || '[]');
          a.push(new Date().toISOString().slice(11, 19) + ' ' + line);
          sessionStorage.setItem('sxdbg', JSON.stringify(a.slice(-60)));
        } catch (e) {}
      };
      var oSet = Storage.prototype.setItem, oRem = Storage.prototype.removeItem, oClr = Storage.prototype.clear;
      Storage.prototype.setItem = function (k, v) {
        if (String(k).indexOf('sb-') === 0) dbg('SET ' + k + ' len=' + String(v).length + ' | ' + ((new Error()).stack || '').split('\n').slice(2, 4).join(' <- '));
        return oSet.apply(this, arguments);
      };
      Storage.prototype.removeItem = function (k) {
        if (String(k).indexOf('sb-') === 0) dbg('REMOVE ' + k + ' | ' + ((new Error()).stack || '').split('\n').slice(2, 4).join(' <- '));
        return oRem.apply(this, arguments);
      };
      Storage.prototype.clear = function () {
        dbg('CLEAR | ' + ((new Error()).stack || '').split('\n').slice(2, 4).join(' <- '));
        return oClr.apply(this, arguments);
      };
      var made = 0, ow = wrapFn;
      wrapFn = function (l, fn) {
        var w = ow(l, fn);
        if (w !== fn) {
          made++;
          dbg('CLIENT#' + made + ' | ' + ((new Error()).stack || '').split('\n').slice(2, 5).join(' <- '));
        }
        return w;
      };
      window.__sxDbg = dbg;
      dbg('diag armed');
    }
  } catch (e) {}

  /* cross-tab: another tab signing in or out rewrites the stored session under this page, and two
     tabs left on different identities is what leaves one of them writing as anon. When the stored
     identity actually changes, reload once and let the page boot on the session that is really
     there. A token refresh keeps the same user id, so it does not reload. */
  function isTokenKey(k) { return /^sb-.*-auth-token/.test(String(k)); }
  function who(v) {
    try {
      var o = JSON.parse(v);
      if (!o) return null;
      var s = o.user || o.session || o.currentSession || null;
      if (s && s.user) s = s.user;
      return (s && s.id) || null;
    } catch (e) { return 'unreadable'; }
  }
  try {
    window.addEventListener('storage', function (e) {
      if (reloading || e.key === null || !isTokenKey(e.key)) return;
      var before = e.oldValue ? who(e.oldValue) : null;
      var after = e.newValue ? who(e.newValue) : null;
      /* Only a session that ARRIVES here, or arrives as a different identity, is worth a reload.
         A session that disappears (a stale tab signing out, a refresh that failed in another
         window, a cleared storage key) must not pull a working page back to the login gate:
         that is the "it drops you out after a few seconds" bug. */
      /* v8: only a REAL identity switch from another tab reloads this page. A session that
         ARRIVES where there was none is the guard restoring a token it kept (or a first sign-in
         elsewhere), and reloading on that is what turned a restore into a reload loop. */
      if (!after || !before || before === after) return;
      reloading = true;
      try { location.reload(); } catch (err) {}
    });
  } catch (e) {}
  /* keep the stored session alive. Something on these pages deletes the sb-…-auth-token key a few
     seconds after a good sign-in; the page then keeps working from memory, but the next reload
     finds no session and lands on a dead end ("no session in this browser"). Remember the last good
     value and put it back when it vanishes without a sign-out. */
  var authRe = /^sb-.*-auth-token$/, lastAuth = null, out = false, puts = 0;
  function tokenKey() {
    try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (authRe.test(k)) return k; } } catch (e) {}
    return null;
  }
  function remember() {
    try { var k = tokenKey(); if (!k) return; var v = localStorage.getItem(k); if (v && v.length > 40) lastAuth = { k: k, v: v }; } catch (e) {}
  }
  function stillGood(v) {
    try { var o = JSON.parse(v); if (!o) return false; var exp = o.expires_at || 0; return !exp || exp * 1000 > Date.now() + 60000; } catch (e) { return false; }
  }
  /* v9: a sign-out is a decision, not a lost token. The exact session that was signed out is
     recorded, so neither this tab nor any other tab on the site puts it back. Without this, a
     second open tab (or a leftover tab from an earlier visit) restored the signed-out session
     about 60ms after the button was pressed, and "log out" never ended the session. */
  var OUT_KEY = 'stepsy-signout';
  function stampOf(v) {
    try {
      var o = JSON.parse(v); if (!o) return null;
      var u = o.user || (o.session && o.session.user) || null;
      return { uid: (u && u.id) || null, exp: o.expires_at || 0 };
    } catch (e) { return null; }
  }
  function markSignedOut(v) {
    var s = v ? stampOf(v) : null;
    try { localStorage.setItem(OUT_KEY, JSON.stringify({ at: Date.now(), uid: s ? s.uid : null, exp: s ? s.exp : 0 })); } catch (e) {}
  }
  function isSignedOut(v) {
    var raw = null;
    try { raw = localStorage.getItem(OUT_KEY); } catch (e) { return false; }
    if (!raw) return false;
    var m = null; try { m = JSON.parse(raw); } catch (e) { return false; }
    var s = v ? stampOf(v) : null;
    if (!m || !s) return false;
    if (m.exp && s.exp) return s.exp === m.exp;
    return !!(m.uid && s.uid && m.uid === s.uid);
  }
  try {
    var si = Storage.prototype.setItem;
    Storage.prototype.setItem = function (k, v) {
      var r = si.apply(this, arguments);
      try { if (authRe.test(String(k))) remember(); } catch (e) {}
      return r;
    };
  } catch (e) {}
  function guard() {
    if (out || !lastAuth || puts >= 5) return;
    /* the kept token must not come back after a real sign-out */
    if (isSignedOut(lastAuth.v)) { lastAuth = null; return; }
    var now = null;
    try { now = localStorage.getItem(lastAuth.k); } catch (e) { return; }
    if (now) return;
    if (!stillGood(lastAuth.v)) return;
    try { localStorage.setItem(lastAuth.k, lastAuth.v); puts++; } catch (e) {}
  }
  var gtick = 0;
  var giv = setInterval(function () { remember(); guard(); if (++gtick > 900) clearInterval(giv); }, 1500);
  try {
    window.addEventListener('storage', function (e) {
      if (e.key === OUT_KEY && e.newValue) {
        /* another tab signed out: this tab must not put the session back, and must end it too */
        out = true; lastAuth = null;
        var tk = tokenKey();
        if (tk) {
          try { localStorage.removeItem(tk); } catch (err) {}
          try { localStorage.removeItem(tk + '-user'); } catch (err) {}
          try { location.reload(); } catch (err) {}
        }
        return;
      }
      if (e.key === null || authRe.test(String(e.key))) { if (e.newValue) remember(); else setTimeout(guard, 60); }
    });
  } catch (e) {}
  /* a real sign-out must never be undone */
  var sow = setInterval(function () {
    var c = cur;
    if (!c || !c.auth || typeof c.auth.signOut !== 'function' || c.auth.signOut.__sxGuard) return;
    var orig = c.auth.signOut;
    var w = function (opts) {
      /* scope 'others' keeps this session: it is not a sign-out here */
      if (opts && opts.scope === 'others') return orig.apply(c.auth, arguments);
      out = true;
      var k = null, v = null;
      try { k = (lastAuth && lastAuth.k) || tokenKey(); } catch (e) {}
      try { v = k ? localStorage.getItem(k) : null; } catch (e) {}
      if (!v && lastAuth) v = lastAuth.v;
      markSignedOut(v);
      lastAuth = null;
      var p = orig.apply(c.auth, arguments);
      /* the button always ends the session in this browser: if the server call failed and the SDK
         kept the stored session, drop it before the page reloads */
      try {
        if (p && typeof p.then === 'function') {
          p.then(function () {
            try { var kk = tokenKey(); if (kk) { localStorage.removeItem(kk); localStorage.removeItem(kk + '-user'); } } catch (e) {}
          }, function () {});
        }
      } catch (e) {}
      return p;
    };
    w.__sxGuard = 1;
    try { c.auth.signOut = w; } catch (e) {}
    clearInterval(sow);
  }, 200);

})();
