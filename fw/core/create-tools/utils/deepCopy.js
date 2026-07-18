Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.deepCopy = function t(r) {
  var n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
  if (null == r || "object" != e(r)) return r;
  if (n.has(r)) return n.get(r);
  if (Array.isArray(r)) {
    var a = [];
    return n.set(r, a), r.forEach((function(e, r) {
      a[r] = t(e, n)
    })), a
  }
  if (r instanceof Date) return new Date(r.getTime());
  if (r instanceof RegExp) return new RegExp(r);
  if (r instanceof Map) {
    var f = new Map;
    return n.set(r, f), r.forEach((function(e, r) {
      f.set(r, t(e, n))
    })), f
  }
  if (r instanceof Set) {
    var o = new Set;
    return n.set(r, o), r.forEach((function(e) {
      o.add(t(e, n))
    })), o
  }
  var i = Object.create(Reflect.getPrototypeOf(r));
  return n.set(r, i), Reflect.ownKeys(r).forEach((function(e) {
    i[e] = t(r[e], n)
  })), i
};
var e = require("../../../../@babel/runtime/helpers/typeof");