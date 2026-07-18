function t(t, e) {
  return function() {
    var a = this,
      n = (t && t.apply(a, arguments), e && e.apply(a, arguments));
    return n
  }
}

function e(t) {
  return null == t ? String(t) : w[m.call(t)] || "object"
}

function a(t) {
  return "object" == e(t)
}

function n() {
  try {
    g = r().globalData.TCsectoken || ""
  } catch (t) {}
  return g
}

function r(t) {
  return getApp() || wx.tcUtil.getApp()
}

function o(t) {
  try {
    var e = t.nowPagePath || wx.tcNowPath || "none",
      a = t.url.match(b)[1] || "";
    h().ev(e, 2e3, "new-容灾降级信息", t.res + "^" + t.url + "^" + (Date.now() - t.start) + "^" + e + "^" + v[a], "小程序公共监控上报", "接口数据监控"), "fail" == t.res && wx.reportEvent("offline_demotion", {
      label: "demotion",
      value: t.res + v[a],
      req_url: t.url,
      pagename: e,
      timeconsuming: t.start && Date.now() - t.start || 0
    })
  } catch (t) {}
}

function i(t) {
  return f || (f = require("./util").requestData), new Promise((function(e, a) {
    f({
      url: "https://" + t + "/rest/n/system/speed",
      methods: "get",
      priority: 1,
      disableGateway: !0,
      timeout: 3e3,
      success: function(t) {
        setTimeout((function() {
          e && e(Date.now() - t._startTime)
        }), 10)
      },
      fail: function(t) {
        e && e("fail")
      }
    })
  }))
}

function c(t, e, n, r) {
  var o = Date.now(),
    i = o - r,
    c = getCurrentPages(),
    s = "pageNo";
  if (c && c.length && (s = c[c.length - 1] && c[c.length - 1].route || s), "https://wx.17u.cn/wireless/monitor/wx/common/event" != t.url && "https://wx.17u.cn/wireless/monitor/wx/common/compressevent" != t.url) {
    var u = "request_fail";
    t && "active" == t.isAbort && (u = "request_abort"), h().ev(s, 2e3, u, JSON.stringify({
      url: t.url,
      method: t.method,
      data: a(t.data) ? JSON.stringify(t.data) : t.data || "",
      apmat: n,
      _res_start: r,
      _res_end: o,
      _res_time: i,
      errormsg: e
    }), "小程序公共监控上报", "接口数据监控")
  } else wx.reportAnalytics("request_fail", {
    request_fail: "",
    url: t.url,
    method: t.method,
    data: a(t.data) ? JSON.stringify(t.data) : t.data || "",
    apmat: n,
    _res_start: r,
    _res_end: o,
    _res_time: i,
    errormsg: a(e) ? JSON.stringify(e) : e || ""
  })
}
var s = require("./config"),
  u = void 0,
  l = void 0,
  h = function() {
    return l = l || require("./common.js")
  },
  p = "",
  f = "",
  w = {},
  m = w.toString;
