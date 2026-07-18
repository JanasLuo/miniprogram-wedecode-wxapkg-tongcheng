var e = require("./pageTracer.js"),
  t = require("./util.js"),
  a = require("./common"),
  n = require("./report-live"),
  i = require("./enterforeground"),
  o = require("./pageList.js");
wx.tcNowPath = "page/home/index/index";
var r = 0;
wx.onAppRoute && wx.onAppRoute((function(p) {
  try {
    var u = getCurrentPages();
    if (u && u.length) {
      var c = u[u.length - 1];
      if (c && !c.data.__nav_use_route && c.setData({
          __nav_use_route: p.path
        }), wx.tcUtil.get(p, "page.window.whiteScreenMonitor", !1) && (r = Date.now(), "navigateBack" != p.openType)) {
        var v = "",
          h = !1;
        if (c) {
          c._viewReadyHandle = function() {
            c.__viewIsReady = !0, h = !0, clearTimeout(v);
            var e = Date.now() - r;
            e > 2500 && (0, a.ev)(p.path, 2e3, "页面白屏渲染时长", e, "小程序公共监控上报", "页面异常")
          };
          var w = c.onHide || function() {};
          c.onHide = function(e) {
            if (w(e), clearTimeout(v), !h) {
              h = !0;
              var t = Date.now() - r;
              (0, a.ev)(p.path, 2e3, "页面白屏停留时间-hide", t, "小程序公共监控上报", "页面异常")
            }
          };
          var g = c.onUnload || function() {};
          c.onUnload = function(e) {
            if (g(e), clearTimeout(v), !h) {
              var t = Date.now() - r;
              (0, a.ev)(p.path, 2e3, "页面白屏停留时间-unload", t, "小程序公共监控上报", "页面异常")
            }
          }
        }
        var s = wx.tcUtil.get(p, "page.window.whiteScreenTime", 2500);
        v = setTimeout((function() {
          (0, a.ev)(p.path, 2e3, "页面白屏", p, "小程序公共监控上报", "页面异常")
        }), s)
      }
    }
    if (p.query.innerRefid && (getApp().globalData.innerRefid = p.query.innerRefid), u.length >= 10) {
      var f = [];
      u.forEach((function(e, t) {
        e && f.push(e.route)
      })), (0, a.ev)(p.path, 2e3, "page_over", JSON.stringify(f), "小程序公共监控上报", "页面异常")
    }
    if (wx.tcNowPath = p.path, (0, i.dealImgStart)(p), "autoReLaunch" == p.openType && !__wxConfig.pages.includes(p.path)) {
      var d = "/page/home/index/index";
      if (/^https:\/\//.test(p.path)) {
        var l = wx.tcUtil.JsonToQuery(p.query || {});
        d = "/page/home/webview/webview?src=" + encodeURIComponent(p.path + "?" + l)
      }
      /^https%3A%2F%2F/.test(p.path) && (d = "/page/home/webview/webview?src=" + p.path), wx.reLaunch({
        url: d
      })
    }
  } catch (e) {}
  try {
    (0, e.onRouteTime)(p), (0, t.appRouteRequest)(p), (0, n.reportLive)(p), (0, o.setPagesInfo)(p)
  } catch (e) {}
  getApp().appGlobalEvent.emit("appRouteEvent", p)
}));