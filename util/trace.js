function e(e) {
  var o = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  return r[e] = r[e] || t({
    i: e,
    t: Date.now() - a
  }, o), r[e]
}
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var t = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var a in r) Object.prototype.hasOwnProperty.call(r, a) && (e[a] = r[a])
    }
    return e
  },
  r = {},
  a = Date.now();
e("codeInit"), wx.trace = {
  ev: e,
  hash: r
}, exports.trace = e, exports.traceHash = r;