Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.setWatcher = t;
var e = require("../../../../@babel/runtime/helpers/typeof");

function t(t) {
  var r = t.data,
    n = t.watch();
  Object.keys(n).forEach((function(c) {
    for (var o = c.split("."), a = r, u = 0; u < o.length - 1; u++) a = a[o[u]];
    ! function t(r, n, c, o, a) {
      var u = r[n];
      o && null != u && "object" == e(u) && Object.keys(u).forEach((function(e) {
        t(u, e, c, o, a)
      })), Object.defineProperty(r, n, {
        configurable: !0,
        enumerable: !0,
        set: function(e) {
          c.call(a, e, u), u = e, o && t(r, n, c, o, a)
        },
        get: function() {
          return u
        }
      })
    }(a, o[o.length - 1], n[c].handler || n[c], n[c].deep, t)
  }))
}
module.exports = {
  setWatcher: t
};