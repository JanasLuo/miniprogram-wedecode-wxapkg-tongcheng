var e = require("../../../../../../@babel/runtime/helpers/typeof");
var t = function() {
  return wx.tn.tsCommon.__assign.apply("", arguments)
};
exports.__esModule = !0, exports.responseProfile = function(r) {
  var _ = r.__isError__,
    n = r.__fromCache__,
    a = r.profile;
  try {
    _ || n || "object" != e(a) || function(e, r, _) {
      var n = {};
      ["RequestStart", "DispatchRequest", "RunNextTask", "CheckCacheStart", "ReadJsonTimes", "CheckCacheEnd", "EncryptSignStart", "EncryptSignEnd", "WxRequestStart", "HeaderReceivedTime", "WxRequestEnd", "RequestSuccess", "SaveCacheStart", "WriteJsonTimes", "SaveCacheEnd", "RespAfterStart", "RespAfterEnd", "RequestEnd"].forEach((function(e) {
        n[e = "__" + e + "__"] = _[e] || 0
      })), n.__ReqTime__ = n.__EndTime__ - n.__StartTime__, e.profile = t({}, r || {}, n, {
        reqTime: n.__ReqTime__,
        reqEnd: _.__EndTime__,
        reqStart: _.__StartTime__
      })
    }(r, a, r.config)
  } catch (e) {}
  return r
};