var e, i = Object.assign || function(e) {
    for (var i = 1; i < arguments.length; i++) {
      var n = arguments[i];
      for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
    }
    return e
  },
  n = require("../../../utils/navigation"),
  r = (e = n) && e.__esModule ? e : {
    default: e
  },
  t = require("../../../utils/proxy"),
  o = require("../../../utils/util"),
  a = require("../../../../../util/userInfo"),
  u = require("../../../utils/page"),
  d = require("../../../utils/track.js").default;
(0, t.$Page)({
  data: {},
  onLoad: function(e) {
    var n = this;
    wx.showLoading({
      title: "努力加载中...",
      mask: !0
    });
    var t = "",
      f = {};
    e.q && ((t = decodeURIComponent(e.q)) && (r.default.redirectTo({
      url: t,
      fail: function(e) {
        r.default.redirectTo({
          url: "/page/home/shadow/index?tab=24&wxrefid=1854667046"
        })
      }
    }), f = (0, o.stringUrlToObj)(t), wx.hideLoading()));
    var l = e.orgpagename || u.getlastPageUrlWithArgs() || "",
      s = this.route || "",
      c = f.wxrefid || f.refid || f.refId || f.Refid || f.RefId || f.wxrefId || f.wxRefid || f.wxRefId;
    if (c) {
      var g = (0, o.stringUrlToObj)(s);
      g && (g.refid = c), g && (g.wxrefid = c), s = s.split("?")[0] + "?" + (0, o.objToStringUrl)(i({}, e, g))
    }
    a.getUnionid((function(e, i, r, t) {
      d.page.call(n, {
        pagename: s,
        orgpagename: l,
        unionid: e,
        immediately: !0,
        innerRefid: c
      })
    }), (function() {}), !1)
  },
  onReady: function() {},
  onShow: function() {},
  onHide: function() {},
  onUnload: function() {},
  onPullDownRefresh: function() {},
  onReachBottom: function() {},
  onShareAppMessage: function() {}
});