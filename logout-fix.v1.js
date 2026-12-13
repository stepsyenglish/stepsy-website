/* logout-fix.v1.js - makes every log-out control actually end the session.
   Why: the sidebar button (#adOut) and the drawer link (#mnOut) call pLogout() which asks for
   confirmation and then signs out. When the panel that owns the confirm handler has not been
   rendered, the click does nothing at all. This adds one safety net: if a click on a log-out
   control produces no dialog, or the confirm button produces no navigation, the session is
   ended here instead. It never changes what a working button does. */
(function () {
  var IDS = ['adOut', 'liveOut', 'mnOut', 'navLogout'];
  function client() { return window.__sxClient || window.sb || null; }
  function clearTokens() {
    try {
      for (var i = localStorage.length - 1; i >= 0; i--) {
        var k = localStorage.key(i) || '';
        if (/-auth-token$/.test(k)) localStorage.removeItem(k);
      }
    } catch (e) {}
  }
  function done() { try { location.href = '/login'; } catch (e) {} }
  function signOutNow() {
    var c = client();
    if (c && c.auth && typeof c.auth.signOut === 'function') {
      try {
        c.auth.signOut().then(done, function () { clearTokens(); done(); });
        setTimeout(function () { clearTokens(); done(); }, 2500);
        return;
      } catch (e) {}
    }
    clearTokens();
    done();
  }
  function modals() { return document.querySelectorAll('.pt-modal').length; }

  /* 1) a log-out control that opens nothing still logs out */
  document.addEventListener('click', function (e) {
    var el = e.target && e.target.closest ? e.target.closest(IDS.map(function (i) { return '#' + i; }).join(',')) : null;
    if (!el) return;
    var before = modals();
    setTimeout(function () {
      if (modals() <= before) signOutNow();
    }, 350);
  }, true);

  /* 2) a confirm button that does not navigate still logs out */
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('.pt-modal [data-ask="y"]') : null;
    if (!b) return;
    setTimeout(function () { signOutNow(); }, 1800);
  }, true);
})();
