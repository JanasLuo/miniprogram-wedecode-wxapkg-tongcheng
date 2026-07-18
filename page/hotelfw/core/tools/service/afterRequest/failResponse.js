var e = require("../../../../../../@babel/runtime/helpers/typeof");

function r(e) {
  var r = e || {},
    t = r.statusCode,
    o = r.header,
    s = r.config,
    n = r.errMsg,
    i = void 0 === n ? "" : n,
    c = r.isAbort,
    C = r.isOverLimit,
    _ = r.data;
  o = o || {}, _ = _ || {};
  var d = t || a.UNKNOWN,
    l = _.errorCode || "UNKNOWN_ERROR",
    O = u[l] || _.errorMessage || i || "unknown error",
    R = s.ctx.$basicState.isConnected;
  return o.captchaId || o.captchaid ? (d = a[l = "ANTI_CRAWLER_ACTION_1"], O = u[l]) : C ? d = a[l = "OVER_LIMIT"] : R ? i.includes("timeout") || i.includes("超时") ? (l = +s.retryCount > 0 ? "TIMEOUT_RETRY_FAIL" : "TIMEOUT_NO_RETRY", d = a[l]) : +s.retryCount > 0 && !s.retryType ? (l = _.errorCode || "RETRY_FAIL", d = a[l]) : "active" === c || i.includes("abort") ? d = a[l = "ABORT"] : (200 > t || t >= 300) && (O = u[l], l = "STATUS_CODE_NO_200", d = a.NO_STATUS_CODE) : d = a[l = "NO_NETWORK"], {
    customStatusCode: d,
    customErrorCode: l,
    customErrMsg: O
  }
}
require("../../../../../../@babel/runtime/helpers/Arrayincludes");
var t = function() {
  return wx.tn.tsCommon.__assign.apply("", arguments)
};
exports.__esModule = !0;
var o, s = require("../../../../../hotel/config/common/isHotelPage"),
  n = require("../constants.js"),
  a = n.CODE,
  u = n.ERR_MSG;
exports.getCustomStatusCode = r, module.exports = {
  getFailResponseData: function(o) {
    var s = o.config,
      n = o.data,
      a = o.statusCode,
      u = s || {},
      i = u.url,
      c = u.retryCount,
      C = u.requestChannel,
      _ = n || {},
      d = _.error,
      l = _.errorCode,
      O = r(o),
      R = O.customErrorCode,
      E = O.customErrMsg,
      m = O.customStatusCode,
      M = 200 == +a && (d || l),
      N = t({}, function(r) {
        return "object" == e(r) && r ? r : {
          data: r
        }
      }(n), {
        url: i,
        error: !0,
        __serviceErr__: !0,
        statusCode: a || -1,
        retryCount: c || 0,
        requestChannel: C || "http",
        errorCode: R || "UNKNOWN_ERROR",
        errorMessage: E || "unknown error",
        key_statusCode: m
      });
    return M ? N.__isBusinessError = !0 : N.result = n, N
  },
  getCustomStatusCode: r,
  failResponseShowModal: function(e) {
    var r = e.data || {},
      t = r.errorCode,
      n = r.errorMessage,
      a = ["COMMON_FLOW_BLOCK", "COMMON_FLOW_LIMIT"].indexOf(t) > -1,
      u = wx.tn.lastPage || {};
    s(u.is) && a && n && !o && (wx.elong_api.showModal({
      title: "提示",
      content: n,
      showCancel: !1,
      complete: function() {
        o = !1
      }
    }), o = !0)
  }
};