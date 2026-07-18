require("../../../../@babel/runtime/helpers/Objectentries");
var e = function(e, r) {
  if (Array.isArray(e)) return e;
  if (Symbol.iterator in Object(e)) return function(e, r) {
    var t = [],
      a = !0,
      n = !1,
      o = void 0;
    try {
      for (var i, c = e[Symbol.iterator](); !(a = (i = c.next()).done) && (t.push(i.value), !r || t.length !== r); a = !0);
    } catch (e) {
      n = !0, o = e
    } finally {
      try {
        !a && c.return && c.return()
      } finally {
        if (n) throw o
      }
    }
    return t
  }(e, r);
  throw new TypeError("Invalid attempt to destructure non-iterable instance")
};
Page({
  data: {
    paysettings: {},
    orderInfo: {},
    isShowBtn: !1
  },
  onLoad: function(r) {
    var t = this,
      a = r.requestId,
      n = r.orderId,
      o = r.payToken,
      i = r.amount,
      c = r.auth,
      u = r.sback,
      l = r.eback,
      s = {},
      b = !0,
      d = !1,
      f = void 0;
    try {
      for (var v, y = Object.entries(r)[Symbol.iterator](); !(b = (v = y.next()).done); b = !0) {
        var w = e(v.value, 2),
          h = w[0],
          k = w[1];
        s[h] = decodeURIComponent(k) || "error"
      }
    } catch (e) {
      d = !0, f = e
    } finally {
      try {
        !b && y.return && y.return()
      } finally {
        if (d) throw f
      }
    }
    var p = "/page/home/webview/webview?isSocket=pezde9teupfzdc1fr5bu9wxbjczibbic&src=",
      m = {
        serverData: {
          requestId: a,
          orderId: n,
          payToken: o,
          amount: i,
          auth: c
        },
        sbackCallback: function(e) {
          u ? wx.redirectTo({
            url: p + u
          }) : wx.navigateBack()
        },
        ebackCallback: function(e) {
          l ? wx.redirectTo({
            url: p + l
          }) : wx.navigateBack()
        },
        fromCallback: function(e) {
          wx.navigateBack()
        }
      };
    this.setData({
      paysettings: m,
      orderInfo: s
    }, (function() {
      t.setData({
        isShowBtn: !0
      })
    }))
  }
});