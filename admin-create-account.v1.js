/* STEPSY - creating an account from the admin screen.
 *
 * The admin picks the role, types the name / email / phone (and the level for a student), and the
 * server does the rest: it generates the temporary password, creates the account with the flag that
 * sends the person to the first-sign-in screen, and emails the temporary password.
 *
 * The password is shown here once, with a copy button, because the mail can fail - and then the admin
 * still has to be able to hand it over. Nothing is kept in the page after that.
 *
 * Self-contained on purpose: it injects its own button and its own dialog, so it never touches the
 * admin bundle. Removing the script tag removes the feature.
 */
(function () {
  'use strict';
  if (window.__stepsyCreateAccount) return;
  window.__stepsyCreateAccount = true;

  var BG = '#0b1020', CARD = '#141b33', LINE = '#26314f', TEXT = '#e8ecff', MUTED = '#9fb0d8',
      BLUE = '#4f6bff', GOLD = '#FFD75E', BAD = '#ff6b6b', GOOD = '#43d17c';

  function el(tag, css, html) {
    var n = document.createElement(tag);
    if (css) n.setAttribute('style', css);
    if (html != null) n.innerHTML = html;
    return n;
  }

  var overlay = null;

  function close() {
    if (overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay);
    overlay = null;
  }

  function field(label, id, type, placeholder, extra) {
    return '<label for="' + id + '" style="display:block;margin-bottom:14px">' +
      '<span style="display:block;font-size:13px;color:' + MUTED + ';margin-bottom:6px">' + label + '</span>' +
      '<input id="' + id + '" type="' + type + '" autocomplete="off" placeholder="' + (placeholder || '') + '"' +
      (extra || '') +
      ' style="width:100%;box-sizing:border-box;background:#0f1630;border:1px solid ' + LINE +
      ';border-radius:10px;color:' + TEXT + ';font:inherit;font-size:15px;padding:11px 12px"></label>';
  }

  /* the server builds the temporary password from a fixed alphabet, so it can only ever be letters,
     digits and dashes - but it is still escaped before it joins a markup string, so a future change
     on the server cannot turn it into markup here. */
  function escPw(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function open() {
    close();
    overlay = el('div', 'position:fixed;inset:0;z-index:9999;background:rgba(4,7,18,.72);display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:28px 14px;font-family:Tahoma,system-ui,sans-serif');
    overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });

    var box = el('div', 'width:100%;max-width:460px;background:' + CARD + ';border:1px solid ' + LINE + ';border-radius:16px;padding:22px 20px;color:' + TEXT + ';direction:rtl;text-align:right');
    box.innerHTML =
      '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px">' +
        '<b style="font-size:18px">إنشاء حساب</b>' +
        '<button type="button" id="caX" aria-label="إغلاق" style="background:none;border:0;color:' + MUTED + ';font-size:22px;cursor:pointer;line-height:1">×</button>' +
      '</div>' +
      '<div style="font-size:12px;color:' + MUTED + ';margin-bottom:18px">Create account</div>' +
      '<div id="caForm">' +
        '<label for="caRole" style="display:block;margin-bottom:14px"><span style="display:block;font-size:13px;color:' + MUTED + ';margin-bottom:6px">نوع الحساب</span>' +
        '<select id="caRole" style="width:100%;box-sizing:border-box;background:#0f1630;border:1px solid ' + LINE + ';border-radius:10px;color:' + TEXT + ';font:inherit;font-size:15px;padding:11px 12px">' +
        '<option value="student">طالب</option><option value="teacher">مدرس</option></select></label>' +
        field('الاسم الكامل', 'caName', 'text', 'مثال: أحمد محمد') +
        field('الإيميل', 'caMail', 'email', 'name@example.com', ' dir="ltr" style="width:100%;box-sizing:border-box;background:#0f1630;border:1px solid ' + LINE + ';border-radius:10px;color:' + TEXT + ';font:inherit;font-size:15px;padding:11px 12px"') +
        field('الموبايل (اختياري)', 'caPhone', 'tel', '+20…', ' dir="ltr" style="width:100%;box-sizing:border-box;background:#0f1630;border:1px solid ' + LINE + ';border-radius:10px;color:' + TEXT + ';font:inherit;font-size:15px;padding:11px 12px"') +
        '<label for="caLevel" id="caLevelWrap" style="display:block;margin-bottom:14px"><span style="display:block;font-size:13px;color:' + MUTED + ';margin-bottom:6px">المستوى</span>' +
        '<select id="caLevel" style="width:100%;box-sizing:border-box;background:#0f1630;border:1px solid ' + LINE + ';border-radius:10px;color:' + TEXT + ';font:inherit;font-size:15px;padding:11px 12px">' +
        (function () { var o = ''; for (var i = 1; i <= 12; i++) o += '<option value="' + i + '"' + (i === 1 ? ' selected' : '') + '>المستوى ' + i + '</option>'; return o; })() +
        '</select></label>' +
        '<div id="caErr" style="display:none;color:' + BAD + ';font-size:13px;margin:0 0 12px"></div>' +
        '<button type="button" id="caGo" style="width:100%;background:' + BLUE + ';color:#fff;border:0;border-radius:999px;font:inherit;font-weight:bold;font-size:16px;padding:13px;cursor:pointer">إنشاء الحساب وإرسال الإيميل</button>' +
        '<div style="font-size:12px;color:' + MUTED + ';margin-top:10px;line-height:1.7">الباسورد المؤقت بيتولّد على السيرفر، والطالب لازم يغيّره أول دخول.</div>' +
      '</div>' +
      '<div id="caDone" style="display:none"></div>';
    overlay.appendChild(box);
    document.body.appendChild(overlay);

    var role = box.querySelector('#caRole');
    var levelWrap = box.querySelector('#caLevelWrap');
    role.addEventListener('change', function () {
      levelWrap.style.display = role.value === 'student' ? 'block' : 'none';
    });
    box.querySelector('#caX').addEventListener('click', close);
    box.querySelector('#caGo').addEventListener('click', submit);
    box.querySelector('#caName').focus();
    box.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }

  function err(box, msg) {
    var e = box.querySelector('#caErr');
    e.textContent = msg;
    e.style.display = 'block';
  }

  function submit() {
    var box = overlay.querySelector('div');
    var go = box.querySelector('#caGo');
    var role = box.querySelector('#caRole').value;
    var body = {
      full_name: box.querySelector('#caName').value.trim(),
      email: box.querySelector('#caMail').value.trim(),
      phone: box.querySelector('#caPhone').value.trim(),
      role: role,
      level: role === 'student' ? Number(box.querySelector('#caLevel').value) : null
    };
    box.querySelector('#caErr').style.display = 'none';
    if (body.full_name.length < 2) return err(box, 'اكتب الاسم الكامل.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) return err(box, 'الإيميل مش صحيح.');

    go.disabled = true;
    go.textContent = 'بيتعمل…';
    fetch('/api/welcome', {
      method: 'POST',
      credentials: 'include',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body)
    }).then(function (r) { return r.json().then(function (j) { return { s: r.status, j: j }; }); })
      .then(function (out) {
        var j = out.j || {};
        if (!j.ok) {
          go.disabled = false;
          go.textContent = 'إنشاء الحساب وإرسال الإيميل';
          var why = {
            not_signed_in: 'الجلسة انتهت. اعمل تسجيل دخول تاني.',
            not_allowed: 'مش معاك صلاحية إنشاء الحساب ده.',
            exists: 'الإيميل ده متسجل قبل كده.',
            email: 'الإيميل مش صحيح.',
            name: 'اكتب الاسم الكامل.',
            role: 'نوع الحساب مش صحيح.',
            level: 'المستوى مش صحيح.',
            no_key: 'الإيميل مش متظبط على السيرفر لسه، بس الحساب اتعمل.',
            create_failed: 'السيرفر رفض إنشاء الحساب. جرب تاني.',
            too_many: 'وصلت لحد إنشاء الحسابات في الساعة. استنى شوية وجرب تاني.',
            upstream: 'مشكلة اتصال بالسيرفر. جرب تاني.',
            bad_origin: 'الطلب اترفض: مصدر غير معروف.'
          }[j.error];
          return err(box, why || ('مشكلة: ' + (j.error || out.s)));
        }
        done(box, j, body);
      })
      .catch(function () {
        go.disabled = false;
        go.textContent = 'إنشاء الحساب وإرسال الإيميل';
        err(box, 'مشكلة اتصال بالسيرفر. جرب تاني.');
      });
  }

  function done(box, j, body) {
    var mailLine = j.mail === 'sent'
      ? '<div style="color:' + GOOD + ';font-size:13px;margin-bottom:14px">الإيميل اتبعت لـ ' + body.email + '</div>'
      : j.mail === 'no_key'
        ? '<div style="color:' + GOLD + ';font-size:13px;margin-bottom:14px">الحساب اتعمل، بس إعداد الإيميل على السيرفر لسه ناقص — ابعت الباسورد بنفسك.</div>'
        : '<div style="color:' + BAD + ';font-size:13px;margin-bottom:14px">الحساب اتعمل، والإيميل فشل — ابعت الباسورد بنفسك.</div>';

    box.querySelector('#caForm').style.display = 'none';
    var d = box.querySelector('#caDone');
    d.style.display = 'block';
    d.innerHTML = mailLine +
      '<div style="font-size:13px;color:' + MUTED + ';margin-bottom:6px">الباسورد المؤقت — هيظهر مرة واحدة بس</div>' +
      '<div id="caPw" style="direction:ltr;text-align:center;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:17px;letter-spacing:.5px;color:' + GOLD + ';background:#0f1630;border:1px solid ' + LINE + ';border-radius:10px;padding:14px 10px;margin-bottom:12px;word-break:break-all">' + escPw(j.temp_password) + '</div>' +
      '<div style="display:flex;gap:10px">' +
        '<button type="button" id="caCopy" style="flex:1;background:' + BLUE + ';color:#fff;border:0;border-radius:999px;font:inherit;font-weight:bold;padding:12px;cursor:pointer">انسخ الباسورد</button>' +
        '<button type="button" id="caAgain" style="flex:1;background:transparent;color:' + TEXT + ';border:1px solid ' + LINE + ';border-radius:999px;font:inherit;padding:12px;cursor:pointer">حساب تاني</button>' +
      '</div>' +
      '<div style="font-size:12px;color:' + MUTED + ';margin-top:12px;line-height:1.7">' + body.email + ' — ' + (body.role === 'teacher' ? 'مدرس' : 'طالب') + '</div>';

    d.querySelector('#caCopy').addEventListener('click', function () {
      var b = d.querySelector('#caCopy');
      var txt = j.temp_password;
      var ok = function () { b.textContent = 'اتنسخ ✓'; setTimeout(function () { b.textContent = 'انسخ الباسورد'; }, 1800); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(ok, function () { fallbackCopy(txt, ok); });
      } else fallbackCopy(txt, ok);
    });
    d.querySelector('#caAgain').addEventListener('click', function () { close(); open(); });
  }

  function fallbackCopy(txt, ok) {
    var a = document.createElement('textarea');
    a.value = txt;
    a.setAttribute('style', 'position:fixed;top:-1000px');
    document.body.appendChild(a);
    a.select();
    try { document.execCommand('copy'); ok(); } catch (e) {}
    document.body.removeChild(a);
  }

  /* No session, no button. The gate screen is public, and a control that only works for a signed-in
     admin has no business sitting on it: it advertises an admin capability to every visitor and
     ends in «not_signed_in» when they try it. The button comes back as soon as a session exists. */
  function hasToken() {
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i) || '';
        if (!/-auth-token(\.\d+)?$/.test(k)) continue;
        var v = localStorage.getItem(k);
        if (v && v !== 'null' && v.length > 10) return true;
      }
    } catch (e) {}
    return false;
  }

  function place() {
    if (document.getElementById('caBtn')) return true;
    if (!hasToken()) return false;
    var host = document.querySelector('.nav-in') || document.querySelector('header .wrap') || document.querySelector('header');
    if (!host) return false;
    var b = document.createElement('button');
    b.type = 'button';
    b.id = 'caBtn';
    b.textContent = 'إنشاء حساب +';
    b.setAttribute('style', 'background:' + BLUE + ';color:#fff;border:0;border-radius:999px;font:inherit;font-size:13px;font-weight:bold;padding:9px 16px;cursor:pointer;margin-inline-start:8px;white-space:nowrap');
    b.addEventListener('click', open);
    host.appendChild(b);
    return true;
  }

  /* the admin app repaints its header as it loads, so a single attempt can land before the header
     exists or get wiped by the next repaint. Put the button back whenever it is missing. */
  function boot() {
    place();
    try {
      new MutationObserver(function () {
        if (!document.getElementById('caBtn')) place();
      }).observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
    setInterval(function () {
      if (!document.getElementById('caBtn')) place();
    }, 1200);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
