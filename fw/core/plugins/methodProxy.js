Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.methodProxy = t, require("../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../constant");

function t(t, o) {
  if (!o) {
    var r = Reflect.getPrototypeOf(t);
    o = Reflect.ownKeys(r)
  }
  var n = t.$api.getCache("".concat(t.business, ".CustomMethodContains")) || [],
    i = t.$api.getCache("".concat(t.business, ".CustomMethodExcludes")) || [];
  o.forEach((function(o) {
    var r = t[o];
    if (o && r && "function" == typeof r && !r.__methodProxy__ && !r.__worklet && function(t, o, r) {
        return !(!e.MethodProxyContains.includes(t) && !o.includes(t) && ("_" === t[0] || "$" === t[0] || t.includes("_worklet_factory_") || e.MethodProxyExcludes.includes(t) || r.includes(t)))
      }(o, n, i)) {
      var s = function() {
        var e = this && this.$$emit ? this : t;
        return e.$$emit("invokeMethod", o, arguments, e), r.apply(this, arguments)
      };
      s.toString = function() {
        return r.toString()
      }, s.__methodProxy__ = 1, t[o] = s
    }
  }))
}(0, require("../create-plugins/index").registerPlugin)("$methodProxy", (function(e) {
  e.enableMethodProxy && t(e)
}));