function e() {
  var e;
  return (e = wx.tn.AsyncModWrap).invokeMethod.apply(e, arguments)
}
exports.__esModule = !0;
var r = require("../common/validateStatus.js"),
  t = require("./failResponse.js");
exports.onResponseNeedRetry = function(i) {
  var o = (i = i || {}).statusCode,
    a = i.data,
    n = i.config;
  return r.validateStatus(o, a) ? void(n && n.limiterLayer && "serviceLimiter" === n.retryType && e("serviceLimiter", i)) : function(r) {
    var i = r.config;
    if (i && +i.preloadType < 2 && !i.websocket) {
      var o = t.getCustomStatusCode(r).customErrorCode,
        a = i.retryErrorCodeMap;
      if ("ANTI_CRAWLER_ACTION_1" === o) return e("antiCrawlerHandler", r);
      if ("WX_SYS_LIMIT_PROMPT" === o) return e("serviceLimiter", r);
      if (a && a[o] > 0) return i.retry = a[o], i.retryType = "SERVICE_NEED_RETRY", i.retryCount < a[o]
    }
  }(i)
};