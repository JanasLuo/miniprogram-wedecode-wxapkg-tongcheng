Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e, t = require("../../../../util/config.js"),
  n = require("config"),
  r = require("trace"),
  o = require("../../../flightcommon/tq/tq"),
  i = require("../store/store"),
  a = require("../../../../util/userInfo"),
  s = (e = a) && e.__esModule ? e : {
    default: e
  },
  u = require("../../../flightcommon/wk/index"),
  c = function(e) {
    var o = {},
      i = {
        refId: (0, r.getIfGD)().wxrefid || getApp().globalData.wxrefid || e.refId || e.refid,
        appVersion: n.ifAppVersion,
        tcVersion: t.appVersion + "|" + t.versionTime
      };
    o.openId || (o = wx.tcUtil.getUser()), o.unionId && o.openId || (o.openId = wx.tcfw.getStorageSync("tongcheng.openid"), o.unionId = wx.tcfw.getStorageSync("tongcheng.unionid"), o.aesOpenId = wx.tcfw.getStorageSync("tongcheng.aesOpenId"), o.aesUnionId = wx.tcfw.getStorageSync("tongcheng.aesUnionId")), o.sectoken || (o.sectoken = "wxIflightGetUnionidSectokenNull"), e._g = (new Date).getTime(), Object.assign(e, o, i)
  };
exports.default = {
  ifGetSessionId: function() {
    return u.WuKongJS.getSessionId(wx.tcfw.getStorageSync("tongcheng.openid") || "")
  },
  _setToken: function(e) {
    return c(e), e
  },
  ifRequest: function(e, t) {
    return e.params = e.params || {}, c(e.params), (e.url || "").includes("/iflightbff/") && (delete n.requestHeader["tc-token"], n.requestHeader["t-token"] = 852, n.requestHeader["t-source"] = "native"), new Promise((function(r, a) {
      try {
        (0, o.request)({
          url: e.url || "",
          data: e.params,
          header: n.requestHeader,
          method: e.type || "POST",
          projectId: 2,
          enableQuicTest: !0,
          canDomainDemotion: !0,
          timeout: e.timeout || 3e4,
          success: function(n) {
            var o = n.data.data;
            r("needCode" == t ? n.data : o || n.data);
            var a = i.iflightStore.getStore("IFREPORT_G") || [];
            n.data.g && a.push({
              api: e.url,
              g: n.data.g
            }), i.iflightStore.setStore("IFREPORT_G", a)
          },
          fail: function(e) {
            r({
              code: 500,
              apiErrInfo: e
            })
          }
        })
      } catch (e) {
        console.error(e)
      }
    }))
  },
  ifGetABTest: function(e, t) {
    s.default.getAbTesting(e, (function(e) {
      try {
        t && t(e)
      } catch (e) {
        console.log(e, "getAbTesting")
      }
    }))
  },
  getAbTestPromise: function(e) {
    return s.default.getAbTesting(e)
  },
  TIME_OUT: 3e4,
  assignUserToken: c,
  request: o.request
};