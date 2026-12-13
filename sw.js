/* STEPSY service worker — safe cache only.
   Never caches: anything under /api/ (Pages Functions), any non-GET request,
   cross-origin requests (Supabase, Google Fonts, the assistant widget),
   and the auth/portal pages (/login, /admin, /student, /teacher, /verify, /reset, /join). */
const VERSION = 'stepsy-pwa-v1';
const SHELL = ['/', '/learn-english-online', '/policy', '/legal', '/offline', '/site.webmanifest'];
const PRIVATE = ['/login', '/admin', '/student', '/teacher', '/verify', '/reset', '/join', '/login-done'];
const STATIC = /\.(css|js|mjs|png|jpg|jpeg|webp|avif|svg|ico|woff2?|ttf|otf|mp3|m4a|mp4|json|webmanifest)$/i;

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(VERSION);
    await Promise.all(SHELL.map((u) => c.add(new Request(u, { cache: 'reload' })).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

const isPrivate = (p) => PRIVATE.some((x) => p === x || p === x + '/' || p.startsWith(x + '/'));

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch (_) { return; }
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/')) return;
  if (isPrivate(url.pathname)) return;

  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      try {
        const fresh = await fetch(req);
        if (fresh && fresh.ok && fresh.type === 'basic') {
          const c = await caches.open(VERSION);
          c.put(req, fresh.clone()).catch(() => {});
        }
        return fresh;
      } catch (_) {
        const c = await caches.open(VERSION);
        const hit = (await c.match(req, { ignoreSearch: true })) || (await c.match(url.pathname));
        return hit || (await c.match('/offline')) || new Response('offline', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
      }
    })());
    return;
  }

  if (STATIC.test(url.pathname)) {
    e.respondWith((async () => {
      const c = await caches.open(VERSION);
      const hit = await c.match(req);
      const network = fetch(req).then((r) => {
        if (r && r.ok && r.type === 'basic') c.put(req, r.clone()).catch(() => {});
        return r;
      }).catch(() => null);
      if (hit) { network.catch(() => {}); return hit; }
      const r = await network;
      return r || new Response('', { status: 504 });
    })());
  }
});
