var e = require("../../../../../../@babel/runtime/helpers/typeof");
require("../../../../../../@babel/runtime/helpers/Arrayincludes");
var r = function() {
  return wx.tn.tsCommon.__assign.apply("", arguments)
};
exports.__esModule = !0, exports.createRequestId = function(t) {
  var o = t.url,
    n = t.data,
    s = void 0 === n ? {} : n,
    a = t.headers,
    i = void 0 === a ? {} : a,
    u = t.method,
    d = void 0 === u ? "get" : u,
    c = t.ignoreParamsKeys,
    p = void 0 === c ? [] : c,
    l = wx.elong_utils,
    f = l.isString,
    v = l.isObject,
    m = l.safeDecodeURI,
    y = l.sortKeys,
    b = l.QueryToJson,
    g = l.JsonToQuery;
  (p = p.slice(0)).push("timestamp", "perLoad", "preLoad", "preloadType", "isvpage", "addition", "if");
  var h = d;
  f(s) && (s = b(s) || {}), h += v(s = r({}, s)) ? g(y(function(e) {
    return void 0 === e && (e = {}), Object.keys(e).forEach((function(r) {
      var t = e[r];
      p.includes(r) || "_" === r[0] || null == t || "" === t ? delete e[r] : f(t) && (e[r] = m(t))
    })), e
  }(s))) : String(s);
  var T = i.traceToken || "";
  return o + "?" + wx.tcfw.md5(h + T + function(r) {
    return ["dataType", "responseType", "transformRequest", "transformResponse"].map((function(t) {
      var o = r[t];
      return "object" == e(o) && o ? "object" : o
    })).join(",")
  }(t))
};