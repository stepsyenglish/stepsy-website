/* 2026-12-13: admin_set_password / admin_set_active now return a refusal code instead of raising,
   so the audit row for a refused attempt commits. This turns that code back into the error object
   the admin bundle already handles, so the message and language switching stay exactly as they were. */
(function () {
  var FNS = { admin_set_password: 1, admin_set_active: 1 };
  var CODES = /^(not_allowed_for_role|bad_target_role|not_admin|no_user|weak_password)/;
  var prev = window.__pfWrap || function (c) { return c; };
  window.__pfWrap = function (c) {
    c = prev(c);
    if (!c || c.__rpcCode || typeof c.rpc !== 'function') return c;
    c.__rpcCode = 1;
    var real = c.rpc.bind(c);
    c.rpc = function (fn, args, opts) {
      var p = real(fn, args, opts);
      if (!FNS[fn] || !p || typeof p.then !== 'function') return p;
      return p.then(function (r) {
        if (r && !r.error && typeof r.data === 'string' && CODES.test(r.data)) {
          return { data: null, error: { message: r.data, code: 'refused' }, status: r.status, count: null };
        }
        return r;
      }, function (e) { return { data: null, error: e || true }; });
    };
    return c;
  };
})();
