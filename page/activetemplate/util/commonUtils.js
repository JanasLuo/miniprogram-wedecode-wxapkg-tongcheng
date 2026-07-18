var e = require("../../../@babel/runtime/helpers/createForOfIteratorHelper"),
  t = "../../../util/",
  n = require(t + "common.js"),
  i = require(t + "userInfo.js"),
  r = require(t + "util.js"),
  a = "",
  o = null;
module.exports = {
  jumpUrl: function(t) {
    if (t)
      if (-1 != t.indexOf("/page/home/index/index")) {
        var i = function(t) {
          var n, i = -1 != t.indexOf("?") ? t.split("?")[1].split("&") : [],
            r = {},
            a = e(i);
          try {
            for (a.s(); !(n = a.n()).done;) {
              var o = n.value;
              r[o.split("=")[0]] = o.split("=")[1]
            }
          } catch (e) {
            a.e(e)
          } finally {
            a.f()
          }
          return console.log(r), r
        }(t) || {};
        n.switchHome(i)
      } else if (-1 != t.indexOf("/page/")) wx.navigateTo({
      url: t
    });
    else {
      var r = "/page/home/webview/webview?src=" + encodeURIComponent(t);
      wx.navigateTo({
        url: r
      })
    }
  },
  getCurrentPageUrl: function() {
    var e = getCurrentPages(),
      t = e[e.length - 1],
      n = t.route,
      i = t.options,
      r = n + "?";
    for (var a in i) r += a + "=" + i[a] + "&";
    return r.substring(0, r.length - 1)
  },
  exit: function() {
    var e = getCurrentPages(),
      t = null;
    e.length >= 2 && (e[e.length - 1], t = e[e.length - 2]), t && t.route && wx.navigateBack()
  },
  getToadyDate: function() {
    var e = new Date;
    return "" + e.getFullYear() + (e.getMonth() + 1) + e.getDate()
  },
  goCenter: function(e) {
    var t = getCurrentPages(),
      n = null;
    t.length >= 2 && (t[t.length - 1], n = t[t.length - 2]), n && n.route && n.route.indexOf("page/activetemplate/center/center") > -1 ? wx.navigateBack() : wx.redirectTo({
      url: e
    })
  },
  host: "https://wx.17u.cn/",
  xcxactivity: "https://wx.17u.cn/xcxactivity/",
  wcactivity: "https://wx.17u.cn/wcactivity/",
  wcsign: "https://wx.17u.cn/wcsign/",
  getWxACodeUnLimit: "https://wx.17u.cn/apppub/AppQrCode/GetWxACodeUnLimit",
  getAppCodeUnLimit: "https://wx.17u.cn/apppub/appqrcode/getappqrcodeimgurl",
  wxrefid: function(e) {
    o = e
  },
  intGetUnifi: function(e) {
    this.interfaceUnifi(e, "GET")
  },
  interfaceUnifi: function(e, t) {
    if (e) {
      e.param || (e.param = {});
      var n = this;
      i.getUnionid((function(i, r, a, o) {
        e.param.unionId = i, e.param.openId = r, e.param.access_token = o, e.param.sectoken = o, e.sectoken = o, n.interface(e, t)
      }))
    }
  },
  interface: function(e, t) {
    e && (e.param || (e.param = {}), (!a || a.length <= 0) && wx.getSystemInfo({
      success: function(e) {
        a = e.platform
      }
    }), e.param.osType = "ios" === a ? 1 : 0, r.requestData({
      url: "https://wx.17u.cn/wcrewardshopapiv2/" + e.servicename,
      method: t,
      data: e.param,
      header: {
        "content-type": "application/json",
        tcToken: e.sectoken || "",
        osType: e.param.osType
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
    if (e && e.length > 0) return e.indexOf("wxrefid=") <= 0 && (e = e.indexOf("?") > 0 ? e + "&wxrefid=" + o : e + "?wxrefid=" + o), void wx.navigateTo({
      url: e
    });
    if (t && t.length > 0) {
      t.indexOf("refid=") <= 0 && (t = t.indexOf("?") > 0 ? t + "&refid=" + o : t + "?refid=" + o);
      var i = "/page/home/webview/webview?src=" + encodeURIComponent(t) + "&needwrap=1";
      return n && (i += "&hideShare=1"), void wx.navigateTo({
        url: i
      })
    }
  }
};