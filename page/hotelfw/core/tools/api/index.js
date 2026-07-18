var e = function() {
  return wx.tn.tsCommon.__importDefault.apply("", arguments)
};
exports.__esModule = !0;
var t = require("./cookie.js"),
  r = require("../service/common/cache-manager.js"),
  o = e(require("../../../../hotel/config/common/deviceId.js")),
  c = require("./serverTime.js"),
  i = e(require("../../../js/utils/isGAT.js")),
  n = require("../../../js/utils/getcitytype.js"),
  a = require("../../common/clean-auth-data.js"),
  u = require("../../common/setPageSource.js");
exports.createApi = function(e, s) {
  var l = e.setStorageSync;
  return (e = e.extend({
    setStorageSync: function(e, t) {
      try {
        l.call(this, e, t)
      } catch (e) {}
    },
    getStorageByMultiKeys: function(e) {
      var t = (wx.tn.getShadowInstance().systemInfo || {}).platform,
        r = "ohos" !== (void 0 === t ? "" : t);
      return (r && wx.tcUtil.batchGetStorageSync ? wx.tcUtil.batchGetStorageSync(e) : r && wx.batchGetStorageSync ? wx.batchGetStorageSync(e) : e.map((function(e) {
        return wx.getStorageSync(e)
      }))).find((function(e) {
        return null != e && "" !== e
      }))
    },
    getCookie: t.getCookie,
    setCookie: t.setCookie,
    getAllCookie: t.getAllCookie,
    removeCookie: t.removeCookie,
    clearCookie: t.clearCookie,
    setResponseCookie: t.setResponseCookie,
    removeServiceCache: r.removeServiceCache,
    clearAllServiceCache: r.clearAllServiceCache,
    setPageSourceCookie: u.setPageSourceCookie,
    getServerTime: c.getServerTime,
    setServerTime: c.setServerTime,
    getDeviceId: o.default,
    isGAT: i.default,
    getCityType: n.getCityType,
    cleanAuthData: a.cleanAuthData,
    navigateBack: function(e) {
      return s.$router.back(e)
    },
    navigateTo: function(e) {
      return s.$router.push(e)
    },
    redirectTo: function(e) {
      return s.$router.replace(e)
    },
    switchTab: function(e) {
      return s.$router.switchTab(e)
    },
    reLaunch: function(e) {
      return s.$router.reLaunch(e)
    },
    showModal: function(e) {
      return wx.tn.AsyncModWrap.invokeMethod("commonShowModal", e) || wx.showModal(e)
    }
  })).bindCtx(s)
};