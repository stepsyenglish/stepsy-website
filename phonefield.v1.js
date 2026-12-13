/* STEPSY phone field v2 - one phone input for the whole admin portal, the same one the public
   signup form uses: country button with the flag and the dial code, a searchable country list
   (Arabic countries first), and the country preselected from the visitor's IP through
   /api/country. Needs window.CC_ARAB / window.CC_REST (cc.v3.js).

   It mounts on an existing <input type="tel"> and leaves the element's id in place, so the
   forms keep reading the same ids.

   Rules this file exists to keep:
   - the country the admin selected is never changed by typing. A typed number that belongs to
     another country is shown as a warning, not applied.
   - a leading zero is dropped only when keeping it makes the number invalid for the selected
     country, never as a reflex. +971 50 123 4567 is right; +1 01001234567 is not.
   - a number that does not validate for the selected country is never quietly reshaped into a
     different number. It is kept as typed, flagged, and the save paths refuse it.

   Stored value: an untouched field returns exactly the string it was given, so old rows keep
   their old format. An edited field returns "+" + dial + national digits, which is the format
   the admin already writes for new students.

   Usage:  STEPSY_PHONE.mount('ntPhone')
           STEPSY_PHONE.value('ntPhone')   -> what to save
           STEPSY_PHONE.issue('ntPhone')   -> {level:'ok'|'other'|'bad'|'empty', msg:'...'}
*/
(function () {
  'use strict';

  function ccList() {
    return (window.CC_ARAB || []).map(function (c) { return Object.assign({ arab: 1 }, c); })
      .concat(window.CC_REST || []);
  }
  function lang() { return document.documentElement.lang === 'en' ? 'en' : 'ar'; }
  function T(ar, en) { return lang() === 'ar' ? ar : en; }
  function ccName(c) { return lang() === 'ar' ? (c.ar || c.en) : (c.en || c.ar); }
  function flagOf(iso) {
    try {
      return String.fromCodePoint.apply(null, [].map.call(String(iso || '').toUpperCase(), function (ch) {
        return 0x1F1E6 + ch.charCodeAt(0) - 65;
      }));
    } catch (e) { return ''; }
  }
  function ccByIso(iso) {
    var L = ccList();
    for (var i = 0; i < L.length; i++) if (L[i].i === iso) return L[i];
    return ccDefault();
  }
  function ccDefault() {
    var L = ccList();
    for (var i = 0; i < L.length; i++) if (L[i].i === 'EG') return L[i];
    return L[0] || { i: 'EG', d: '20', min: 8, max: 10, ar: 'مصر', en: 'Egypt' };
  }
  function ccByDial(dg) {
    var L = ccList(), best = null;
    for (var n = 3; n >= 1; n--) {
      var p = dg.slice(0, n);
      if (p.length < n) continue;
      for (var i = 0; i < L.length; i++) {
        if (L[i].d === p && (!best || L[i].d.length > best.d.length)) best = L[i];
      }
      if (best) return best;
    }
    return null;
  }
  function normS(v) {
    return String(v || '').toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
      .replace(/[\u064B-\u065F]/g, '').trim();
  }

  /* does these national digits look like a number for this country? length window plus the
     country's own prefix rule when it has one (US area codes never start with 1, etc.) */
  function fits(cc, d) {
    if (!d) return false;
    var mn = cc.min || 0, mx = cc.max || 15;
    if (d.length < mn || d.length > mx) return false;
    if (cc.p) {
      try { if (!new RegExp('^(?:' + cc.p + ')').test(d)) return false; } catch (e) { /* bad pattern: length only */ }
    }
    return true;
  }
  /* drop a leading zero only when the number is invalid with it and valid without it */
  function trimZero(cc, n) {
    if (n.charAt(0) === '0' && !fits(cc, n) && fits(cc, n.replace(/^0+/, ''))) return n.replace(/^0+/, '');
    return n;
  }
  function whyBad(cc, d) {
    var mn = cc.min || 0, mx = cc.max || 15;
    var nm = ccName(cc), dd = '+' + cc.d;
    if (d.length < mn || d.length > mx) {
      var want = mn === mx ? String(mn) : (mn + '-' + mx);
      return T('رقم ' + nm + ' (' + dd + ') لازم يكون ' + want + ' أرقام، واللي مكتوب ' + d.length + '.',
        'A ' + nm + ' number (' + dd + ') needs ' + want + ' digits; this one has ' + d.length + '.');
    }
    return T('الرقم ده مش متوافق مع أرقام ' + nm + ' (' + dd + ').',
      'That number does not fit ' + nm + ' numbers (' + dd + ').');
  }

  /* the whole rule set in one place: what the typed text means, given the selected country */
  function analyze(cc, typed) {
    var v = String(typed == null ? '' : typed).trim();
    var dg = v.replace(/\D/g, '');
    if (!dg) return { level: 'empty', ok: true, nat: '', intl: '', cc: cc, msg: '' };
    var explicit = v.charAt(0) === '+' || v.slice(0, 2) === '00';
    if (explicit && v.charAt(0) !== '+' && dg.slice(0, 2) === '00') dg = dg.slice(2);

    if (explicit) {
      /* an international number: the digits decide, the button does not get to overrule them */
      var n1 = dg.indexOf(cc.d) === 0 ? dg.slice(cc.d.length) : null;
      if (n1 && fits(cc, n1)) return { level: 'ok', ok: true, nat: n1, intl: '+' + cc.d + n1, cc: cc, msg: '' };
      var o = ccByDial(dg);
      if (o) {
        var n2 = dg.slice(o.d.length);
        if (fits(o, n2)) {
          if (o.i === cc.i) return { level: 'ok', ok: true, nat: n2, intl: '+' + o.d + n2, cc: o, msg: '' };
          return {
            level: 'other', ok: true, nat: n2, intl: '+' + o.d + n2, cc: o,
            msg: T('الرقم ده تبع ' + ccName(o) + ' (+' + o.d + ')، والدولة المختارة ' + ccName(cc) + ' (+' + cc.d +
              '). غيّر الدولة من الزرار لو الرقم صح.',
            'That number belongs to ' + ccName(o) + ' (+' + o.d + '), but the selected country is ' +
              ccName(cc) + ' (+' + cc.d + '). Change the country with the button if the number is right.')
          };
        }
      }
      return { level: 'bad', ok: false, nat: dg, intl: '+' + dg, cc: cc, msg: whyBad(cc, n1 || dg) };
    }

    /* a national number: it may still carry the dial code (201001234567) or a leading zero */
    var nat = dg;
    if (dg.indexOf(cc.d) === 0) {
      var n3 = dg.slice(cc.d.length);
      if (n3 && fits(cc, n3)) nat = n3;
    }
    nat = trimZero(cc, nat);
    if (fits(cc, nat)) return { level: 'ok', ok: true, nat: nat, intl: '+' + cc.d + nat, cc: cc, msg: '' };
    return { level: 'bad', ok: false, nat: nat, intl: '+' + cc.d + nat, cc: cc, msg: whyBad(cc, nat) };
  }

  /* lenient: used to read a stored number back into (country, national digits) for display only */
  function parseLoose(raw) {
    var s = String(raw || '').trim();
    var dg = s.replace(/\D/g, '');
    if (!dg) return { cc: ccDefault(), national: '' };
    if (s.charAt(0) === '+' || s.slice(0, 2) === '00') {
      if (dg.slice(0, 2) === '00' && s.charAt(0) !== '+') dg = dg.slice(2);
      var c = ccByDial(dg);
      if (c) return { cc: c, national: trimZero(c, dg.slice(c.d.length)) };
      return { cc: ccDefault(), national: dg };
    }
    var d = ccDefault();
    if (dg.indexOf(d.d) === 0 && fits(d, dg.slice(d.d.length))) return { cc: d, national: dg.slice(d.d.length) };
    return { cc: d, national: trimZero(d, dg) };
  }

  var F = {
    ar: { ccs: 'ابحث بالدولة أو المفتاح', ccn: 'مفيش نتيجة', ccl: 'مفتاح الدولة' },
    en: { ccs: 'Search country or code', ccn: 'No results', ccl: 'Country code' }
  };

  function btnHTML(cc) {
    return '<span class="ccf" aria-hidden="true">' + flagOf(cc.i) + '</span>' +
      '<span class="ccd" dir="ltr">+' + cc.d + '</span>' +
      '<svg class="ccv" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">' +
      '<path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M6 9l6 6 6-6"/></svg>';
  }
  function listHTML(q, curIso) {
    var f = F[lang()];
    q = normS(q).replace(/^\+/, '');
    var L = ccList().filter(function (c) {
      return !q || normS(c.ar).indexOf(q) >= 0 || normS(c.en).indexOf(q) >= 0 ||
        c.d.indexOf(q) === 0 || c.i.toLowerCase() === q;
    });
    if (!L.length) return '<li class="ccn">' + f.ccn + '</li>';
    return L.map(function (c) {
      return '<li role="option" tabindex="-1" data-i="' + c.i + '" aria-selected="' + (c.i === curIso) + '">' +
        '<span class="ccf" aria-hidden="true">' + flagOf(c.i) + '</span>' +
        '<span class="ccnm">' + String(ccName(c)).replace(/[&<>"]/g, '') + '</span>' +
        '<span class="ccd" dir="ltr">+' + c.d + '</span></li>';
    }).join('');
  }

  var detIso = null, detDone = false;
  function detect() {
    if (detDone) return Promise.resolve(detIso);
    detDone = true;
    return fetch('/api/country', { cache: 'no-store' }).then(function (r) {
      return r.ok ? r.json() : null;
    }).then(function (j) {
      var m = /\(([A-Z]{2})\)\s*$/.exec(String((j && j.country) || ''));
      if (m) detIso = m[1];
      return detIso;
    }).catch(function () { return null; });
  }

  function mount(id, mirrorSelectId) {
    var el = document.getElementById(id);
    if (!el) return;
    if (el.dataset.pf === '1') { if (mirrorSelectId && el._pf) el._pf.mirror = mirrorSelectId; return; }
    el.dataset.pf = '1';
    el.setAttribute('inputmode', 'tel');
    el.setAttribute('dir', 'ltr');

    /* raw keeps the stored string exactly as it arrived, spaces included: an untouched field
       has to be written back byte for byte, so nothing here may normalise it */
    var st = { raw: String(el.value == null ? '' : el.value), dirty: false, cc: ccDefault() };
    var parsed = parseLoose(st.raw.trim());
    st.cc = parsed.cc;
    el.value = parsed.national;
    el._pf = st;

    var wrap = document.createElement('div');
    wrap.className = 'pf-wrap';
    el.parentNode.insertBefore(wrap, el);
    var row = document.createElement('div');
    row.className = 'ph';
    row.dir = 'ltr';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ccb';
    btn.setAttribute('aria-haspopup', 'listbox');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', F[lang()].ccl);
    btn.innerHTML = btnHTML(st.cc);
    row.appendChild(btn);
    wrap.appendChild(row);
    row.appendChild(el);

    var warn = document.createElement('div');
    warn.className = 'pf-warn';
    warn.setAttribute('role', 'status');
    warn.setAttribute('aria-live', 'polite');
    wrap.appendChild(warn);

    var panel = document.createElement('div');
    panel.className = 'ccp';
    panel.hidden = true;
    panel.dir = lang() === 'ar' ? 'rtl' : 'ltr';
    panel.innerHTML = '<input type="search" class="ccq" autocomplete="off" placeholder="' +
      F[lang()].ccs + '" aria-label="' + F[lang()].ccs + '"><ul role="listbox" class="ccl"></ul>';
    wrap.appendChild(panel);
    var q = panel.querySelector('.ccq'), list = panel.querySelector('.ccl');

    function paintBtn() { btn.innerHTML = btnHTML(st.cc); }
    /* re-read the field and show or clear the warning; never rewrite what the admin typed */
    function check() {
      var a = analyze(st.cc, el.value);
      st.last = a;
      var bad = a.level === 'bad', other = a.level === 'other';
      el.setAttribute('aria-invalid', bad ? 'true' : 'false');
      warn.textContent = (bad || other) ? a.msg : '';
      warn.className = 'pf-warn' + (bad ? ' on' : (other ? ' on other' : ''));
      wrap.classList.toggle('pf-bad', bad);
      wrap.classList.toggle('pf-other', other);
      return a;
    }
    st.check = check;
    /* inside a scrolling panel or modal the list would be cut off at the bottom, so open
       upwards when the field is near the bottom of the screen and there is more room above */
    function place() {
      panel.classList.remove('ccp-up');
      var r = wrap.getBoundingClientRect();
      var vh = window.innerHeight || 800;
      var below = vh - r.bottom, above = r.top;
      if (below < 340 && above > below) panel.classList.add('ccp-up');
      var room = panel.classList.contains('ccp-up') ? above : below;
      panel.style.maxHeight = Math.max(180, Math.min(380, room - 10)) + 'px';
    }
    function open() {
      q.value = '';
      list.innerHTML = listHTML('', st.cc.i);
      panel.hidden = false;
      place();
      btn.setAttribute('aria-expanded', 'true');
      var sel = list.querySelector('[aria-selected=true]');
      if (sel) list.scrollTop = Math.max(0, sel.offsetTop - list.offsetTop - 60);
      setTimeout(function () { try { q.focus({ preventScroll: true }); } catch (e) { q.focus(); } }, 0);
    }
    function close() { panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); }
    st.mirror = mirrorSelectId || null;
    function setCC(iso, byUser) {
      st.cc = ccByIso(iso);
      if (byUser) st.dirty = true;
      paintBtn();
      var mirror = st.mirror ? document.getElementById(st.mirror) : null;
      if (mirror) mirror.value = st.cc.i;
      check();
    }

    btn.addEventListener('click', function () { panel.hidden ? open() : close(); });
    q.addEventListener('input', function () { list.innerHTML = listHTML(q.value, st.cc.i); });
    q.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        var it = list.querySelector('li[data-i]');
        if (it) { setCC(it.dataset.i, true); close(); el.focus(); }
      } else if (e.key === 'Escape') { close(); btn.focus(); }
    });
    list.addEventListener('click', function (e) {
      var it = e.target.closest ? e.target.closest('li[data-i]') : null;
      if (it) { setCC(it.dataset.i, true); close(); el.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (!wrap.isConnected) return;
      if (!panel.hidden && !wrap.contains(e.target)) close();
    });
    el.addEventListener('input', function () {
      st.dirty = true;
      var v = String(el.value || '').trim();
      /* a full international number typed into the box: move the dial code into the button only
         when it is the selected country's own code. A different country's code is left alone
         and reported by check(), so the selected country never changes behind the admin's back. */
      if (v.charAt(0) === '+') {
        var dg = v.replace(/\D/g, '');
        if (dg.indexOf(st.cc.d) === 0) {
          var nat = dg.slice(st.cc.d.length);
          if (nat && fits(st.cc, nat) && nat !== el.value) el.value = nat;
        }
      }
      check();
    });
    el.addEventListener('blur', function () { if (st.dirty) check(); });

    check();
    /* the country the visitor is connecting from, only while the field is still untouched */
    detect().then(function (iso) {
      if (!iso || st.dirty || el.value.trim() || st.raw.trim()) return;
      setCC(iso, false);
    });
  }

  function value(id) {
    var el = document.getElementById(id);
    if (!el) return '';
    var st = el._pf;
    if (!st) return String(el.value || '').trim();
    if (!st.dirty) return st.raw;                    /* untouched: byte for byte what was stored */
    var a = analyze(st.cc, el.value);
    if (a.level === 'empty') return '';
    return a.intl;
  }

  /* what the save paths ask before writing: 'bad' means the number does not validate for the
     selected country, so the admin has to fix it rather than have us invent one */
  function issue(id) {
    var el = document.getElementById(id);
    if (!el) return null;
    var st = el._pf;
    if (!st || !st.dirty) return { level: 'ok', msg: '' };
    var a = analyze(st.cc, el.value);
    return { level: a.level, msg: a.msg };
  }

  window.STEPSY_PHONE = { mount: mount, value: value, issue: issue, analyze: analyze };
})();
