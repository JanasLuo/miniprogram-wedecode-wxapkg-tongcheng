function e(e, t) {
  !e.userInfo && (e.sessionId = r.sessionId), e.channel = "TC", (0, o.request)({
    url: "https://apmfront.17u.cn/iflightfeprofile/" + t,
    data: e,
    method: "POST"
  })
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.clickModuleTrace = exports.ifReport = exports.ifModuleEvent = exports.ifModuleTrace = exports.ifPageTrace = void 0;
var t = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var o in n) Object.prototype.hasOwnProperty.call(n, o) && (e[o] = n[o])
    }
    return e
  },
  n = require("config"),
  o = require("../../../flightcommon/tq/tq"),
  i = require("../../../../util/config.js"),
  r = getApp().iflightGlobalData,
  c = (exports.ifPageTrace = function(o) {
    try {
      var i, c = {},
        a = {},
        s = o(),
        g = s.code,
        d = void 0 === g ? "" : g,
        u = getCurrentPages(); - 1 == ["xcx_OWBook1", "xcx_multiBook1", "xcx_RTBook1", "xcx_book15", "xcx_book2", "xcx_book25", "xcx_book3"].indexOf(d) || r.sessionId || (r.sessionId = "TCIFUT" + (Date.now() + Math.random().toString(36).substr(3, 10))), wx.getSystemInfo({
        success: function(e) {
          if (c.brand = e.brand || "", c.model = e.model || "", c.language = e.language || "", e.system) {
            var t = e.system.split(" ");
            c.system = t[0] || "", c.version = t[1] || "", r.system = e.system
          }
          c.ip = "", c.country = "", c.provice = "", c.city = "", c.nsp = "", a.sdkv = e.SDKVersion || ""
        }
      }), wx.getNetworkType({
        success: function(e) {
          c.network = e.networkType || ""
        }
      }), wx.onNetworkStatusChange((function(e) {
        e.isConnected && (c.network = e.networkType || "")
      }));
      var f = wx.getAccountInfoSync();
      a.plat = "xcx", a.env = f.miniProgram.envVersion, a.version = n.ifAppVersion, i = {
        unionId: wx.tcfw.getStorageSync("tongcheng.unionid") || "",
        openId: wx.tcfw.getStorageSync("tongcheng.openid") || "",
        memberId: wx.tcfw.getStorageSync("tongcheng.memberid1") || "",
        longkey: "",
        sessionId: r.sessionId,
        referer: u[u.length - 2] ? u[u.length - 2].route : "",
        application: a,
        device: c
      }, e(t({}, s, {
        userInfo: i
      }), "page")
    } catch (e) {
      console.error("页面加载埋点失败", e)
    }
  }, exports.ifModuleTrace = function(n) {
    try {
      var o = n();
      o.eventCode = "load", e(t({}, o), "event")
    } catch (e) {}
  }, exports.ifModuleEvent = function(n) {
    try {
      var o = n();
      o.eventCode = "click", e(t({}, o), "event")
    } catch (e) {}
  }, exports.ifReport = function() {
    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
    try {
      e.channel = "微信小程序", (0, o.request)({
        url: "https://apmfront.17u.cn/iflightfeprofile/report",
        data: e,
        method: "POST"
      }), wx.vibrateShort({
        type: "heavy"
      })
    } catch (e) {}
  }, exports.clickModuleTrace = function(e) {
    try {
      var n = function(n) {
          var o = "";
          s.push(t({}, n, e)), o && clearTimeout(o), s.length >= 10 ? (i({
            baseInfo: r,
            traceData: s
          }), s = []) : (o = setTimeout((function() {
            i({
              baseInfo: r,
              traceData: s
            })
          }), 5e3), s = [])
        },
        i = function(e, t) {
          var i = {
            url: "https://apmfront.17u.cn/iflightfeprofile/click",
            data: e,
            method: "POST"
          };
          "tryAgain" == t && (i.fail = n), (0, o.request)(i)
        },
        r = c(),
        a = [],
        s = [],
        g = "";
      a.push(e), g && clearTimeout(g), a.length >= 10 ? (i({
        baseInfo: r,
        traceData: a
      }, "tryAgain"), a = []) : g = setTimeout((function() {
        i({
          baseInfo: r,
          traceData: a
        }, "tryAgain"), a = []
      }), 800)
    } catch (e) {
      console.log("点击事件埋点失败", e)
    }
  }, function() {
    var e = function() {
        var e = wx.tcUtil.getLocInfo() || {},
          t = wx.tcUtil.get(e, "locationInfo.detail", {}),
          n = t.ad_info,
          o = void 0 === n ? {} : n,
          i = t.address_component,
          r = void 0 === i ? {} : i;
        return 156 != o.nation_code ? {
          country: r.nation,
          province: r.ad_level_1,
          city: r.locality,
          county: r.ad_level_2,
          cityId: e.cityId
        } : {
          country: o.nation,
          province: o.province,
          city: o.city,
          county: o.district,
          cityId: e.cityId
        }
      }() || {},
      t = wx.tcUtil.getSystemInfoSync() || {},
      n = e.city,
      o = e.country,
      c = e.county,
      s = e.province,
      g = e.cityId,
      d = t.SDKVersion,
      u = t.brand,
      f = t.fontSizeSetting,
      l = t.language,
      p = t.model,
      y = t.pixelRatio,
      v = t.platform,
      x = t.screenHeight,
      h = t.screenWidth,
      m = t.system,
      w = t.version;
    return {
      SDKVersion: d,
      appid: 2,
      appv: i.appVersion,
      brand: u,
      cliktime: (new Date).getTime(),
      ct: n,
      ctry: o,
      cty: c,
      pv: s,
      ucityid: g,
      ecrd: wx.elong_api.getStorageSync("elCardNo") || "",
      fontSizeSetting: f,
      language: l,
      model: p,
      oid: wx.tcfw.getStorageSync("tongcheng.openid") || "",
      uid: wx.tcfw.getStorageSync("tongcheng.memberid1"),
      unionid: wx.tcfw.getStorageSync("tongcheng.unionid"),
      pc: wx.tcfw.getStorageSync("_tc_page_pv"),
      pdc: 2012,
      pixelRatio: y,
      platform: v,
      refid: "319527329",
      sc: a(),
      screenHeight: x,
      screenWidth: h,
      sdkid: 4,
      sid: r.sessionId,
      system: m,
      version: w,
      ts: (new Date).getTime()
    }
  }),
  a = function() {
    return wx.tcfw.getStorageSync("_tc_page_uv")
  };