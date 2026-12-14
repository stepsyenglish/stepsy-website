# Performance baseline, 15 Dec 2026 (before any change)

Measured in the cloud browser against production, cold transfer weight = every script/link[stylesheet]
fetched with a cache-busting query, plus the HTML itself. Timings are the browser's own
(PerformanceNavigationTiming) on the same connection at 1600x900 and 390x844. The cloud browser
cannot apply a network throttle, so these are not 3G numbers; the weight is the honest cold cost and
the timings are what this connection saw.

| page      | HTML  | assets | assets KB | total KB | requests (warm) | FCP ms | load ms |
|-----------|-------|--------|-----------|----------|-----------------|--------|---------|
| /         | 23 KB | 13     | 328       | 350      | 31              | 288    | 439     |
| /join     | 5 KB  | 11     | 191       | 196      | 19              | 292    | 331     |
| /ielts    | 17 KB | 5      | 30        | 47       | 15              | 332    | 335     |
| /student  | 9 KB  | 39     | 732       | 741      | 74              | (auth gate) |     |
| /teacher  | 10 KB | 42     | 776       | 786      | (auth gate)     |        |         |
| /admin    | 20 KB | 31     | 1067      | 1086     | 70              | 372    | 445     |

Biggest single files: bundle-admin-2b 379 KB, bundle-admin-2a 355 KB, bundle-admin.v1.css 181 KB,
style.v12.css 55 KB, data.v3.js 44 KB.

## What is served today
`_headers` gives every .css/.js/.html `public, max-age=0, must-revalidate`, sw.js no-store. So a
returning visitor revalidates every asset on every visit (30-70 conditional requests per page).

## The caching change (next release, one step)
Goal: hashed/versioned asset URLs get `max-age=31536000, immutable`; HTML keeps
`max-age=0, must-revalidate`; sw.js unchanged.

Constraint: Cloudflare Pages `_headers` matches paths only, never the query string, and the version
lives in `?v=<hash>`. So a path-only rule would also pin an unversioned URL forever. Options:

1. Pages Function middleware that reads the request URL: if the path ends in .js/.css AND `v=` is
   present, set the immutable header; otherwise leave the response alone. Cost: a function call on
   every request (~1-3 ms), which is small next to the saved round trips.
2. Path-only immutable rule in `_headers` for /*.css and /*.js: simplest and fastest, but it pins a
   stale file at any URL used without ?v= (sw precache list, direct links, older HTML).

Pick 1 unless measurement says the middleware costs more than it saves.

## Proof required before calling it done
1. `curl -I 'https://stepsyenglish.com/bundle-admin-2b.v1.js?v=<hash>'` shows
   `cache-control: public, max-age=31536000, immutable`.
2. `curl -I https://stepsyenglish.com/admin` still shows `max-age=0, must-revalidate`.
3. Deploy invalidation: ship a change, confirm admin.html now points at a NEW `?v=`, load the admin
   page in the same browser that holds the old copy, and confirm the new bytes are fetched (the
   asset URL is new, so the browser cannot serve the old one). Then confirm the old URL is never
   referenced again by any HTML in the tree (`grep -c`).
4. Re-measure: second visit should show ~0 conditional requests for versioned assets and a much
   smaller total transfer on a repeat load.
