/* loginsave v1 - let Chrome actually keep the password it offers to save.
   The login pages cancel the native submit and sign in with fetch, so Chrome shows the save
   offer and then has nothing to tie it to: the page navigates on its own and the credential is
   never stored. Two things here: the submitted pair is recorded on a real submit event, and once
   the page has a session the pair is stored through the Credential Management API, which is the
   supported way for a fetch-based sign-in. Everything is optional and guarded: if the browser
   lacks the API, or anything throws, the login behaves exactly as before. */
(function () {
  var form = document.querySelector('.pt-login form') || document.querySelector('.pt-form') || document.querySelector('form');
  if (!form) return;
  var idIn = form.querySelector('input[name=email]') || form.querySelector('input[autocomplete=username]');
  var pwIn = form.querySelector('input[type=password]');
  if (!idIn || !pwIn) return;

  var pending = null;
  function grab() {
    var id = (idIn.value || '').trim(), pw = pwIn.value || '';
    if (id && pw) pending = { id: id, password: pw };
  }
  form.addEventListener('submit', grab, true);
  /* the /login page used to cancel the submit from a click handler, so the submit event never
     fired; record the pair from the button click as well in case that path comes back */
  form.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('button[type=submit],input[type=submit]') : null;
    if (b) grab();
  }, true);

  function hasSession() {
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k || k.indexOf('sb-') !== 0 || k.indexOf('-auth-token') < 0) continue;
        var v = localStorage.getItem(k);
        if (v && v.indexOf('access_token') >= 0) return true;
      }
    } catch (e) {}
    return false;
  }

  function store(c) {
    try {
      if (!window.PasswordCredential || !navigator.credentials || !navigator.credentials.store) return;
      var p = navigator.credentials.store(new window.PasswordCredential({ id: c.id, name: c.id, password: c.password }));
      if (p && p.catch) p.catch(function () {});
    } catch (e) {}
  }

  /* the sign-in writes the supabase session straight into localStorage and then navigates away,
     so catch that write: it is the one moment we know the password was accepted, and it happens
     before the page leaves. The poll below is only a fallback for a flow that navigates later. */
  try {
    var realSet = localStorage.setItem;
    localStorage.setItem = function (k, v) {
      try {
        if (pending && k && k.indexOf('sb-') === 0 && k.indexOf('-auth-token') > 0 && typeof v === 'string' && v.indexOf('access_token') >= 0) {
          var c = pending; pending = null; store(c);
        }
      } catch (e) {}
      return realSet.apply(this, arguments);
    };
  } catch (e) {}

  var tries = 0;
  var iv = setInterval(function () {
    tries++;
    if (tries > 75) { clearInterval(iv); return; }
    if (!pending || !hasSession()) return;
    clearInterval(iv);
    var c = pending; pending = null;
    store(c);
  }, 400);
})();
