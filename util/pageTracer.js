function e(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function a() {
  var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
  return new Promise((function(a, t) {
    setTimeout((function() {
      a(!0)
    }), e)
  }))
}

function t(e) {
  wx.getNetworkType({
    success: function(a) {
      m = (a.networkType || "").toLocaleLowerCase(), p.event({
        pagename: w,
        productcode: 2e3,
        category: "小程序公共监控上报",
        action: "网络状态",
        label: e ? "初始信号强度" : "弱网信号强度",
        value: "网络类型：" + a.networkType + "^信号强弱：" + a.signalStrength + "^网络代理：" + a.hasSystemProxy + "^弱网状态：" + a.weakNet
      }).submit(), ("wifi" == m || "4g" == m) && function() {
        var e = wx.getStorageSync("eventLogs") || [];
        wx.setStorage({
          key: "eventLogs",
          data: []
        });
        var a = {},
          t = "https://wx.17u.cn/wireless/monitor/wx/common/compressevent";
        e.length > 30 && (e.length = 30), e.forEach((function(e, n) {
          a._list = (a._list || []).concat(e._list || []), (a = Object.assign({}, e, a))._list.length >= 15 && (o.default.requestData({
            priority: 3,
            url: t,
            method: "POST",
            timeout: 6e3,
            data: encodeURIComponent(JSON.stringify(a))
          }), a = {})
        })), a._list && a._list.length > 0 && (o.default.requestData({
          priority: 3,
          url: t,
          method: "POST",
          timeout: 6e3,
          data: encodeURIComponent(JSON.stringify(a))
        }), a = {})
      }();
      var t = "wifi" == m && (a.signalStrength < -100 || a.weakNet);
      getApp().globalData.canUseCellularNet = t, e && (getApp().globalData.isWeakNetwork = a.weakNet || ""), t && p.event({
        pagename: w,
        productcode: 2e3,
        category: "小程序公共监控上报",
        action: "网络状态",
        label: "wifi降级移动网络",
        value: "信号强弱：" + a.signalStrength + "^网络代理：" + a.hasSystemProxy + "^弱网状态：" + a.weakNet
      }).submit()
    }
  })
}
var n = Object.assign || function(e) {
    for (var a = 1; a < arguments.length; a++) {
      var t = arguments[a];
      for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n])
    }
    return e
  },
  i = e(require("./regenerator-runtime")),
  o = e(require("./util")),
  p = require("eventtracer.js"),
  r = Date.now(),
  g = [],
  w = "",
  s = {};
