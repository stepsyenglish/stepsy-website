/* STEPSY chat page.
   Everything is decided in the database: this file only renders, and calls the chat
   functions with the signed-in user's own token. If the chat's switch is off every call
   comes back refused and the page says so instead of pretending.
   ?demo=1 renders the same interface on fixtures, with no network at all, so the design
   can be reviewed before the switch is turned on. */
(function () {
  'use strict';

  var REF = 'gragwxrldlovyncaawye';
  var API = 'https://' + REF + '.supabase.co';
  var KEY = window.STEPSY_CHAT_ANON_KEY || '';
  var DEMO = /[?&]demo=1\b/.test(location.search);
  var POLL_MS = 20000;           /* fallback only: the real value comes from chat_settings.poll_seconds */
  var MAX_PREVIEW_FETCH = 8;     /* previews are read per thread, so cap the work */

  var el = function (id) { return document.getElementById(id); };
  var state = {
    threads: [], current: null, rows: [], pending: [], myId: null,
    poll: null, previewCache: {}, loading: false, atBottom: true, tmpSeq: 0, peerName: 'المحادثة',
    attach: null
  };

  /* ---------- token ---------- */
  function token() {
    try {
      var raw = localStorage.getItem('sb-' + REF + '-auth-token');
      if (!raw) return null;
      var v = JSON.parse(raw);
      return v.access_token || (v.currentSession && v.currentSession.access_token) || null;
    } catch (e) { return null; }
  }
  function myIdFrom(t) {
    try {
      var p = t.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      return JSON.parse(decodeURIComponent(escape(atob(p)))).sub || null;
    } catch (e) { return null; }
  }

  /* ---------- rpc ---------- */
  function rpc(fn, args) {
    var t = token();
    if (!t) return Promise.reject(mkErr('signin'));
    return fetch(API + '/rest/v1/rpc/' + fn, {
      method: 'POST',
      headers: { apikey: KEY, Authorization: 'Bearer ' + t, 'Content-Type': 'application/json' },
      body: JSON.stringify(args || {})
    }).then(function (r) {
      return r.text().then(function (text) {
        var body = null;
        try { body = text ? JSON.parse(text) : null; } catch (e) { body = text; }
        if (!r.ok) {
          var msg = (body && (body.message || body.hint)) || 'الطلب اترفض';
          throw mkErr(/not enabled/i.test(msg) ? 'closed' : 'rpc', msg, r.status);
        }
        return body;
      });
    });
  }
  function mkErr(kind, msg, status) {
    var e = new Error(msg || kind); e.kind = kind; e.status = status; return e;
  }
  function human(e) {
    if (!e) return 'حصلت مشكلة';
    if (e.kind === 'signin') return 'لازم تسجل دخول الأول.';
    if (e.kind === 'closed') return 'الشات لسه مقفول.';
    if (e.status === 401) return 'انتهت الجلسة، سجّل دخول تاني.';
    return e.message || 'حصلت مشكلة';
  }

  /* ---------- demo fixtures (no network) ---------- */
  var DEMO_DATA = (function () {
    var now = Date.now();
    var t1 = 'demo-thread-teacher', t2 = 'demo-thread-admin';
    return {
      me: 'demo-me',
      threads: [
        { thread_id: t1, kind: 'student_teacher', status: 'open', last_message_at: new Date(now - 4 * 60000).toISOString(), unread: 2, peer_name: 'مدرس ١' },
        { thread_id: t2, kind: 'student_admin', status: 'open', last_message_at: new Date(now - 26 * 3600000).toISOString(), unread: 0 }
      ],
      messages: {
        'demo-thread-teacher': [
          { id: 'd1', sender_id: 'demo-teacher', body: 'أهلاً يا مصطفى 👋', created_at: new Date(now - 27 * 3600000).toISOString() },
          { id: 'd2', sender_id: 'demo-me', body: 'أهلاً يا مستر', created_at: new Date(now - 27 * 3600000 + 120000).toISOString() },
          { id: 'd3', sender_id: 'demo-teacher', body: 'واجب الدرس الرابع اتبعت؟', created_at: new Date(now - 12 * 60000).toISOString() },
          { id: 'd4', sender_id: 'demo-me', body: 'لسه، هبعته بالليل إن شاء الله', created_at: new Date(now - 9 * 60000).toISOString() },
          { id: 'd5', sender_id: 'demo-teacher', body: 'تمام، مستنيه.\nولو فيه أي سؤال قولي.', created_at: new Date(now - 4 * 60000).toISOString() }
        ],
        'demo-thread-admin': [
          { id: 'd6', sender_id: 'demo-admin', body: 'تم تجديد اشتراكك لشهر ديسمبر. بالتوفيق 🌟', created_at: new Date(now - 26 * 3600000).toISOString() }
        ]
      }
    };
  })();

  function demoRpc(fn, args) {
    var D = DEMO_DATA;
    return new Promise(function (resolve) {
      setTimeout(function () {
        if (fn === 'chat_inbox') return resolve(D.threads.map(function (t) { return Object.assign({}, t); }));
        if (fn === 'chat_inbox_v2') return resolve(D.threads.map(function (t) {
          var msgs = D.messages[t.thread_id] || [];
          var last = msgs[msgs.length - 1];
          return { thread_id: t.thread_id, kind: t.kind, status: t.status, last_message_at: t.last_message_at,
                   unread: t.unread, last_body: last ? last.body : null, last_sender_id: last ? last.sender_id : null,
                   peer_name: t.peer_name || null, peer_role: t.peer_role || null };
        }));
        if (fn === 'chat_thread_read') return resolve((D.messages[args.p_thread] || []).map(function (m) { return Object.assign({}, m); }));
        if (fn === 'chat_mark_read') return resolve(null);
        if (fn === 'chat_oversight_banner') return resolve(null);
        if (fn === 'chat_send') {
          var id = 'demo-new-' + (++state.tmpSeq);
          (D.messages[args.p_thread] = D.messages[args.p_thread] || []).push({
            id: id, sender_id: D.me, body: args.p_body, created_at: new Date().toISOString()
          });
          return resolve(id);
        }
        resolve(null);
      }, fn === 'chat_send' ? 550 : 220);
    });
  }
  var call = DEMO ? demoRpc : rpc;

  /* ---------- formatting ---------- */
  var AR_TIME = { hour: '2-digit', minute: '2-digit' };
  function timeOf(iso) {
    try { return new Date(iso).toLocaleTimeString('ar-EG', AR_TIME); } catch (e) { return ''; }
  }
  function dayKey(iso) { var d = new Date(iso); return d.getFullYear() + '-' + d.getMonth() + '-' + d.getDate(); }
  function dayLabel(iso) {
    var d = new Date(iso), n = new Date();
    var same = function (a, b) { return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate(); };
    if (same(d, n)) return 'اليوم';
    var y = new Date(n.getTime() - 86400000);
    if (same(d, y)) return 'أمس';
    try { return d.toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long' }); } catch (e) { return ''; }
  }
  function rowTime(iso) {
    if (!iso) return '';
    var d = new Date(iso), n = new Date();
    if (dayKey(iso) === dayKey(n.toISOString())) return timeOf(iso);
    var y = new Date(n.getTime() - 86400000);
    if (dayKey(iso) === dayKey(y.toISOString())) return 'أمس';
    try { return d.toLocaleDateString('ar-EG', { day: 'numeric', month: 'numeric' }); } catch (e) { return ''; }
  }
  function peerOf(kind, role) {
    /* a student_teacher thread is read from both ends: the student sees the teacher, the
       teacher sees the student (2026-12-13) */
    if (kind === 'student_teacher' && role === 'student') return { name: 'الطالب', initial: 'ط', sub: 'محادثة مع الطالب' };
    if (kind === 'student_teacher') return { name: 'المدرس', initial: 'م', sub: 'محادثة مع المدرس' };
    if (kind === 'teacher_admin') return { name: 'الإدارة', initial: 'إ', sub: 'محادثة مع الإدارة' };
    return { name: 'الإدارة', initial: 'إ', sub: 'محادثة مع الإدارة' };
  }
  function isTouch() { return window.matchMedia('(pointer: coarse)').matches; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }

  /* ---------- notice / toast ---------- */
  var noticeTimer = null;
  function notice(msg) {
    var n = el('notice');
    if (!msg) { n.hidden = true; n.textContent = ''; return; }
    n.textContent = msg; n.hidden = false;
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(function () { if (n.textContent === msg) { n.hidden = true; } }, 6000);
  }

  /* ---------- thread state ----------
     A thread can be paused by its assigned teacher (chat_stop) and reopened by oversight
     (chat_resume). The server already refuses a send on a thread that is not open; the page has
     to say so before someone types into a box that cannot work, instead of failing after send. */
  function threadStatus(id) {
    var t = state.threads.filter(function (x) { return x.thread_id === id; })[0];
    return t ? String(t.status || 'open') : 'open';
  }
  function applyThreadState(id) {
    var st = threadStatus(id);
    var closed = st !== 'open';
    var comp = el('composer');
    if (comp) comp.hidden = closed;
    var n = el('notice');
    if (closed && n) {
      clearTimeout(noticeTimer);
      n.textContent = 'المحادثة مقفولة، مش هينفع تبعت رسائل جديدة.';
      n.hidden = false;
    }
    return closed;
  }

  /* ---------- list ---------- */
  function skeleton(on) { el('list-skeleton').hidden = !on; }

  function isMissingFn(e) {
    return !!e && (e.status === 404 || /could not find the function|does not exist|schema cache/i.test(String(e.message || '')));
  }

  /* An empty inbox is ambiguous: the switch may be off, or there may simply be no thread
     yet, and the inbox function returns no rows in both cases. Ask one gated read of a
     sentinel thread: switch off answers "not enabled", switch on answers with an ordinary
     participant refusal. Nothing is written either way. */
  var SENTINEL = '00000000-0000-0000-0000-000000000000';
  function showClosedIfOff() {
    return call('chat_thread_read', { p_thread: SENTINEL, p_mode: 'participant', p_reason: null })
      .then(function () { return false; })
      .catch(function (e) {
        if (!e || e.kind !== 'closed') return false;
        el('list-empty').hidden = true;
        var box = el('list-error');
        box.hidden = false;
        box.textContent = 'الشات لسه مقفول.';
        return true;
      });
  }

  function loadInbox(opts) {
    if (state.loading) return Promise.resolve();
    state.loading = true;
    skeleton(true);
    el('list-error').hidden = true;
    return call('chat_inbox_v2', {}).then(function (rows) {
      state.threads = (rows || []).map(function (t) {
        var text = t.last_body ? (t.last_sender_id === state.myId ? 'أنت: ' + t.last_body : t.last_body) : '';
        return {
          thread_id: t.thread_id, kind: t.kind, status: t.status, last_message_at: t.last_message_at,
          unread: t.unread, peer_name: t.peer_name || null, peer_role: t.peer_role || null,
          preview: String(text || '').replace(/\s+/g, ' ').slice(0, 90)
        };
      });
      el('list-empty').hidden = state.threads.length > 0;
      renderList();
      skeleton(false);
      state.loading = false;
      if (!state.threads.length) return showClosedIfOff();
    }).catch(function (e) {
      if (isMissingFn(e)) { state.loading = false; return legacyInbox(opts); }
      return inboxFailed(e, opts);
    });
  }

  function legacyInbox(opts) {
    return call('chat_inbox', {}).then(function (rows) {
      state.threads = (rows || []).slice();
      el('list-empty').hidden = state.threads.length > 0;
      renderList();
      skeleton(false);
      state.loading = false;
      if (!state.threads.length) return showClosedIfOff();
      return loadPreviews();
    }).catch(function (e) {
      skeleton(false); state.loading = false;
      state.threads = [];
      el('threads').innerHTML = '';
      el('list-empty').hidden = true;
      var box = el('list-error');
      box.hidden = false;
      if (e.kind === 'signin' || e.status === 401) {
        box.innerHTML = 'لازم تسجل دخول الأول. <a href="/login">تسجيل الدخول</a>';
      } else if (e.kind === 'closed') {
        box.textContent = 'الشات لسه مقفول.';
      } else {
        box.textContent = human(e);
      }
      if (opts && opts.pull) el('pull').classList.remove('on');
    });
  }

  function inboxFailed(e, opts) {
    state.threads = [];
    el('threads').innerHTML = '';
    el('list-empty').hidden = true;
    skeleton(false); state.loading = false;
    var box = el('list-error');
    box.hidden = false;
    if (e.kind === 'signin' || e.status === 401) {
      box.innerHTML = 'لازم تسجل دخول الأول. <a href="/login">تسجيل الدخول</a>';
    } else if (e.kind === 'closed') {
      box.textContent = 'الشات لسه مقفول.';
    } else {
      box.textContent = human(e);
    }
    if (opts && opts.pull) el('pull').classList.remove('on');
  }

  function loadPreviews() {
    var list = state.threads.slice(0, MAX_PREVIEW_FETCH);
    return Promise.all(list.map(function (t) {
      var cached = state.previewCache[t.thread_id];
      if (cached && cached.at === t.last_message_at) { t.preview = cached.text; return null; }
      return call('chat_thread_read', { p_thread: t.thread_id, p_mode: 'participant', p_reason: null })
        .then(function (rows) {
          var visible = (rows || []).filter(function (m) { return !m.denied; });
          var last = visible[visible.length - 1];
          var text = last ? (last.sender_id === state.myId ? 'أنت: ' + last.body : last.body) : '';
          t.preview = String(text || '').replace(/\s+/g, ' ').slice(0, 90);
          state.previewCache[t.thread_id] = { at: t.last_message_at, text: t.preview };
        })
        .catch(function () { t.preview = t.preview || ''; });
    })).then(function () { renderList(); });
  }

  function renderList() {
    var ul = el('threads');
    ul.innerHTML = '';
    state.threads.forEach(function (t) {
      var peer = peerOf(t.kind, t.peer_role);
      var label = t.peer_name || peer.name;
      var li = document.createElement('li');
      li.dataset.id = t.thread_id;
      li.setAttribute('role', 'option');
      li.setAttribute('aria-selected', String(state.current === t.thread_id));
      li.innerHTML =
        '<span class="avatar" aria-hidden="true">' + esc(peer.initial) + '</span>' +
        '<div class="row-main">' +
          '<div class="row-top"><span class="row-title">' + esc(label) + '</span></div>' +
          '<div class="row-preview">' + esc(t.preview || 'ابدأ المحادثة') + '</div>' +
        '</div>' +
        '<div class="row-meta">' +
          '<span class="row-time">' + esc(rowTime(t.last_message_at)) + '</span>' +
          '<span class="badge">' + (Number(t.unread) > 0 ? esc(t.unread) : '') + '</span>' +
        '</div>';
      li.addEventListener('click', function () { openThread(t.thread_id); });
      ul.appendChild(li);
    });
  }

  /* ---------- thread ---------- */
  function openThread(id) {
    var t = state.threads.filter(function (x) { return x.thread_id === id; })[0] || { thread_id: id, kind: 'student_admin' };
    state.current = id;
    state.rows = []; state.pending = [];
    var peer = peerOf(t.kind, t.peer_role);
    state.peerName = t.peer_name || peer.name;
    el('peer-name').textContent = state.peerName;
    el('peer-sub').textContent = peer.sub;
    var av = el('peer-avatar');
    av.textContent = String(state.peerName || '').trim().charAt(0) || peer.initial;
    av.hidden = false;
    el('banner').hidden = true;
    el('thread-empty').hidden = true;
    el('messages').innerHTML = '';
    el('messages').hidden = false;
    el('composer').hidden = false;
    el('notice').hidden = true;
    applyThreadState(state.current);
    document.getElementById('app').classList.add('open');
    renderList();
    refreshThread(true);
    loadPoll();
    startPoll();
    if (!isTouch()) el('body').focus();
  }

  function closeThread() {
    state.current = null;
    stopPoll();
    document.getElementById('app').classList.remove('open');
    el('messages').hidden = true;
    el('composer').hidden = true;
    el('thread-empty').hidden = false;
    el('peer-name').textContent = 'المحادثة';
    el('peer-sub').textContent = '';
    var av = el('peer-avatar');
    av.hidden = true; av.textContent = '';
    renderList();
  }

  function refreshThread(first) {
    var id = state.current;
    if (!id) return Promise.resolve();
    return call('chat_thread_read', { p_thread: id, p_mode: 'participant', p_reason: null })
      .then(function (rows) {
        if (state.current !== id) return;
        state.rows = (rows || []).filter(function (m) { return !m.denied; });
        /* drop optimistic copies the server has already returned */
        var ids = {};
        state.rows.forEach(function (m) { ids[m.id] = 1; });
        state.pending = state.pending.filter(function (p) { return !(p.realId && ids[p.realId]); });
        var grew = state.rows.length > (state.lastCount || 0);
        state.lastCount = state.rows.length;
        renderMessages(first);
        if (first || grew) call('chat_mark_read', { p_thread: id }).catch(function () {});
        state.threads.forEach(function (t) { if (t.thread_id === id) t.unread = 0; });
        renderList();
        if (!applyThreadState(id)) notice('');
      })
      .catch(function (e) {
        if (e.kind === 'closed') notice('الشات لسه مقفول.');
        else notice(human(e));
        if (e.status === 401) stopPoll();
      });
  }

  function renderMessages(scrollToEnd) {
    var box = el('messages');
    var wasAtBottom = state.atBottom;
    box.innerHTML = '';
    var all = state.rows.concat(state.pending.map(function (p) {
      return { id: p.tmpId, sender_id: state.myId, body: p.body, created_at: p.created_at, state: p.state, tmp: p };
    }));
    all.sort(function (a, b) { return new Date(a.created_at) - new Date(b.created_at); });
    var lastDay = null, prevSender = null;
    all.forEach(function (m) {
      var dk = dayKey(m.created_at);
      if (dk !== lastDay) {
        var d = document.createElement('div');
        d.className = 'day';
        d.textContent = dayLabel(m.created_at);
        box.appendChild(d);
        lastDay = dk;
      }
      var mine = m.sender_id === state.myId;
      var b = document.createElement('div');
      b.className = 'msg ' + (mine ? 'mine' : 'theirs') + (m.state === 'sending' ? ' pending' : '') + (m.state === 'failed' ? ' failed' : '');
      var html = '';
      if (!mine && prevSender !== m.sender_id) html += '<span class="who">' + esc(state.peerName) + '</span>';
      html += '<span class="text">' + esc(m.body) + '</span>';
      if (m.attachment_purged) html += '<span class="purged">الملف غير متاح</span>';
      else if (m.attachment_path || m.attachment) html += '<span class="imgchip" data-msg="' + esc(m.id) + '">📷 صورة</span>';
      html += '<span class="stamp">' + esc(timeOf(m.created_at));
      if (mine) {
        html += '<span class="state">' + (m.state === 'failed' ? 'فشل الإرسال، اضغط للإعادة' : m.state === 'sending' ? 'بيتابع' : 'تم') + '</span>';
      }
      html += '</span>';
      b.innerHTML = html;
      prevSender = m.sender_id;
      if (m.state === 'failed' && m.tmp) {
        b.title = 'اضغط لإعادة الإرسال';
        b.addEventListener('click', function () { retry(m.tmp); });
      }
      box.appendChild(b);
    });
    if (scrollToEnd || wasAtBottom) scrollEnd();
    else el('new-pill').hidden = false;
  }

  function scrollEnd() {
    var box = el('messages');
    box.scrollTop = box.scrollHeight;
    state.atBottom = true;
    el('new-pill').hidden = true;
  }

  /* ---------- attachments ---------- */
  var MAX_BYTES = 5242880;
  var OK_TYPES = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };

  function pickAttachment(file) {
    if (!file) return;
    if (!OK_TYPES[file.type]) { notice('الصور بس: JPG أو PNG أو WebP.'); return; }
    if (file.size > MAX_BYTES) { notice('الصورة أكبر من ٥ ميجا.'); return; }
    var url = URL.createObjectURL(file);
    var img = new Image();
    img.onload = function () {
      state.attach = { file: file, url: url, width: img.naturalWidth, bytes: file.size, mime: file.type };
      el('attach-thumb').src = url;
      el('attach-name').textContent = file.name + ' · ' + Math.round(file.size / 1024) + 'ك.ب';
      el('attach-strip').hidden = false;
      el('send').disabled = false;
    };
    img.onerror = function () { notice('مش قادر أقرا الصورة دي.'); };
    img.src = url;
  }

  function clearAttachment() {
    if (state.attach && state.attach.url) URL.revokeObjectURL(state.attach.url);
    state.attach = null;
    el('attach-strip').hidden = true;
    el('attach-thumb').removeAttribute('src');
    el('attach-input').value = '';
  }

  function uploadAttachment(messageId, att, threadId) {
    var ext = OK_TYPES[att.mime];
    var path = threadId + '/' + messageId + '.' + ext;
    var t = token();
    if (!t) return Promise.reject(mkErr('signin'));
    return fetch(API + '/storage/v1/object/chat/' + path, {
      method: 'POST',
      headers: { apikey: KEY, Authorization: 'Bearer ' + t, 'Content-Type': att.mime, 'x-upsert': 'false' },
      body: att.file
    }).then(function (r) {
      if (!r.ok) return r.text().then(function (txt) {
        throw mkErr(/row-level security|policy|unauthorized|jwt/i.test(txt) ? 'storage' : 'rpc', txt, r.status);
      });
      return rpc('chat_attach_image', { p_message: messageId, p_path: path, p_mime: att.mime, p_bytes: att.bytes, p_width: att.width });
    });
  }

  function openAttachment(messageId) {
    call('chat_attachment_access', { p_message: messageId }).then(function (r) {
      if (!r || r.status !== 'allowed' || !r.path) { notice('الصورة مش متاحة.'); return; }
      var t = token();
      return fetch(API + '/storage/v1/object/sign/chat/' + r.path, {
        method: 'POST',
        headers: { apikey: KEY, Authorization: 'Bearer ' + t, 'Content-Type': 'application/json' },
        body: JSON.stringify({ expiresIn: 300 })
      }).then(function (res) { return res.json(); })
        .then(function (j) { if (j && j.signedURL) window.open(API + '/storage/v1' + j.signedURL, '_blank'); else notice('مش قادر أفتح الصورة.'); });
    }).catch(function (e) { notice(human(e)); });
  }

  /* ---------- send (optimistic) ---------- */
  function send(text) {
    var att = state.attach;
    var body = String(text || '').trim();
    if (!body && !att) return;
    if (!state.current) return;
    if (!body) body = '📷 صورة';
    var tmp = { tmpId: 'tmp-' + (++state.tmpSeq), body: body, created_at: new Date().toISOString(), state: 'sending', realId: null };
    state.pending.push(tmp);
    renderMessages(true);
    el('body').value = '';
    autoGrow();
    el('send').disabled = true;
    clearAttachment();
    deliver(tmp, att);
  }

  function deliver(tmp, att) {
    var id = state.current;
    call('chat_send', { p_thread: id, p_body: tmp.body }).then(function (realId) {
      tmp.state = 'sent';
      tmp.realId = realId;
      if (att) {
        tmp.attachment = true;
        uploadAttachment(realId, att, id).catch(function (e) {
          if (e.kind === 'storage' || e.status === 403 || e.status === 401) notice('الرسالة وصلت، لكن المرفقات لسه مش مفعّلة على السيرفر.');
          else notice('الرسالة وصلت، والصورة مش اترفعت: ' + human(e));
        });
      }
      if (state.current === id) { renderMessages(); }
      var t = state.threads.filter(function (x) { return x.thread_id === id; })[0];
      if (t) {
        t.last_message_at = new Date().toISOString();
        t.preview = 'أنت: ' + tmp.body;
        t.unread = 0;
        state.previewCache[id] = { at: t.last_message_at, text: t.preview };
        state.threads.sort(function (a, b) { return new Date(b.last_message_at || 0) - new Date(a.last_message_at || 0); });
        renderList();
      }
    }).catch(function (e) {
      tmp.state = 'failed';
      if (state.current === id) renderMessages();
      if (e && /cannot send in this thread/i.test(String(e.message || ''))) {
        state.threads.forEach(function (t) { if (t.thread_id === id) t.status = 'archived'; });
        applyThreadState(id);
        return;
      }
      notice(e.kind === 'closed' ? 'الشات لسه مقفول.' : human(e));
    }).then(function () {
      el('send').disabled = !el('body').value.trim();
    });
  }

  function retry(tmp) {
    if (!tmp || tmp.state !== 'failed') return;
    tmp.state = 'sending';
    renderMessages();
    deliver(tmp);
  }

  /* ---------- polling ---------- */
  /* the refresh interval is a setting, not a constant: read it once per session and restart the
     timer if it changed, so turning the number in the settings screen actually moves the page */
  var POLL_LOADED = false;
  function loadPoll() {
    if (POLL_LOADED) return;
    POLL_LOADED = true;
    var t = token(); if (!t) return;
    fetch(API + '/rest/v1/chat_settings?select=poll_seconds&limit=1', {
      headers: { apikey: KEY, Authorization: 'Bearer ' + t }
    }).then(function (r) { return r.ok ? r.json() : null; }).then(function (rows) {
      var v = rows && rows[0] && Number(rows[0].poll_seconds);
      if (!v || v < 5 || v > 300) return;
      var ms = v * 1000;
      if (ms !== POLL_MS) { POLL_MS = ms; if (state.current) startPoll(); }
    }).catch(function () {});
  }
  function startPoll() {
    stopPoll();
    state.poll = setInterval(function () {
      if (document.visibilityState !== 'visible' || !state.current) return;
      refreshThread(false);
    }, POLL_MS);
  }
  function stopPoll() { if (state.poll) { clearInterval(state.poll); state.poll = null; } }

  /* ---------- pull to refresh ---------- */
  function wirePull(pane) {
    var startY = null, pulling = false, box = el('pull'), label = el('pull-label');
    var THRESH = 64;
    function scrollTop() {
      var list = el('threads');
      return state.current ? el('messages').scrollTop : list.scrollTop;
    }
    pane.addEventListener('touchstart', function (ev) {
      if (scrollTop() > 0) { startY = null; return; }
      startY = ev.touches[0].clientY; pulling = false;
    }, { passive: true });
    pane.addEventListener('touchmove', function (ev) {
      if (startY == null) return;
      var dy = ev.touches[0].clientY - startY;
      if (dy <= 0) { box.classList.remove('on'); return; }
      pulling = true;
      box.classList.add('on');
      label.textContent = dy > THRESH ? 'سيب للتحديث' : 'اسحب للتحديث';
    }, { passive: true });
    pane.addEventListener('touchend', function () {
      if (!pulling) { startY = null; return; }
      var open = box.classList.contains('on') && label.textContent === 'سيب للتحديث';
      startY = null; pulling = false;
      if (!open) { box.classList.remove('on'); return; }
      label.textContent = 'بيتحدث…';
      var done = function () { box.classList.remove('on'); label.textContent = 'اسحب للتحديث'; };
      if (state.current) refreshThread(false).then(done, done);
      else loadInbox({ pull: true }).then(done, done);
    });
  }

  /* ---------- composer ---------- */
  function autoGrow() {
    var t = el('body');
    t.style.height = 'auto';
    t.style.height = Math.min(t.scrollHeight, 120) + 'px';
  }

  function wire() {
    el('composer').addEventListener('submit', function (ev) {
      ev.preventDefault();
      send(el('body').value);
    });
    el('body').addEventListener('input', function () {
      autoGrow();
      el('send').disabled = !el('body').value.trim();
    });
    el('body').addEventListener('keydown', function (ev) {
      var desktop = window.matchMedia('(min-width: 761px)').matches;
      if (ev.key === 'Enter' && !ev.shiftKey && desktop) { ev.preventDefault(); send(el('body').value); }
    });
    el('back').addEventListener('click', closeThread);
    el('refresh').addEventListener('click', function () {
      if (state.current) refreshThread(false); else loadInbox();
    });
    el('messages').addEventListener('scroll', function () {
      var box = el('messages');
      state.atBottom = box.scrollHeight - box.scrollTop - box.clientHeight < 80;
      if (state.atBottom) el('new-pill').hidden = true;
    });
    el('new-pill').addEventListener('click', scrollEnd);
    el('messages').addEventListener('click', function (ev) {
      var chip = ev.target.closest && ev.target.closest('.imgchip');
      if (chip && chip.dataset.msg) openAttachment(chip.dataset.msg);
    });
    el('attach-btn').addEventListener('click', function () { el('attach-input').click(); });
    el('attach-input').addEventListener('change', function (ev) { pickAttachment(ev.target.files && ev.target.files[0]); });
    el('attach-clear').addEventListener('click', clearAttachment);
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible' && state.current) refreshThread(false);
    });
    wirePull(el('list-pane'));
    wirePull(el('thread-pane'));
  }

  /* ---------- boot ---------- */
  function boot() {
    if (DEMO) {
      el('demo-chip').hidden = false;
      state.myId = DEMO_DATA.me;
      document.title = 'المحادثات — عرض تجريبي';
    } else {
      var t = token();
      state.myId = t ? myIdFrom(t) : null;
    }
    wire();
    el('send').disabled = true;
    if (!DEMO && !token()) {
      var box = el('list-error');
      box.hidden = false;
      box.innerHTML = 'لازم تسجل دخول الأول. <a href="/login">تسجيل الدخول</a>';
      el('list-empty').hidden = true;
      return;
    }
    loadInbox();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
