/* pw-field v1 — the password field on the admin forms.
   Owner's ask (20 Dec 2026): the show/hide control must sit inside the field, not on top of
   the dots, and a copy button goes right beside it, with a small "copied" confirmation.

   What it does, per password input that is on screen:
   - makes its wrapper the positioning box (.pw-field) and gives the input room on the right;
   - reuses the form's own إظهار/إخفاء button, moves it into a .pw-tools strip inside the field
     and keeps its original onclick (__adEye), so the toggle behaves exactly as before;
   - adds the copy button next to it, plus a toast that says the password was copied;
   - marks the input so pw-eye.v1.js stops adding its own second toggle.

   Loaded after pw-eye.v1.js on the admin page. */
(function () {
  var ICON = {
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"></rect><path d="M15 5.5A2.5 2.5 0 0 0 12.5 3H6a3 3 0 0 0-3 3v6.5A2.5 2.5 0 0 0 5.5 15"></path>',
    check: '<path d="M4.5 12.5l4.5 4.5L19.5 6.5"></path>'
  };
  function svg(inner) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + '</svg>';
  }
  function en() { return (document.documentElement.lang || 'ar').toLowerCase().indexOf('en') === 0; }
  function tt(ar, eng) { return en() ? eng : ar; }

  var toastEl = null, toastTimer = null;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'pw-toast';
      toastEl.setAttribute('role', 'status');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('on'); }, 1600);
  }

  function copyText(value) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(value).catch(function () { return legacy(value); });
    }
    return Promise.resolve(legacy(value));
  }
  function legacy(value) {
    var ta = document.createElement('textarea');
    ta.value = value;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
  }

  function buildCopy(inp) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'pw-copy';
    btn.title = tt('نسخ الباسورد', 'Copy password');
    btn.setAttribute('aria-label', tt('نسخ الباسورد', 'Copy password'));
    btn.innerHTML = svg(ICON.copy);
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      var value = inp.value || '';
      copyText(value).then(function () {
        toast(tt('الباسورد اتنسخ', 'Password copied'));
        btn.innerHTML = svg(ICON.check);
        btn.classList.add('copied');
        setTimeout(function () {
          btn.innerHTML = svg(ICON.copy);
          btn.classList.remove('copied');
        }, 1400);
      });
    });
    return btn;
  }

  function isToggleText(txt) { return /^(إظهار|إخفاء|اظهار|اخفاء|Show|Hide)$/i.test((txt || '').trim()); }

  function enhance(inp) {
    if (!inp || inp.getAttribute('data-pwfield') === '1') return;
    if (inp.offsetParent === null) return;            /* hidden panel: retried when it opens */
    var holder = inp.closest('.pt-pwin') || inp.parentElement;
    if (!holder) return;

    /* the form's own toggle (add-student / add-teacher ship one) lives in the flex row around
       the input; pw-eye.v1.js may also have added its own. Keep one, drop the rest. */
    var scope = holder.parentElement || holder;
    var eye = null;
    var cands = scope.querySelectorAll('button, .pt-eye');
    for (var i = 0; i < cands.length; i++) {
      var el = cands[i];
      if (el.classList.contains('pw-copy')) continue;
      if (isToggleText(el.textContent) || el.classList.contains('pt-eye')) {
        if (!eye) eye = el; else el.parentNode.removeChild(el);
      }
    }
    inp.setAttribute('data-pwfield', '1');
    inp.setAttribute('data-pweye', '1');              /* pw-eye stops adding a second toggle */

    holder.classList.add('pw-field');
    holder.style.setProperty('position', 'relative', 'important');
    holder.style.setProperty('display', 'block', 'important');
    holder.style.setProperty('width', '100%', 'important');
    inp.style.setProperty('width', '100%', 'important');
    inp.style.setProperty('box-sizing', 'border-box', 'important');
    inp.style.setProperty('padding-right', '104px', 'important');
    inp.style.setProperty('padding-left', '14px', 'important');

    var tools = holder.querySelector('.pw-tools');
    if (!tools) {
      tools = document.createElement('span');
      tools.className = 'pw-tools';
      holder.appendChild(tools);
    }
    if (!eye) {
      eye = document.createElement('button');
      eye.type = 'button';
      eye.className = 'pw-eye';
      eye.textContent = tt('إظهار', 'Show');
      eye.setAttribute('aria-label', tt('إظهار', 'Show'));
      eye.addEventListener('click', function (e) {
        e.preventDefault();
        var show = inp.type === 'password';
        inp.type = show ? 'text' : 'password';
        eye.textContent = show ? tt('إخفاء', 'Hide') : tt('إظهار', 'Show');
        eye.setAttribute('aria-label', eye.textContent);
      });
    }
    eye.classList.add('pw-eye');
    /* pw-eye.v1.js pinned the old toggle with inline !important styles; inside the strip the
       flex layout owns the position, so those are cleared or the two buttons stack on top. */
    ['position', 'right', 'left', 'top', 'transform', 'margin'].forEach(function (k) {
      eye.style.removeProperty(k);
    });
    if (eye.parentNode !== tools) tools.insertBefore(eye, tools.firstChild);
    if (!tools.querySelector('.pw-copy')) tools.appendChild(buildCopy(inp));
  }

  /* only the admin modal forms (add student / add teacher): the login page keeps its own
     single show/hide toggle, untouched. */
  function run() {
    var list = document.querySelectorAll('#adModal input[type=password]');
    for (var i = 0; i < list.length; i++) enhance(list[i]);
  }
  function ready(f) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', f); else f();
  }
  ready(function () {
    run();
    setTimeout(run, 300);
    setTimeout(run, 1200);
    if (window.MutationObserver) {
      var t = null;
      new MutationObserver(function () {
        if (t) return;
        t = setTimeout(function () { t = null; run(); }, 150);
      }).observe(document.body, { childList: true, subtree: true });
    }
    document.addEventListener('click', function () { setTimeout(run, 200); }, true);
  });
})();
