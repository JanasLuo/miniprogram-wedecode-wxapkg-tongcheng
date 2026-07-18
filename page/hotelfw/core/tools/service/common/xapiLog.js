function e() {
  var e;
  return (e = wx.tn.AsyncModWrap).invokeMethod.apply(e, arguments)
}

function t(t) {
  var r = wx.elong_utils;
  if (r.isString(t)) try {
    t = r.QueryToJson(t)
  } catch (e) {}
  try {
    delete t.encryProductInfo, delete t.httpAgentInfo, e("serviceXlogParamsTransfer", t)
  } catch (e) {}
  return t
}
var r = function() {
    return wx.tn.tsCommon.__assign.apply("", arguments)
  },
  n = require("../../utils/helper.js"),
  a = n.isXapiLog,
  s = n.isXapi,
  o = n.isOutland,
  i = n.isCheckout,
  _ = n.isElongStatic,
  c = n.transfromDomain,
  u = n.extractDomain,
  p = "xapiCount";
module.exports = {
  xapiLog: function(n) {
    if (n) {
      var y = n.config,
        d = n.profile,
        k = n.reqHeader,
        x = y.ctx,
        l = y.isXlog,
        f = y.isTimingLike,
        g = x.$utils,
        h = x.$api,
        v = k || y.header || {},
        C = n.header || {},
        m = y.url || "";
      if (!l && a(m)) {
        var w = s(m) || i(m) || _(m) ? "xapi" : o(m) ? "ihotel" : "unknown",
          T = g.get(n, "data.errorCode") || n.statusCode || "REQUEST_FAIL",
          b = g.get(n, "data.errorMessage") || n.errMsg || "",
          S = function(e) {
            var t = "";
            return n.__isError__ && (g.isObjectLike(e) ? t = g.jsonStringify(e) : (g.isString(e) || g.isArray(e)) && (t = e)), t
          }(n.data),
          E = y.pagePath || "",
          L = h.getEStorage(p) || 0;
        h.setEStorage(p, L + 1);
        var j = r({
            pt: y.sourcePt,
            page_url: E,
            key: "xapiLog",
            key_subtype: "front",
            url: c(m),
            errorCode: T,
            errorMessage: b,
            text_content: S,
            int_xapi_count: L,
            key_domain: u(m),
            params: t(y.data || ""),
            stack: d,
            pvid: y.pvid || "",
            str1: y.sourcePvid || "",
            str2: y.sourcePt,
            int_ttfb: +y.ttfb || -1,
            retryCount: y.retryCount || 0,
            key_http_method: (y.method || "get").toLowerCase(),
            long_ajaxTotalTime: y.reqTime || 0,
            key_preloadType: y.preloadType || 0,
            int_response_size: y.responseSize || 0,
            key_reqChannel: y.requestChannel || "",
            int_service_sending_num: y.requestQueueCount || 0,
            key_dv: v.dv || "",
            key_appfrom: v.appfrom || 55,
            text_header: v,
            key_aesType: v["Content-Aes"] || "",
            key_elTraceId: v["el-traceid"] || "",
            key_req_contentType: v["Content-Type"] || v["content-type"] || "",
            key_statusCode: n.statusCode || "",
            key_path: x.route || x.is || x.type || "unknown"
          }, function(e, t) {
            var r = {};
            return Object.keys(t).forEach((function(n) {
              r[n] = e[t[n]] || ""
            })), r
          }(C, {
            key_el_env: "el-env",
            int_chain_exp_count: "el-chain-exp",
            interceptaction: "x-tefe-action",
            crawlercheckcode: "x-tefe-result",
            key_x_wx_call_id: "x-wx-call-id",
            key_x_wx_device_security_status: "x-wx-device-security-status",
            key_x_wx_risk_rank: "x-wx-risk-rank",
            key_x_wx_device_risk_rank: "x-wx-device-risk-rank",
            key_x_wx_sub_session: "x-wx-sub-session",
            key_x_wx_fallback: "x-wx-fallback"
          }), e("extractResponse", n) || {}, e("getXRec", x, n) || {}, {
            isTimingLike: f
          }),
          q = function() {
            var e = [];
            try {
              (getCurrentPages() || []).forEach((function(t) {
                var r = t.$referer && t.$referer.path,
                  n = t.route || t.is;
                r && e[e.length - 1] !== r && e.push(r), n && e[e.length - 1] !== n && e.push(n)
              }))
            } catch (e) {}
            return e
          }();
        if ("ABORT" === T && (j.boolean_bool1 = q.indexOf(E) > -1, j.text_stack = q), f && (j.key_chains = q.join(",")), i(m)) {
          var M = n.header,
            P = n.data,
            A = n.statusCode,
            O = n.errMsg;
          j.key_response = {
            header: M,
            data: P,
            statusCode: A,
            errMsg: O
          }, j.key_response = g.jsonStringify(j.key_response) || "response 解析失败"
        }
        n.__fromCache__ && (j.key_subtype = "front_cache", j.fromCache = !0), x.xlog(w, j)
      }
    }
  }
};