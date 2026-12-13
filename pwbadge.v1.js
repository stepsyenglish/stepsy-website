/* pwbadge v1 - say out loud that Chrome has the password for this device.
   The login posts with fetch, so Chrome's own save bubble does not always appear; the
   credential is stored through the Credential Management API instead, which is silent.
   This puts a visible line where the person can see it: under the form right after a
   sign-in, and next to the exit button while they are signed in. */
(function () {
  var EN = function () { return document.documentElement.lang === 'en'; };
  function hasApi() {
    try { return !!(window.PasswordCredential && navigator.credentials && navigator.credentials.get); } catch (e) { return false; }
  }
  function stored() {
    if (!hasApi()) return Promise.resolve(null);
    try { return navigator.credentials.get({ password: true, mediation: 'silent' }); } catch (e) { return Promise.resolve(null); }
  }
  function badge(text) {
    var d = document.createElement('div');
    d.id = 'pwSavedBadge';
    d.setAttribute('role', 'status');
    d.textContent = text;
    d.style.cssText = 'display:inline-flex;align-items:center;gap:6px;margin:8px 0 0;padding:6px 12px;border-radius:999px;' +
      'border:1px solid rgba(122,199,146,.5);background:rgba(122,199,146,.12);color:inherit;font-size:12.5px;font-weight:600;opacity:.95';
    return d;
  }
  function placeUnderForm() {
    var card = document.querySelector('.pt-login');
    var form = card && card.querySelector('.pt-form');
    if (!form || document.getElementById('pwSavedBadge')) return false;
    var host = form.parentNode;
    host.insertBefore(badge(EN() ? '\u2713 Password saved on this device' : '\u2713 الباسورد اتحفظ على الجهاز ده'), form.nextSibling);
    return true;
  }
  function placeNearExit() {
    if (document.getElementById('pwSavedBadge')) return true;
    /* the visible exit control differs per portal: the hello block on student/teacher,
       the sidebar on the admin shell. Put the line next to whichever one is on screen. */
    var targets = [document.getElementById('liveOut')];
    var btns = document.querySelectorAll('.ad-bot button, .ad-side button, aside button, .pt-hello-btns button');
    for (var i = 0; i < btns.length; i++) {
      var tx = btns[i].textContent || '';
      if (tx.indexOf('\u062e\u0631\u0648\u062c') > -1 || /log\s?out/i.test(tx)) targets.push(btns[i]);
    }
    for (var j = 0; j < targets.length; j++) {
      var t = targets[j];
      if (!t) continue;
      var r = t.getBoundingClientRect();
      if (!(r.width > 0 && r.height > 0)) continue;
      var b = badge(EN() ? '\u2713 password saved here' : '\u2713 \u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062f \u0645\u062d\u0641\u0648\u0638 \u0647\u0646\u0627');
      b.style.margin = '6px 0 0';
      b.style.fontSize = '11.5px';
      if (t.parentNode) { t.parentNode.insertBefore(b, t); return true; }
    }
    return false;
  }
  function signedIn() {
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i) || '';
        if (/-auth-token$/.test(k)) { var v = localStorage.getItem(k); if (v && v !== 'null' && v.length > 10) return true; }
      }
    } catch (e) {}
    return false;
  }
  function tick() {
    /* never claim a password is saved before the sign-in actually happened */
    if (!signedIn()) return;
    stored().then(function (c) { if (c) { placeNearExit(); placeUnderForm(); } }, function () {});
  }
  function ready(f) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', f); else f(); }
  ready(function () {
    /* signed in: the exit button is the place the person looks before leaving */
    var tries = 0;
    var iv = setInterval(function () { if (placeNearExit() || ++tries > 40) clearInterval(iv); }, 500);
    /* just signed in: the credential lands a moment after the session is written */
    document.addEventListener('submit', function () {
      var n = 0;
      var t = setInterval(function () { if ((signedIn() && placeUnderForm()) || ++n > 24) clearInterval(t); }, 400);
    }, true);
    tick();
  });
})();