"Boolean Number String Function Array Date RegExp Object Error".split(" ").forEach((function(t, e) {
  w["[object " + t + "]"] = t.toLowerCase()
}));
var g = "",
  x = 0,
  d = {},
  y = {
    "wx.17u.cn": "wxcdn.17u.cn",
    "quic-hotel.17u.cn": "quic-hotelcdn.17u.cn",
    "quic-hotelhuo.17u.cn": "quic-hotelcdn.17u.cn",
    "quic-xlog-txy.elong.com": "quic-xlog-txycdn.elong.com",
    "train.17u.cn": "traincdn.17u.cn"
  },
  v = {},
  b = /^(?:https?:\/\/)?(?:[^@\n]+@)?(?:www\.)?([^:\/\n?]+)/,
  q = 0,
  _ = {
    "wx.17u.cn": !0,
    "quic-hotel.17u.cn": !0,
    "quic-xlog-txy.elong.com": !0,
    "train.17u.cn": !0
  },
  D = {
    request: function(e) {
      var a = function() {
          p = p || wx.tcUtil.getUser().openId || "";
          var t = new Date,
            e = t.getFullYear(),
            a = t.getMonth() + 1,
            n = t.getDate(),
            r = t.getHours(),
            o = t.getMinutes(),
            i = "" + e + (10 > a ? "0" + a : a) + (10 > n ? "0" + n : n) + (10 > r ? "0" + r : r) + (10 > o ? "0" + o : o),
            c = parseInt(1e6 * Math.random()) + "";
          return c = c.length >= 6 ? c : ("000000" + c).substr(c.length), p + "|" + i + "|" + c
        }(),
        u = Date.now(),
        l = e.url.match(b)[1] || "";
      if (e.canDomainDemotion) {
        try {
          q = q || wx.tcUtil.get(r(), "globalData.comConfigData.domainSwitch", 0)
        } catch (t) {}
        if (2 > q) {
          var f = e.url,
            w = y[l] || "";
          v[l] && w && (e.url = f.replace(l, w), e.demotion = !0)
        }
      }
      _[l] && (e.enableQuic = !0), e.header = Object.assign({
        apmat: a,
        TCReferer: encodeURIComponent(wx.tcNowPath || ""),
        TCSecTk: g || n(),
        TCxcxVersion: s.appVersion
      }, e.header || {});
      var m = function() {
        var t = "";
        try {
          var e = r() || {},
            a = wx.tcUtil.get(e, "globalData.PrivacyInfo", {});
          a.hasOwnProperty("agree") && (t = a.agree ? "1" : "2")
        } catch (t) {}
        return t
      }();
      m && (e.header.TCPrivacy = m), e.fail = t(e.fail || function(t) {}, (function(t) {
        c(e, t, a, u), x++, e.demotion && o({
          url: e.url,
          res: "fail",
          start: u
        }), l && y[l] && (d[l] = (d[l] || 0) + 1, 10 == d[l] && 2 > q && function() {
          var t = function(t) {
            if (y[t] && !v[t]) {
              var e = i(t),
                a = i(y[t]);
              Promise.all([e, a]).then((function(e) {
                var a = 0;
                if ("fail" != e[1] && ("fail" == e[0] ? a = 1 : e[0] > 1e3 && e[1] < 2e3 && e[0] - e[1] > 200 && (a = 2)), a) try {
                  delete d[t]
                } catch (t) {}
                v[t] = a, wx.reportEvent("offline_network", {
                  unionid: wx.tcUtil.getUser().unionId || "",
                  fail_url: t,
                  fail_info: a
                }), h().ev("nowPage", 2e3, "容灾降级测速", t + "^" + a, "小程序公共监控上报", "接口数据监控")
              })).catch((function(t) {
                console.log(t)
              }))
            }
          };
          for (var e in d) t(e)
        }())
      })), e.success = t(e.success || function(t) {}, (function(t) {
        200 != t.statusCode && c(e, t, a, u), x = 0, l && d.hasOwnProperty(l) && delete d[l], e.demotion && o({
          url: e.url,
          res: "success",
          start: u
        })
      }));
      var D = e.complete;
      return e.complete = function(t) {
        e.url.indexOf("/rest/n/system/speed") && ((t = t || {})._startTime = u), D && D(t);
        var a = r().globalData.serviceAbnormal;
        10 == x ? (a.requestFail = !0, a.event()) : 10 > x && a.requestFail && (a.requestFail = !1, a.event()), C.report(t, e.url)
      }, C.setOption(e), e
    }
  },
  C = {
    ab: "",
    isWeak: !1,
    urlHash: {},
    defData: ["https://wx.17u.cn/xcxhomeapi/search/memberinfo", "https://wx.17u.cn/abtesting/wxsvc/shunt/all", "https://wx.17u.cn/appapi/map/getaddress", "https://wx.17u.cn/xcxhomeapi/home/converge", "https://wx.17u.cn/xcxhomeapi/aggregator/index", "https://wx.17u.cn/homemarketapi/aggregator/index", "https://wx.17u.cn/xcxhomeapi/order/triporder", "https://wx.17u.cn/homeapi/trainsearch/querytrainhotcitylist", "https://wx.17u.cn/homeapi/trainsearch/querytrainallcitylist", "https://wx.17u.cn/homeapi/trainsearch/querytraindropdownlist", "https://wx.17u.cn/homeapi/flightsearch/queryflighthotcity", "https://wx.17u.cn/homeapi/flightsearch/queryflightallcity", "https://wx.17u.cn/homeapi/flightsearch/searchdropdown", "https://wx.17u.cn/xcxhomeapi/Calendar/DomesticCalendar", "https://wx.17u.cn/xcxhomeapi/search/searchallhistory", "https://wx.17u.cn/xcxhomeapi/search/SearchGuess", "https://wx.17u.cn/xcxhomeapi/Search/SearchHelp", "https://wx.17u.cn/xcxhomeapi/search/searchhotlist", "https://wx.17u.cn/xcxhomeapi/search/SearchAll", "https://wx.17u.cn/wechatmypubapi/myInfo/memberInfo", "https://wx.17u.cn/xcxpubapi/myinfo/headshow", "https://wx.17u.cn/wechatmypubapi/myInfo/headInfo", "https://wx.17u.cn/wechatmypubapi/myInfo/memberExtendInfo", "https://wx.17u.cn/wechatmypubapi/myInfo/headShow", "https://wx.17u.cn/wechatmypubapi/myInfo/orderRemind", "https://wx.17u.cn/membermessageuserapi/message/red"],
    defPcData: ["https://wx.17u.cn/wechatappapi/wxGateway/device/upload", "https://wx.17u.cn/xcxhomeapi/home/screen", "https://quic-hotel.17u.cn/api/new/order/comment/status", "https://quic-hotel.17u.cn/api/main/flow/detail/data", "https://wx.17u.cn/wechatappapi/wxUser/login", "https://wx.17u.cn/appapi/wxuser/login/2", "https://train.17u.cn/trainbffapi/miles/voucherExchange"],
    flag: 0,
    emitGlobalEvent: function() {
      try {
        wx.tcUtil.getApp().appGlobalEvent.emit("riskEvent")
      } catch (t) {}
    },
    getConfig: function(t) {
      var e = null,
        a = {};
      if (t && t.fetchedData) try {
        e = JSON.parse(t.fetchedData), wx.comPreConfig = e, this.emitGlobalEvent(), console.log("gateway_config", e)
      } catch (t) {}(e && e.gatewayUrls ? e.gatewayUrls : this.defData).forEach((function(t) {
        a[t.toLocaleLowerCase()] = 1
      })), this.urlHash = a
    },
    getPcConfig: function(t) {
      var e = wx.tcUtil.getSystemInfoSync() || {},
        a = e.platform && ("windows" == e.platform || "mac" == e.platform),
        n = e.SDKVersion && h().compareVersion(e.SDKVersion, "3.5.5") >= 0;
      if (a && n) {
        var r = t && t.pcGatewayUrls ? t.pcGatewayUrls : this.defPcData,
          o = {};
        r.forEach((function(t) {
          o[t.toLocaleLowerCase()] = 1
        })), wx._pcGatewayUrlHash = o
      }
    },
    getNet: function(t) {
      var e = (t.networkType || "").toLocaleLowerCase();
      this.isWeak = !{
        wifi: 1,
        "4g": 1,
        "5g": 1
      } [e], this.getAB()
    },
    ajaxConfig: function() {
      var t = this;
      wx.tcfw.request({
        method: "get",
        url: "https://wx.17u.cn/xcxpubapi/config/get?key=xcx.common.config&t=" + Date.now(),
        complete: function(e) {
          var a = e.data;
          a && (wx.comPreConfig = a, t.emitGlobalEvent(), console.log("comPreConfig", a))
        }
      })
    },
    event: function(t) {
      "devtools" != (wx.tcUtil.getSystemInfoSync() || {}).brand && h().ev(wx.tcNowPath || "none", 2e3, "获取预拉取数据", t, "微信同程入口-首页-小程序", "公共")
    },
    getAB: function() {
      if (!this.flag && this.isWeak) {
        this.flag = 1;
        var t = "expt_1739431218",
          e = (u = u || require("./userInfo")).getWeABTest([t], ["20241226_gateway_info"]);
        this.ab = e[t] || "Z"
      }
    },
    report: function(t, e) {
      if (e = (e.split("?")[0] || "").toLocaleLowerCase(), {
          A: 1,
          B: 1
        } [this.ab] && this.urlHash[e] && this.isWeak) {
        var a = t.profile || {};
        a.ab = this.ab, a.url = e, a.alltime = Date.now() - t._startTime, a._startTime = t._startTime, a.isSuccess = "200" == t.statusCode;
        var n = (t.header || {})["x-wx-fallback"] || "";
        a.fallback = n, a.isSuccess || (a = Object.assign({}, a, t)), h().ev(wx.tcNowPath || "none", 2e3, "微信安全网关数据", JSON.stringify(a), "微信同程入口-首页-小程序", "公共"), wx.reportEvent && wx.reportEvent("gateway_weak", {
          ab: a.ab,
          req_time: a.alltime,
          req_url: a.url,
          result: a.isSuccess ? "1" : "0"
        })
      }
    },
    setOption: function(t) {
      var e = t.url.split("?")[0].toLocaleLowerCase();
      t.hasOwnProperty("disableGateway") || this.urlHash[e] && (this.isWeak ? t.disableGateway = "A" != this.ab : t.disableGateway = !0)
    },
    init: function() {
      var t = this;
      wx.onBackgroundFetchData((function(e) {
        t.getConfig(e), wx.trace.ev("onBackgroundFetchData")
      })), wx.getBackgroundFetchData({
        fetchType: "pre",
        success: function(e) {
          t.getConfig(e), wx.trace.ev("getBackgroundFetchData")
        },
        fail: function(e) {
          var a = (e || {}).errMsg || "";
          console.log(a), a.indexOf("fail:not supported") >= 0 && t.ajaxConfig()
        }
      }), this.getPcConfig(), wx.onNetworkStatusChange((function(e) {
        t.getNet(e)
      })), wx.getNetworkType({
        success: function(e) {
          t.getNet(e)
        }
      }), setTimeout((function() {
        !wx.comPreConfig && t.event({
          no: 1
        })
      }), 3e3)
    }
  };
setTimeout((function() {
  C.init()
})), module.exports = {
  request: D.request
};