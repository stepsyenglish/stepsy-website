/* A "Chat" tab in the student and teacher portal bars.
   The bar is built by the portal bundle, so this adds one button in front of the last tab
   (account) instead of touching that bundle. The label follows the width - "شات" on a phone,
   "المحادثات" from 560px up - and the icon is a speech bubble, deliberately different from the
   round assistant bubble that floats at the bottom of the site. */
(function () {
  'use strict';
  var UNREAD = 2; /* until the chat's unread count has a server call, the badge shows the fixture */

  function lang() {
    try { return document.documentElement.lang === 'en' ? 'en' : 'ar'; } catch (e) { return 'ar'; }
  }
  function label() {
    var en = lang() === 'en';
    var narrow = window.innerWidth < 560;
    if (en) return narrow ? 'Chat' : 'Conversations';
    return narrow ? 'شات' : 'المحادثات';
  }
  function icon() {
    return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 11h7M8.5 14.5h4.5"/></svg>';
  }

  function bar() {
    var navs = document.querySelectorAll('main nav, .pt-main nav, nav[aria-label]');
    for (var i = 0; i < navs.length; i++) {
      var n = navs[i];
      if (n.closest('.mn-drawer') || n.closest('header')) continue;
      if (n.querySelectorAll('button').length >= 3) return n;
    }
    return null;
  }

  function build() {
    var n = bar();
    if (!n || n.querySelector('#ptChatTab')) return false;
    var btns = n.querySelectorAll('button');
    var last = btns[btns.length - 1];
    var a = document.createElement('a');
    a.id = 'ptChatTab';
    a.href = '/chat';
    a.className = last ? last.className : '';
    a.setAttribute('role', 'button');
    a.style.cssText = 'display:inline-flex;align-items:center;gap:8px;text-decoration:none;position:relative;min-height:44px';
    a.innerHTML = icon() + '<span class="pt-chat-lbl">' + label() + '</span>' +
      (UNREAD ? '<i class="pt-chat-badge" aria-label="' + UNREAD + ' رسايل جديدة">' + UNREAD + '</i>' : '');
    if (last && last.parentNode) last.parentNode.insertBefore(a, last);
    else n.appendChild(a);
    var st = document.createElement('style');
    st.textContent = '.pt-chat-badge{position:absolute;top:2px;inset-inline-start:2px;min-width:17px;height:17px;border-radius:999px;' +
      'background:#E2564A;color:#fff;font-size:11px;font-weight:800;display:grid;place-items:center;padding:0 4px;line-height:1}';
    document.head.appendChild(st);
    return true;
  }

  function relabel() {
    var s = document.querySelector('#ptChatTab .pt-chat-lbl');
    if (s) s.textContent = label();
  }

  var tries = 0;
  var iv = setInterval(function () {
    if (build() || ++tries > 60) clearInterval(iv);
  }, 250);
  window.addEventListener('resize', relabel);
  document.addEventListener('DOMContentLoaded', function () { setTimeout(build, 400); });
})();