wx.onAppHide && wx.onAppHide((function(e) {
  var a = Date.now();
  if (g.length) {
    var t = g.splice(0, g.length),
      n = a - r;
    t.forEach((function(e, a) {
      !e.stayTime && e.pagename.indexOf(w) >= 0 && (e.stayTime = n), p.page(e).submit()
    }))
  }
  u({
    path: "exit",
    query: {}
  })
})), wx.onAppShow && wx.onAppShow((function(e) {
  w = e.path, r = Date.now(), u(n({}, e, {
    appShow: !0
  }))
}));
var l, c = 0,
  d = 0,
  u = (l = function(e) {
    return function() {
      var a = e.apply(this, arguments);
      return new Promise((function(e, t) {
        return function n(i, o) {
          try {
            var p = a[i](o),
              r = p.value
          } catch (e) {
            return void t(e)
          }
          return p.done ? void e(r) : Promise.resolve(r).then((function(e) {
            n("next", e)
          }), (function(e) {
            n("throw", e)
          }))
        }("next")
      }))
    }
  }(i.default.mark((function e(t) {
    var o, r, g, w, l, u, m, h;
    return i.default.wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          if (c != p.sessionId && (c = p.sessionId || wx.getStorageSync("_tc_wx_session_id") || 0, d = 0), o = ["page/home/webview/webview", "page/home/webview-ac/webview-ac", "page/flight/order/views/h5webview/h5webview", "page/flight/sky/pages/h5webview/h5webview", "page/flightcommonPages/pages/h5webview/h5webview", "page/iflight/views/webViewModule/webView/webView", "page/iflight/views/webViewModule/customization/customization", "page/iflight/views/webViewModule/setTimesPay/setTimesPay", "page/independent/webview/webview", "page/pubBusiness/views/webview_black/webview_black", "page/train/subway/pages/webView/webView", "page/train/webapp/h5webview/h5webview", "page/mergeTrain/webapp/h5webview/h5webview", "page/mergeTrain/webapp/carWebview/carWebview", "page/mergeTrain/wisdomtravel/webview/webview", "page/mergeTrain/webapp/transfer/pages/webviewNew/webviewNew", "page/newusecar/webview/webview", "page/bus/app/views/webview/index", "page/newbus/src/pages/webview/webview", "page/top/pages/webview/webview", "page/hotel/pages/webcore/index", "page/hotel/pages/webcore/cpc", "page/hotel/pages/webcore/assist", "page/hotel/pages/sweepcode/webview/index"], r = t.path, g = "", w = "", "page/home/index/index" != r && "page/home/shadow/index" != r) {
            e.next = 9;
            break
          }
          return e.next = 8, a();
        case 8:
          w = t.query.tab || getApp().homeComInfo.home_last_tab;
        case 9:
          o.indexOf(r) >= 0 && ((g = decodeURIComponent(t.query.src || t.query.url || t.query.id || "")) || (g = r + "?" + wx.tcUtil.JsonToQuery(t.query))), l = {
            "page/home/": {
              name: "公共",
              id: 2e3
            },
            "page/common/": {
              name: "公共",
              id: 2e3
            },
            "page/components/": {
              name: "公共",
              id: 2e3
            },
            "page/independent/": {
              name: "公共",
              id: 2e3
            },
            "page/live/": {
              name: "公共",
              id: 2e3
            },
            "page/oldPage/": {
              name: "公共",
              id: 2e3
            },
            "page/search/": {
              name: "公共",
              id: 2e3
            },
            "page/template/": {
              name: "公共",
              id: 2e3
            },
            "page/pubBusiness/": {
              name: "度假",
              id: 193
            },
            "page/train/": {
              name: "火车票",
              id: 2016
            },
            "page/traincommon/": {
              name: "火车票",
              id: 2016
            },
            "page/mergeTrain/": {
              name: "火车票",
              id: 2016
            },
            "page/mergeTraincommon/": {
              name: "火车票",
              id: 2016
            },
            "page/hotel/": {
              name: "酒店",
              id: 2001
            },
            "page/hotelfw/": {
              name: "酒店",
              id: 2001
            },
            "page/flight/": {
              name: "机票",
              id: 2002
            },
            "page/iflight/": {
              name: "机票",
              id: 2002
            },
            "page/flightcommon/": {
              name: "机票",
              id: 2002
            },
            "page/flightcommonPages/": {
              name: "机票",
              id: 2002
            },
            "page/top/": {
              name: "景区",
              id: 2003
            },
            "page/scenery/": {
              name: "景区",
              id: 2003
            },
            "page/ship/": {
              name: "船票",
              id: 2045
            },
            "page/usecar/": {
              name: "用车",
              id: 2036
            },
            "page/newusecar/": {
              name: "用车",
              id: 2036
            },
            "page/bus/": {
              name: "汽车票",
              id: 2021
            },
            "page/newbus/": {
              name: "汽车票",
              id: 2021
            },
            "page/AC/": {
              name: "黑鲸",
              id: 2116
            },
            "page/activetemplate/": {
              name: "公共",
              id: 2e3
            },
            "page/techcenter/": {
              name: "公共",
              id: 2e3
            }
          }, u = r.split("/"), m = l[u[0] + "/" + u[1] + "/"] || {}, h = {}, "exit" == r && s.path && (h.ready = getApp().globalData.pageRenderInfo[s.path] || !1), s.path && (p.event({
            pagename: s.path,
            productcode: 2e3,
            category: "微信同程入口-首页-小程序",
            action: "公共",
            label: "用户转化漏斗",
            value: "^层级:" + s.pageLevel + "^页面路径:" + s.pagepath + "^停留时长:" + (Date.now() - s.start) + "^appshow:" + (s.appShow || "") + "^h5:" + s.h5 + "^tab:" + s.tab + "^项目:" + s.name + "^id:" + s.id + "^renderer:" + (s.renderer || "") + "^opentype:" + (s.openType || "") + "^ready:" + (getApp().globalData.pageRenderInfo[s.path] || !1),
            expandfield: s.expandfield || ""
          }).submit(), delete getApp().globalData.pageRenderInfo[s.path]), ("page/home/index/index" == r || "page/home/shadow/index" == r) && (m = {
            0: {
              name: "火车票",
              id: 2016
            },
            1: {
              name: "机票",
              id: 2002
            },
            3: {
              name: "酒店",
              id: 2001
            },
            2: {
              name: "汽车票",
              id: 2021
            },
            33: {
              name: "用车",
              id: 2036
            },
            24: {
              name: "景区",
              id: 2003
            }
          } [w + ""] || m), s = n({}, t, {
            pagepath: r,
            pageLevel: ++d,
            start: Date.now(),
            h5: g,
            tab: w,
            name: m.name || "",
            id: m.id || "",
            expandfield: wx.tcUtil.JsonToQuery(t.query || {})
          }), "exit" == r ? (p.event({
            pagename: s.path,
            productcode: 2e3,
            category: "微信同程入口-首页-小程序",
            action: "公共",
            label: "用户转化漏斗",
            value: "^层级:" + s.pageLevel + "^页面路径:" + s.pagepath + "^停留时长:0^ready:" + (1 == s.pageLevel || h.ready || !1),
            expandfield: s.expandfield,
            immediately: !0
          }).submit(), s = {}) : getApp().globalData.nowPathInfo = {
            path: g ? r : r + "?" + s.expandfield,
            h5: g,
            project: s.name
          };
        case 19:
        case "end":
          return e.stop()
      }
    }), e, this)
  }))), function(e) {
    return l.apply(this, arguments)
  });
