exports.__esModule = !0;
var e = require("./common/createRequestId.js"),
  r = require("./afterRequest/onAfterRequest.js"),
  t = require("./beforeRequest/onBeforeRequest.js"),
  s = require("./beforeRequest/header.js"),
  o = require("./common/cache.js"),
  n = require("./request-interceptors/index.js"),
  u = require("./afterRequest/onResponseNeedRetry.js"),
  a = require("./response-interceptors/index.js"),
  c = require("./common/onRequest.js");
exports.createService = function(q) {
  var R = wx.tcfw.createService({
    baseURL: "https://quic-hotel.17u.cn",
    header: s.createDefaultHeader(),
    canAbort: !1,
    timeout: 0,
    retryCount: 0,
    retryTimeout: 2e3,
    dataType: "json",
    responseType: "text",
    enableHttp2: !0,
    enableQuic: !0,
    enableCache: !1,
    requestAdapter: null,
    canDomainDemotion: !0,
    forceCellularNetwork: !1,
    useHighPerformanceMode: !1,
    onResponseNeedRetry: u.onResponseNeedRetry,
    createRequestId: e.createRequestId,
    onBeforeRequest: t.onBeforeRequest,
    onAfterRequest: r.onAfterRequest,
    onSaveCache: o.onSaveCache,
    onReadCache: o.onReadCache,
    onRequest: c.onRequest,
    transformRequest: null,
    transformResponse: null
  });
  return n.addRequestInterceptors(R), a.addResponseInterceptors(R), R.bindCtx(q)
}, exports.abortRequestTask = function(e) {
  wx.tcfw.abortRequest(e)
};