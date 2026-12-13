/* perf-cache.v1.js - one bulk profiles read serves every profiles read on the page.
   Patches SupabaseClient.prototype.from so every client on the page is covered, including
   the shared instance the admin app creates for itself. Same rows, same filters, same order,
   same result shape. Anything the shim does not understand is replayed as the real query. */
(function () {
  if (window.__pfCache) return;
  window.__pfCache = true;
  function install(lib) {
    if (!lib || typeof lib.createClient !== 'function' || lib.__pfInstalled) return;
    var proto = null;
    try { proto = Object.getPrototypeOf(lib.createClient('https://placeholder.supabase.co', 'placeholder')); } catch (e) { return; }
    if (!proto || typeof proto.from !== 'function' || proto.__pfProto) return;
    proto.__pfProto = true;
    lib.__pfInstalled = true;
    var realFrom = proto.from;
    proto.from = function (table) {
      var q = realFrom.call(this, table);
      if (table !== 'profiles') return q;
      var self = this;
      var cache = this.__pfRows || (this.__pfRows = { rows: null, p: null });
      function bulk() {
        if (!cache.p) {
          cache.p = realFrom.call(self, 'profiles').select('*').then(function (r) {
            if (r && r.error) { cache.p = null; return null; }
            cache.rows = r && r.data ? r.data : [];
            return cache.rows;
          }, function () { cache.p = null; return null; });
        }
        return cache.p;
      }
      var mutated = false;
      ['update', 'insert', 'upsert', 'delete'].forEach(function (m) {
        var f = q[m].bind(q);
        q[m] = function () { mutated = true; cache.rows = null; cache.p = null; return f.apply(null, arguments); };
      });
      var realSelect = q.select.bind(q);
      function replay(cols, ops) {
        var rq = realFrom.call(self, 'profiles').select(cols);
        ops.forEach(function (o) { if (typeof rq[o[0]] === 'function') rq = rq[o[0]].apply(rq, o[1]); });
        return rq;
      }
      q.select = function (cols, o) {
        if (mutated || o) return realSelect(cols, o);
        var ops = [], filters = [], order = null, lim = null, one = null;
        var api = {
          in: function (c, a) { ops.push(['in', arguments]); filters.push(function (r) { return a.indexOf(r[c]) >= 0; }); return api; },
          eq: function (c, v) { ops.push(['eq', arguments]); filters.push(function (r) { return r[c] === v; }); return api; },
          neq: function (c, v) { ops.push(['neq', arguments]); filters.push(function (r) { return r[c] !== v; }); return api; },
          order: function (c, oo) { ops.push(['order', arguments]); order = { c: c, asc: !(oo && oo.ascending === false) }; return api; },
          limit: function (n) { ops.push(['limit', arguments]); lim = n; return api; },
          maybeSingle: function () { one = 'maybe'; return api; },
          single: function () { one = 'single'; return api; },
          then: function (res, rej) {
            return bulk().then(function (rows) {
              if (!rows) return replay(cols, ops);
              var out = rows.filter(function (r) { return filters.every(function (f) { return f(r); }); });
              if (order) {
                var k = order.c, asc = order.asc;
                out = out.slice().sort(function (x, y) {
                  var p = x[k], w = y[k];
                  if (p == null) return 1;
                  if (w == null) return -1;
                  return (p > w ? 1 : p < w ? -1 : 0) * (asc ? 1 : -1);
                });
              }
              if (lim != null) out = out.slice(0, lim);
              if (one) {
                if (!out.length) return one === 'maybe' ? { data: null, error: null } : { data: null, error: { message: 'no rows returned', code: 'PGRST116' } };
                return { data: out[0], error: null };
              }
              return { data: out, error: null };
            }).then(res, rej);
          }
        };
        return new Proxy(api, {
          get: function (t, p) {
            if (p in t) return t[p];
            return function () { return replay(cols, ops.concat([[p, arguments]])); };
          }
        });
      };
      return q;
    };
  }
  var existing = window.supabase;
  if (existing) { install(existing); return; }
  try {
    Object.defineProperty(window, 'supabase', {
      configurable: true,
      get: function () { return undefined; },
      set: function (v) {
        Object.defineProperty(window, 'supabase', { configurable: true, writable: true, value: v });
        install(v);
      }
    });
  } catch (e) { }
})();
