Object.defineProperty(exports, "__esModule", {
  value: !0
});
var r = function(r, t) {
  if (Array.isArray(r)) return r;
  if (Symbol.iterator in Object(r)) return function(r, t) {
    var e = [],
      n = !0,
      i = !1,
      o = void 0;
    try {
      for (var a, u = r[Symbol.iterator](); !(n = (a = u.next()).done) && (e.push(a.value), !t || e.length !== t); n = !0);
    } catch (r) {
      i = !0, o = r
    } finally {
      try {
        !n && u.return && u.return()
      } finally {
        if (i) throw o
      }
    }
    return e
  }(r, t);
  throw new TypeError("Invalid attempt to destructure non-iterable instance")
};
exports.calcUnitSize = function(t) {
  function e(r, t) {
    return "px" === t ? r : "vh" === t ? r * (o / 100) : "vw" === t ? r * (i / 100) : "rpx" === t ? function(r) {
      return r * (i / 750 || 1)
    }(r) : 0
  }
  for (var n = wx.getSystemInfoSync(), i = n.screenWidth || 375, o = n.screenHeight || 667, a = t.split(/[\s]/).filter((function(r) {
      return Boolean(r)
    })), u = 0, c = 0, l = !0, f = 0; f < a.length; f++) {
    var v = a[f];
    if (v.match(/^(\d+(\.\d+)?)(px|vh|vw|rpx)?$/)) {
      var s = v.match(/^(\d+(\.\d+)?)(px|vh|vw|rpx)?$/),
        h = r(s, 4);
      c = e(h[1], h[3]), f > 0 ? l ? u += c : u -= c : u = c
    } else "+" === v ? l = !0 : "-" === v && (l = !1)
  }
  return u
};