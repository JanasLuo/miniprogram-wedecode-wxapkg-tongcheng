var e = require("../../../../../../@babel/runtime/helpers/typeof");

function t() {
  var e;
  return (e = wx.tn.AsyncModWrap).invokeMethod.apply(e, arguments)
}
exports.__esModule = !0;
var n = require("../../../common/getHttpAgentInfo.js"),
  o = require("../../../common/pvid.js"),
  r = require("../../../../../../fw/lib/apis/request");
exports.baseInterceptors = function(a) {
  var u = a.ctx,
    i = u.$utils,
    p = u.$api,
    d = +i.get(a, "data.isOutLand") || 0;
  d >= 0 && u.getRegionType(d), null != a.preloadType && i.isNumber(a.preloadType) || (a.preloadType = +i.get(a, "data.preloadType") || 0), !0 === a.onUnloadAbort && (a.canAbort = a.onUnloadAbort), a.preloadType > 0 && (a.onUnloadAbort = a.canAbort = !1, a.retry = 0), a.requestQueueCount = r.getRequestCount();
  var s = a.data;
  if (s && "object" == e(s) && ("GET" === (a.method || "get").toUpperCase() && (s = function(e) {
      return Object.keys(e).forEach((function(t) {
        var n = e[t];
        (null == n || "undefined" === n || !1 === n) && (e[t] = "")
      })), e
    }(s)), a.data = i.cloneJson(s || {})), function(e) {
      e.httpAgentInfo && (e.data || (e.data = {}), e.data.httpAgentInfo = n.getHttpAgentInfo())
    }(a), function(e, t) {
      var n = "shadowInstance" === t.type,
        r = wx.tn.lastPage || {},
        a = n ? r : t,
        u = a.__pvid__ || t.__pvid__,
        i = (a.$route || {}).path || a.route || r.route || "";
      e.pagePath = i, e.sourcePvid = u, e.sourcePt = (wx.tn.findRouteConfig(i) || {}).name || i, e.pvid || (e.pvid = +e.preloadType > 0 ? o.getPvidByPreload(e) : u)
    }(a, u), t("changeNewXapiUrl", a), t("serviceBeforeUrl", a), a.disableGateway = !0, t("serviceUpdateTimeout", a), !p.getCookie("AUTH_UNIONID") && 1154 != +u.getScene()) {
    var c = function() {
      return a
    };
    return u.userInfo.login().then(c).catch(c)
  }
  return a
};