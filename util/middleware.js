var r = require("../@babel/runtime/helpers/typeof");

function o(r, e, n) {
  if ("object" != (void 0 === r ? "undefined" : t(r)) && r.constructor != Object) throw new Error("composeed target must be object.");
  if (0 > n) return r;
  for (var u in e) e.hasOwnProperty(u) && ("object" == t(e[u]) && e[u] && e[u].constructor == Object ? r[u] = "number" == typeof n ? o(r[u] || {}, e[u], n - 1) : o(r[u] || {}, e[u]) : "function" == typeof e[u] ? r[u] = function(r, o) {
    return function() {
      var t = this,
        e = (r && r.apply(t, arguments), o && o.apply(t, arguments));
      return e
    }
  }(r[u], e[u]) : r[u] = e[u]);
  return r
}
var t = "function" == typeof Symbol && "symbol" == r(Symbol.iterator) ? function(o) {
  return r(o)
} : function(o) {
  return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : r(o)
};
module.exports = {
  middleware: function r() {
    for (var e = {}, n = 0; n < arguments.length; n++) {
      var u = arguments[n];
      if ("object" != (void 0 === u ? "undefined" : t(u))) throw new Error("middleware should be array collection or object.");
      e = "object" == (void 0 === u ? "undefined" : t(u)) && u.constructor == Array ? r.apply(this, u) : o(e, u)
    }
    return e
  }
};