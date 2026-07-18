function e(e, t) {
  !e.userInfo && (e.sessionId = a.trainSessionId), e.channel = "TC", e.params ? e.params.tid = r.trainStore.getStore("tTraceId") : e.tid = r.trainStore.getStore("tTraceId"), (0, n.request)({
    url: "https://apmfront.17u.cn/iflightfeprofile/" + t,
    data: e,
    method: "POST"
  })
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.tmodeAppear = exports.tpageAppear = exports.tModuleEvent = exports.tModuleTrace = exports.tPageTrace = void 0;
var t = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var o = arguments[t];
      for (var n in o) Object.prototype.hasOwnProperty.call(o, n) && (e[n] = o[n])
    }
    return e
  },
  o = require("version"),
  n = require("../../../flightcommon/tq/tq"),
  r = require("../store/store"),
  i = require("../../new/store/storage.js").storage,
  a = getApp().trainGlobalData || {};
a.if_mw = [];
exports.tPageTrace = function(n) {
  try {
    var r, c = {},
      s = {},
      u = n(),
      p = u.code,
      l = void 0 === p ? "" : p,
      d = getCurrentPages(); - 1 == ["xcx_TBook1", "xcx_TBook15", "xcx_TBook2", "xcx_TBook3"].indexOf(l) || a.trainSessionId || (a.trainSessionId = "TCTUT" + (Date.now() + Math.random().toString(36).substr(3, 10))), wx.getSystemInfo({
      success: function(e) {
        if (c.brand = e.brand || "", c.model = e.model || "", c.language = e.language || "", e.system) {
          var t = e.system.split(" ");
          c.system = t[0] || "", c.version = t[1] || ""
        }
        c.ip = "", c.country = "", c.provice = "", c.city = "", c.nsp = "", s.sdkv = e.SDKVersion || ""
      }
    }), wx.getNetworkType({
      success: function(e) {
        c.network = e.networkType || ""
      }
    }), wx.onNetworkStatusChange((function(e) {
      e.isConnected && (c.network = e.networkType || "")
    }));
    var g = wx.getAccountInfoSync();
    s.plat = "xcx", s.env = g.miniProgram.envVersion, s.version = o.WXAPPVersion, r = {
      unionId: i.get("tongcheng.unionid") || "",
      openId: i.get("tongcheng.openid") || "",
      memberId: i.get("tongcheng.memberid1") || "",
      longkey: "",
      sessionId: a.trainSessionId,
      referer: d[d.length - 2] ? d[d.length - 2].route : "",
      application: s,
      device: c
    }, e(t({}, u, {
      userInfo: r
    }), "tpage")
  } catch (e) {
    console.log("页面加载埋点失败")
  }
}, exports.tModuleTrace = function(o) {
  try {
    var n = o();
    n.eventCode = "load", e(t({}, n), "tevent")
  } catch (e) {
    console.log("模块加载埋点失败")
  }
}, exports.tModuleEvent = function(o) {
  try {
    var n = o();
    n.eventCode = "click", e(t({}, n), "tevent")
  } catch (e) {
    console.log("模块点击埋点失败")
  }
}, exports.tpageAppear = function(e, t) {
  try {
    setTimeout((function() {
      e.createSelectorQuery().select("#page-appear").boundingClientRect((function(e) {
        (0, n.report)(function(e, t, o) {
          return t in e ? Object.defineProperty(e, t, {
            value: o,
            enumerable: !0,
            configurable: !0,
            writable: !0
          }) : e[t] = o, e
        }({}, t, 1 * !!e))
      })).exec()
    }), 500)
  } catch (e) {
    console.log(e, "埋点失败")
  }
}, exports.tmodeAppear = function(e) {
  var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
    o = arguments[2];
  try {
    var r = void 0,
      i = a.if_mw;
    r && clearTimeout(r), t.length && (r = setTimeout((function() {
      var r = e.createSelectorQuery();
      t.forEach((function(e) {
        r.select("#" + e).boundingClientRect()
      })), r.exec((function(e) {
        var t = [];
        e.length && e.map((function(e) {
          e && -1 == i.indexOf(e.id) && (o && (e.id = e.id.replace(/^[a-z0-9]+_/gi, o + "_")), i.push(e.id), t.push(e.id))
        })), t.length && (0, n.report)({
          if_mw: t.join("|")
        })
      }))
    }), 500))
  } catch (e) {
    console.log(e, "埋点失败")
  }
};