function e(e) {
  return "shadowInstance" === e.ctx.type && wx.tn.lastPage || e.ctx
}
var n = function() {
    return wx.tn.tsCommon.__assign.apply("", arguments)
  },
  t = require("../../utils/helper.js"),
  o = t.isXapi,
  i = t.isPreventSpiderApi,
  r = require("../../../../../hotel/config/common/version.js"),
  a = require("../../../common/intlinfo.js").getIntlInfo,
  u = require("../../../common/regionType.js").calcRegionType;
module.exports = {
  createDefaultHeader: function() {
    return n({
      "X-Requested-With": "XMLHttpRequest",
      "content-type": "application/json",
      busiline: "xcx_hotel"
    }, function() {
      var e = wx.tn.getShadowInstance(),
        n = {},
        t = e.systemInfo;
      n = {
        osVersion: t.system,
        WEIXINVersion: t.version,
        APPVersion: r.APPVersion,
        PubAPPVersion: r.pubAppVersion
      }, "SDKVersion,model,brand,platform,language,windowHeight,windowWidth".split(",").forEach((function(e) {
        n[e] = t[e] || ""
      })), n.devicePixelRatio = n.pixelRatio = t.pixelRatio || t.devicePixelRatio || 1;
      var o = t.safeArea;
      return o && "bottom,height,left,right,top,width".split(",").forEach((function(e) {
        n["safe-area-" + e] = o[e] || ""
      })), n
    }())
  },
  setRequestHeader: function(n) {
    try {
      n.header = n.header || {},
        function(e) {
          e.header.Cookie = wx.elong_api.getAllCookie()
        }(n),
        function(e) {
          var n = e.ctx.$basicState;
          e.header.networkType = n.networkType || "unknown", e.header.wallet = n.wallet || 0, e.header.scene = n.scene || ""
        }(n),
        function(n) {
          var t = e(n) || {};
          n.header.ElongReferer = t.is || t.route || "unknown"
        }(n),
        function(e) {
          e.header.perload = e.preloadType || 0
        }(n),
        function(e) {
          var n = e.header.appfrom;
          e.header.appfrom = n || e.ctx.getAppfrom()
        }(n),
        function(e) {
          e.header["Region-Type"] = u(e.ctx)
        }(n),
        function(e) {
          o(e.url) && (e.header["el-traceid"] = +new Date + "-" + wx.elong_utils.guid())
        }(n),
        function(n) {
          n.header["el-pvid"] = n.pvid;
          var t = e(n) || {},
            o = t.$route,
            i = t.$referer,
            r = t.route,
            a = o && o.name || r,
            u = i ? i.name : "";
          n.header.pt = a || "unknown", n.header.rfPt = u || "unknown"
        }(n),
        function(n) {
          var t = e(n);
          t && t.getBusinessScene && (n.header.businessscene = t.getBusinessScene() || "")
        }(n),
        function(e) {
          e.header.vc = encodeURIComponent(wx.elong_api.getCache("__userViewCity__") || "")
        }(n),
        function(e) {
          e.header.countrycode = wx.elong_api.getCache("currentCountryCode") || ""
        }(n),
        function(e) {
          if (e.euid) {
            var n = wx.elong_api.getEStorage("encryptUnionId");
            n && (e.header["el-euid"] = n)
          }
          e.header["el-auid"] = wx.tcUtil.getUser().aesUnionId || ""
        }(n),
        function(e) {
          e.header.deviceid = wx.elong_api.getCookie("H5CookieId") || ""
        }(n),
        function(e) {
          wx.tn.AsyncModWrap.invokeMethod("setXapiHuiduHeader", e)
        }(n),
        function(e) {
          e.header["el-intl"] = wx.elong_utils.jsonStringify(a()) || ""
        }(n),
        function(e) {
          var n = wx.elong_api,
            t = e.url;
          if (t && i(t)) {
            var o = r.dvVersion,
              a = n.getCache(o);
            a || (a = n.getEStorage(o) || ""), a && (n.setCache(o, a), e.header.dv = a)
          }
        }(n),
        function(e) {
          e.retryCount && (e.header.retryCount = e.retryCount)
        }(n),
        function(e) {
          var n = wx.elong_api.getCache("webpFailCount") || 0;
          n > 0 && (e.header["webp-fail-count"] = n)
        }(n), n.header["Region-Type"] <= 0 && (n.header.userHitAbTestResultMap = JSON.stringify({}))
    } catch (e) {}
  }
};