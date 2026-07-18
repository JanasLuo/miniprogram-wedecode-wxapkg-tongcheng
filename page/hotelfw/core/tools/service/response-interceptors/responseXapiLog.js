exports.__esModule = !0;
var e = require("../common/xapiLog.js");
exports.responseXapiLog = function(r) {
  try {
    (function(e) {
      var r = e.config,
        o = e.profile,
        i = void 0 === o ? {} : o,
        t = r.__headerReceivedTime__,
        n = r.__StartTime__,
        s = r.__EndTime__;
      r.ttfb = t ? t - n : -1, r.reqTime = s - n, r.responseSize = i.receivedBytedCount || 0
    })(r), setTimeout((function() {
      return e.xapiLog(r)
    }), 0)
  } catch (e) {
    console.warn("responseXapiLog error:", e)
  }
  return r
};