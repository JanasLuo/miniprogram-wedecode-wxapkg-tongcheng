function e(e) {
  return e && (e = e.replace(/\W+/g, "")), e || ""
}
var r = function() {
  return wx.tn.tsCommon.__assign.apply("", arguments)
};
exports.__esModule = !0;
var a, t = require("./xor-params.js");
exports.getEnterOpts = function() {
  if (a) return a;
  var e = wx.elong_api,
    t = wx.elong_utils,
    n = e.getEnterOptionsSync || e.getLaunchOptionsSync,
    o = {},
    p = {
      path: "key_app_launch_path",
      query: "key_app_launch_query",
      appId: "key_app_launch_ref_appId",
      referrerInfo: "referrerInfo",
      apiCategory: "key_apiCategory",
      shareTicket: "key_appshow_shareticket",
      extraData: "key_app_launch_ref_extra_data"
    },
    i = t.cloneJson(n ? n() : e.getCache("appShowData") || {}),
    s = i.referrerInfo,
    f = void 0 === s ? {} : s;
  return delete i.referrerInfo,
    function(e) {
      e && (Object.keys(p).forEach((function(r) {
        var a = e[r];
        a && (o[p[r]] = a)
      })), a = o)
    }(r({}, i, f)), o
}, exports.getEnterOptsRefId = function() {
  var r = wx.elong_api,
    a = wx.elong_utils,
    n = r.getEnterOptionsSync || r.getLaunchOptionsSync,
    o = (n ? n() : r.getCache("appShowData") || {}) || {},
    p = o.path,
    i = void 0 === p ? "" : p,
    s = o.query,
    f = void 0 === s ? {} : s;
  if (!{
      "page/hotel/pages/promotions/limiter/index": 1,
      "page/hotel/pages/sky/detail/index": 1,
      "page/independent/webview/webview": 1,
      "page/hotel/pages/sky/list/index": 1,
      "page/home/transfer/transfer": 1,
      "page/home/webview/webview": 1,
      "page/home/index/index": 1
    } [i]) return "";
  if (f.xorparams && t.xorParams(f), f.refid || f.wxrefid) return e(f.refid || f.wxrefid);
  if (f.src || f.shareUrl) {
    var c = a.queryToJson(a.safeDecodeURI(a.safeDecodeURI(f.src || f.shareUrl)));
    return e(c.refid || c.wxrefid)
  }
  return ""
};