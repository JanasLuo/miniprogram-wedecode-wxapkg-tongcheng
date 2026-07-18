function e(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var a = function(e, a) {
    if (Array.isArray(e)) return e;
    if (Symbol.iterator in Object(e)) return function(e, a) {
      var t = [],
        n = !0,
        r = !1,
        i = void 0;
      try {
        for (var o, l = e[Symbol.iterator](); !(n = (o = l.next()).done) && (t.push(o.value), !a || t.length !== a); n = !0);
      } catch (e) {
        r = !0, i = e
      } finally {
        try {
          !n && l.return && l.return()
        } finally {
          if (r) throw i
        }
      }
      return t
    }(e, a);
    throw new TypeError("Invalid attempt to destructure non-iterable instance")
  },
  t = e(require("../../../../util/common")),
  n = e(require("../../utils/navigation")),
  r = require("../../utils/proxy"),
  i = e(require("../../utils/track")),
  o = require("../../utils/util"),
  l = getApp(),
  c = require("../../../../util/userInfo.js"),
  d = (require("../../utils/page.js"), require("../../utils/index")),
  s = d.getUrlParam;
d.formatUrl;
(0, r.$Page)({
  data: {
    url: "",
    shareInfo: null
  },
  initFn: function(e) {
    i.default.page.call(this, {});
    var t = e.id,
      r = this,
      d = "",
      u = "",
      f = wx.getStorageSync("commonLocationCache"),
      g = wx.getStorageSync("xcx_home_index_travel_20190318");
    if (t) c.getUnionid((function(e, i, m, h) {
      if (u = "&token=" + h, l.globalData = Object.assign(l.globalData, {
          token: h
        }), d = decodeURIComponent(t) + u, g) {
        var y = g.sCity,
          I = g.sLocCity;
        d = d + "&cid=" + y.id + "&cname=" + encodeURIComponent(y.name) + "&scid=" + I.id + "&scname=" + encodeURIComponent(I.name)
      }
      if (f) {
        var p = f.data && f.data.Id ? f.data.Id : "",
          v = d.split("?"),
          S = a(v, 2),
          b = (S[0], S[1]),
          w = (0, o.stringUrlToObj)(b);
        w && w.cityId || (d = d + "&cityId=" + p)
      }
      "user" == s("type", decodeURIComponent(t)) ? c.getUserInfo1((function(e) {
        var a = e.nickName,
          t = e.avatarUrl;
        r.setData({
          url: d + "&userInfo=" + JSON.stringify({
            nickName: encodeURIComponent(a),
            avatarUrl: t
          })
        })
      }), (function(e) {
        n.default.reLaunch({
          url: "/page/home/index/index?tab=24"
        })
      })) : r.setData({
        url: d
      })
    }));
    else {
      if (d = l.globalData.topWebviewUrl, f) {
        var m = f.data && f.data.Id ? f.data.Id : "",
          h = f.data && f.data.Name ? f.data.Name : "",
          y = f.data && f.data.ShortName ? f.data.ShortName : "";
        d = d + "&locCityId=" + m + "&locCityName=" + (y || h)
      }
      this.setData({
        url: d
      })
    }
  },
  onLoad: function(e) {
    var a = this;
    !e.scene || -1 == e.scene.indexOf("id") && -1 == e.scene.indexOf("cacheKey=") ? this.initFn(e) : t.default.bQRCode(e.scene, (function(e) {
      var t = e.PathJson;
      a.initFn(t)
    }), (function(e) {
      t.default.showToast("二维码解析失败", "none", 3e3)
    }))
  },
  receiveMessage: function(e) {
    var a = this;
    e.detail.data.map((function(e) {
      e.shareInfo && a.setData({
        shareInfo: e.shareInfo
      }), (null == e.shareInfo || "" == e.shareInfo || null == e.shareInfo) && a.setData({
        shareInfo: null
      }), e.citySelectorToIndex && l.wlGlobalData.wlSearchingParam.callback && l.wlGlobalData[l.wlGlobalData.wlSearchingParam.callback](e.citySelectorToIndex), e.citySelectToStorage && wx.setStorageSync("changeCityData", JSON.stringify(e.citySelectToStorage)), e.additionalInfo && wx.setStorageSync("additionalInfo", JSON.stringify(e.additionalInfo)), e.studentFormInfo && wx.setStorageSync("studentFormInfo", JSON.stringify(e.studentFormInfo))
    }))
  },
  onShareAppMessage: function() {
    var e, a, t = this.data.shareInfo,
      n = "";
    if ((t = t || {}).url && (n = "/page/top/pages/webview/webview?id=" + encodeURIComponent(t.url)), e = t.title || "", a = t.imageUrl || "", t.bury) {
      var r = t.bury,
        o = r._action,
        l = r._label,
        c = r._value,
        d = r._page;
      i.default.ev({
        label: l,
        value: c,
        category: d,
        action: o
      })
    }
    return {
      title: e,
      path: n || "/page/home/index/index?tab=24",
      imageUrl: a
    }
  }
});