exports.__esModule = !0;
var e = require("../tools/index.js"),
  t = require("../common/can-use-advanced-features.js"),
  s = require("../constant.js"),
  a = require("./common.js"),
  r = null;
exports.getShadowInstance = function() {
  return r || (o = wx.tcfw.getShadowInstance(), n = o.$api, c = o.$utils, (r = Object.create(o)).business = "hotel", r.is = r.route = "hotel/shadowInstance", r.type = "shadowInstance", r.__status__ = "ready", r.$route = {
    name: "shadowInstance",
    path: r.is,
    pvid: c.guid(),
    method: "",
    referer: ""
  }, r.data = Object.freeze({}), r.$utils = e.createUtils(c), r.$api = e.createApi(n, r), r.$router = e.createRouter(r), r.$service = e.createService(r), r.$timeZone = wx.tcfw.createTimeZone(r), r.__pvid__ = r.$route.pvid, r.service = r.$service, r.hotelService = r.$service, r.$timezoneUtil = r.$timeZone, r.userInfo = e.createUserInfo(r), r.setData = r.setState = r.$setData = function() {}, r.$api.setCache(r.business + ".CustomMethodExcludes", s.CustomMethodExcludes), Object.defineProperty(r, "enableAdvancedFeatures", {
    get: t.canUseAdvancedFeatures
  }), Object.assign(r, a.getCommonMethods())), r;
  var o, n, c
};