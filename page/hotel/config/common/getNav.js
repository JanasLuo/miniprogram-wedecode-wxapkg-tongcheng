function t(t, n) {
  if (!t || !n) return 0;
  for (var i = t.split("."), e = n.split("."), r = Math.max(i.length, e.length), a = 0; r > a; a++) {
    var o = parseInt(i[a] || 0, 10),
      s = parseInt(e[a] || 0, 10);
    if (o !== s) return s > o ? -1 : 1
  }
  return 0
}
var n, i = function() {
    return wx.tn.tsCommon.__assign.apply("", arguments)
  },
  e = "default";
module.exports = {
  getNav: function() {
    var r = wx.tn.getShadowInstance(),
      a = r.$utils,
      o = r.$api;
    if (!o) return {};
    var s = function() {
        var t = "default";
        try {
          var n = wx.tn.getShadowInstance();
          if (n.$api && n.$api.getEnterOptionsSync) {
            var i = n.$api.getEnterOptionsSync();
            i && i.apiCategory && (t = i.apiCategory)
          }
        } catch (t) {}
        return t
      }(),
      u = e !== s;
    if (u && (e = s), n && !u) return a.cloneJson(n);
    var d, v = o.getSystemInfoSync() || {},
      g = v.model,
      h = void 0 === g ? "" : g,
      p = v.screenWidth,
      c = v.statusBarHeight,
      f = void 0 === c ? 26 : c,
      l = v.system,
      S = void 0 === l ? "" : l,
      m = v.SDKVersion,
      x = void 0 === m ? "" : m,
      y = v.brand,
      w = void 0 === y ? "" : y,
      B = v.version,
      I = void 0 === B ? "" : B,
      b = h.indexOf("iPad") > -1,
      O = function(n) {
        var i = n.statusBarHeight,
          e = void 0 === i ? 26 : i,
          r = n.SDKVersion,
          a = void 0 === r ? "" : r,
          o = n.brand,
          s = void 0 === o ? "" : o,
          u = n.version,
          d = void 0 === u ? "" : u,
          v = n.isIOS,
          g = n.isPad,
          h = !1;
        return (t(a, "2.4.3") < 0 || "devtools" !== s && t(d, "7.0.0") < 0) && (h = !0), {
          showNarbar: !h,
          isShowNavbarTab: !h,
          totalTopHeight: (e - 20 + (v ? 64 : 68)) * (g ? 1.2 : 1),
          iconSize: g ? "21rpx" : "34rpx",
          titleSize: g ? "21rpx" : "36rpx"
        }
      }({
        statusBarHeight: f,
        SDKVersion: x,
        brand: w,
        version: I,
        isIOS: /iOS/.test(S),
        isPad: b
      }),
      C = 100,
      H = 32,
      M = f;
    if (o.getMenuButtonBoundingClientRect) {
      var $ = {};
      try {
        $ = o.getMenuButtonBoundingClientRect()
      } catch (t) {}
      var P = $ || {},
        D = P.width,
        K = P.height,
        N = P.right,
        R = P.top;
      C = Math.min(D || 100, b ? 125 : 120), H = Math.min(K || 32, b ? 46 : 34), 40 > K && b && (H = 46), p && N && (d = p - N), M = R || f
    }
    return n = i({}, O, {
      menuWidth: C,
      menuHeight: H,
      menuTop: M,
      menuRight: d,
      isPad: b
    }), a.cloneJson(n)
  },
  noop: function() {}
};