wx.onLazyLoadError && wx.onLazyLoadError((function(e) {
  var a = getCurrentPages();
  if (a && a.length) {
    var t = a[a.length - 1] && a[a.length - 1].route || "pageNo";
    p.event({
      pagename: t,
      productcode: 2e3,
      category: "小程序公共监控上报",
      action: "微信前端js报错",
      label: "异步组件加载失败",
      value: e
    }).submit()
  }
}));
var m = "";
wx.onNetworkStatusChange && wx.onNetworkStatusChange((function(e) {
  m = e.networkType, p.event({
    pagename: w,
    productcode: 2e3,
    category: "小程序公共监控上报",
    action: "网络状态",
    label: "弱网变化",
    value: "网络连接：" + e.isConnected + "^网络类型：" + e.networkType
  }).submit(), t()
})), setTimeout((function() {
  t(1)
}), 500), module.exports = {
  pushData: function(e) {
    g.push(e)
  },
  onRouteTime: function(e) {
    console.log("页面路由：", e);
    var a = Date.now();
    if (g.length) {
      var t = g.splice(0, g.length),
        n = a - r;
      t.forEach((function(a, t) {
        !a.stayTime && a.pagename.indexOf(w) >= 0 && (a.stayTime = n), a.pagename.indexOf(e.path) < 0 ? p.page(a).submit() : g.push(a)
      }))
    }
    if ("autoReLaunch" != e.openType && "appLaunch" != e.openType && u(e), "autoReLaunch" == e.openType || "appLaunch" == e.openType) {
      var i = wx.getEnterOptionsSync();
      i && i.path != e.path && u(e), p.event({
        pagename: e.path,
        productcode: 2e3,
        category: "微信同程入口-首页-小程序",
        action: "公共",
        label: "小程序启动信息",
        value: e
      }).submit();
      var o = getApp().globalData.scene;
      if (1194 == o && "page/home/index/index" == e.path ? getApp().globalData.iOSFromDesktop = !0 : getApp().globalData.iOSFromDesktop = !1, (getApp().globalData.iOSFromDesktop || 1023 == o) && p.event({
          pagename: e.path,
          productcode: 2e3,
          category: "微信同程入口-首页-小程序",
          action: "公共",
          label: "加桌",
          value: "进入场景：桌面"
        }).submit(), [1007, 1008, 1044, 1096, 1160, 1036, 1208, 1154, 1155].indexOf(o) >= 0) {
        var s = function(e) {
          var a = e.path,
            t = e.query || {},
            n = "",
            i = t.shareUrl;
          if (i) {
            a = decodeURIComponent(i), n = a;
            var o = a.split("?");
            t = wx.tcUtil.QueryToJson(o[1] || ""), a = o[0]
          } else n = a + "?" + wx.tcUtil.JsonToQuery(t);
          if (["page/home/webview/webview", "page/home/webview-ac/webview-ac", "/page/home/webview/webview", "/page/home/webview-ac/webview-ac"].indexOf(a) >= 0) {
            try {
              a = decodeURIComponent(t.src || "") || a
            } catch (e) {}
            a = a.split("?")[0]
          }
          return {
            p: a,
            fullP: n
          }
        }(e);
        p.event({
          pagename: e.path,
          productcode: 2e3,
          category: "微信同程入口-首页-小程序",
          action: "公共",
          label: "分享进入",
          value: s.p,
          expandfield: s.fullP
        }).submit()
      }
    }
    w = e.path, r = a;
    var l = {
      "page/mergeTrain/preload/list/list": "list-route-train",
      "page/flight/views/book1/book1": "list-route-flight"
    };
    l[w] && "navigateBack" != e.openType && wx.setStorage({
      key: l[w],
      data: {
        time: wx.tcDate().format(),
        path: "/" + w + "?" + wx.tcUtil.JsonToQuery(e.query || {})
      }
    })
  },
  funnelLog: u
};