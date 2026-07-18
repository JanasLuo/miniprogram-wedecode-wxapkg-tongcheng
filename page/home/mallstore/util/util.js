getApp();
var e = "../../../../",
  t = require(e + "util/userInfo.js"),
  n = require(e + "util/util.js"),
  i = require(e + "util/common.js"),
  r = "",
  a = null,
  o = "",
  s = "page/home/mallshop/store/index",
  c = "page/home/mallshop/detail/detail";
module.exports = {
  H5Host: "https://wx.17u.cn/mileagemall/",
  wxrefid: function(e) {
    a = e
  },
  intGetUnifi: function(e) {
    this.interfaceUnifi(e, "GET")
  },
  intGet: function(e) {
    this.interface(e, "GET")
  },
  intPostUnifi: function(e) {
    this.interfaceUnifi(e, "POST")
  },
  intPost: function(e) {
    this.interface(e, "POST")
  },
  interfaceUnifi: function(e, n) {
    if (e) {
      e.param || (e.param = {});
      var i = this;
      t.getUnionid((function(t, r, a, o) {
        e.sectoken = o, i.interface(e, n)
      }))
    }
  },
  interface: function(e, t) {
    e && (e.param || (e.param = {}), (!r || r.length <= 0) && wx.getSystemInfo({
      success: function(e) {
        r = e.platform
      }
    }), e.param.osType = "ios" === r ? 1 : 0, n.requestData({
      url: "https://tcmobileapi.17usoft.com/mallgatewayapi/" + e.servicename,
      method: t,
      data: e.param,
      header: {
        "content-type": "application/json",
        "TC-MALL-PLATFORM-CODE": "WX_MP",
        "TC-MALL-DEPT-CODE": "iH3PGf9ZucSMMEYi4keylA==",
        "TC-MALL-CLIENT": "API_CLIENT",
        "TC-MALL-USER-TOKEN": e.sectoken,
        "TC-MALL-OS-TYPE": "ios" == r ? "IOS" : "Android"
      },
      success: function(t) {
        200 == t.statusCode && t.data ? e && e.success && e.success(t.data) : e.isreturn ? e && e.success && e.success(t) : e && e.success && e.success({})
      },
      fail: function(t) {
        e && e.fail && e.fail(t)
      },
      complete: function(t) {
        e && e.complete && e.complete(t)
      }
    }))
  },
  navigateTo: function(e, t, n) {
    if (e && e.length > 0) return e.indexOf("wxrefid=") <= 0 && (e = e.indexOf("?") > 0 ? e + "&wxrefid=" + a : e + "?wxrefid=" + a), void wx.navigateTo({
      url: e
    });
    if (t && t.length > 0) {
      t.indexOf("refid=") <= 0 && (t = t.indexOf("?") > 0 ? t + "&refid=" + a : t + "?refid=" + a);
      var i = "/page/home/webview/webview?src=" + encodeURIComponent(t) + "&needwrap=1";
      return n && (i += "&hideShare=1"), void wx.navigateTo({
        url: i
      })
    }
  },
  jumpToUrl: function(e, t) {
    if (e)
      if (-1 != e.indexOf("/page/home/index/index")) {
        var n = this.getOptions(e) || {};
        i.switchHome(n)
      } else if (-1 != e.indexOf("/page/")) wx.navigateTo({
      url: e
    });
    else {
      e.indexOf("refid=") <= 0 && (e = e.indexOf("?") > 0 ? e + "&refid=" + t : e + "?refid=" + t);
      var r = "/page/home/webview/webview?needwrap=1&src=" + encodeURIComponent(e);
      wx.navigateTo({
        url: r
      })
    }
  },
  formatCountDown: function(e, t) {
    var n = e;
    if (n < 0 && t && t(0, {
        days: "0",
        hours: "00",
        minutes: "00",
        seconds: "00"
      }), wx.tcValidate.isFunction(t)) {
      var i = {},
        r = parseInt(n / 1e3);
      n -= 1e3;
      var a = Math.floor(r / 86400),
        o = Math.floor((r - 60 * a * 60 * 24) / 3600),
        s = o < 10 ? "0" + o : o,
        c = Math.floor((r - 24 * a * 60 * 60 - 3600 * s) / 60),
        u = c < 10 ? "0" + c : c,
        f = Math.floor(r - 24 * a * 60 * 60 - 3600 * s - 60 * u);
      e = f < 10 ? "0" + f : f, i.days = a.toString(), i.hours = s.toString(), i.minutes = u.toString(), i.seconds = e.toString(), t && t(n, i)
    }
  },
  getTextByJs: function(e) {
    for (var t = "", n = 0; n < e.length; n++) t += e[n].attrValue + "，";
    return t.length, t
  },
  clamp: function(e, t, n) {
    return e > n ? n : e < t ? t : e
  },
  _clamp_worklet_factory_: function() {
    var e;
    return (e = function(e, t, n) {
      return e > n ? n : e < t ? t : e
    })._closure = {}, e.asString = "function _f(e,t,n){return e>n?n:e<t?t:e;}", e.__workletHash = 0xd4d1f8dcb52, e.__location = "page/home/mallstore/util/util.js", e.__worklet = !0, e
  },
  PopDetailIndex: function(e) {
    o = e
  },
  pushDetailIndex: function() {
    return o
  },
  showToast: function(e) {
    i.showToast(e, "none", 2e3)
  },
  jumpEdit: function() {
    this.navigateTo(0, "https://wx.17u.cn/memberlc/mileageshop/EditDeliver?add=1&FromShopDetail=1")
  },
  jumpList: function() {
    this.navigateTo(0, "https://wx.17u.cn/memberlc/mileageshop/DeliverList?from=1")
  },
  promixify: function(e) {
    return function(t) {
      for (var n = arguments.length, i = new Array(n > 1 ? n - 1 : 0), r = 1; r < n; r++) i[r - 1] = arguments[r];
      return new Promise((function(n, r) {
        e.apply(void 0, [Object.assign({}, t, {
          success: n,
          fail: r
        })].concat(i))
      }))
    }
  },
  baseTojpg: function(e) {
    n.requestData({
      url: "http://wx.17u.cn/zhawakaleido/img/uploadimgbybase64",
      method: "POST",
      data: {
        base64: e
      },
      success: function(e) {
        if (e && e.data) return e.data.data.url
      }
    })
  },
  returnTime: function() {
    return (new Date).valueOf()
  },
  isToday: function(e) {
    return new Date(e).toDateString() === (new Date).toDateString() || !(new Date(e) < new Date) && void 0
  },
  TcClipper: function(e, t) {
    if (e) {
      var n = e;
      return -1 != n.indexOf("pic5") ? n.substring(0, e.lastIndexOf(".")) + "_".concat(t, "x").concat(t, "_00") + n.substring(e.lastIndexOf("."), e.length) : e
    }
  },
  ChangeClipper: function(e, t) {
    if (e) {
      var n = new RegExp("_350x350_", "g");
      return e.replace(n, "_".concat(t, "x").concat(t, "_"))
    }
  },
  TcWepP: function(e, t) {
    if (e) {
      if ("ios" === r && !t) return e;
      var n = e;
      return -1 != n.indexOf("gif") ? e : -1 != n.indexOf("pic5") ? n.substring(0, e.lastIndexOf(".")) + n.substring(e.lastIndexOf("."), e.length) + ".webp" : e
    }
  },
  toHttps: function(e) {
    if (e) {
      var t = e;
      return -1 == t.indexOf("https") ? t.substring(0, e.lastIndexOf(":")) + "s" + t.substring(e.lastIndexOf(":"), e.length) : e
    }
  },
  setStorageSyncSecond: function(e, t, n) {
    t = t || 1, wx.setStorageSync(e, t);
    var i = n || 864e5;
    i > 0 ? wx.setStorageSync(e + "dtime", i + (new Date).getTime()) : wx.removeStorageSync(e)
  },
  getStorageSyncTime: function(e) {
    var t = wx.getStorageSync(e + "dtime");
    return !!t && (t < (new Date).getTime() ? (wx.removeStorageSync(e), wx.removeStorageSync(e + "dtime"), !1) : wx.getStorageSync(e))
  },
  pageHome: function() {
    var e = wx.tcCommon.getCurrentPageUrlWithArgs();
    e = e && e.indexOf(s) > -1 ? e : s, i.page(e || s, "2000")
  },
  pageDetail: function() {
    var e = wx.tcCommon.getCurrentPageUrlWithArgs();
    e = e && e.indexOf(c) > -1 ? e : c, i.page(e || c, "2000")
  },
  pageMallOrder: function() {
    var e = wx.tcCommon.getCurrentPageUrlWithArgs();
    e = e && e.indexOf(c) > -1 ? e : c, i.page(e || c, "2000")
  },
  evHome: function(e, t) {
    var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
      r = wx.tcCommon.getCurrentPageUrlWithArgs();
    r = r && r.indexOf(s) > -1 ? r : s, i.ev(r || s, "2000", e, t, "里程商城新版首页", n)
  },
  evDetail: function(e, t) {
    var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
      r = wx.tcCommon.getCurrentPageUrlWithArgs();
    r = r && r.indexOf(c) > -1 ? r : c, i.ev(r || c, "2000", e, t, "里程商城-商品详情页（新）-s", n)
  },
  evMallOrder: function(e, t) {
    var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
      r = wx.tcCommon.getCurrentPageUrlWithArgs();
    r = r && r.indexOf(c) > -1 ? r : c, i.ev(r || c, "2000", e, t, "里程商城-虚拟下单组件-s", n)
  },
  mallShareKey: {
    index: 0,
    imageUrl: ""
  }
};