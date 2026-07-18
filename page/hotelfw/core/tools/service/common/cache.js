exports.__esModule = !0, wx.trace && wx.trace.ev("hotelfw-servicecache-init");
var e = require("./cache-manager.js"),
  a = e.getServiceCache,
  _ = e.setServiceCache,
  c = e.removeServiceCache,
  r = e.isXapiData,
  t = require("./validateStatus.js").validateStatus;
exports.onSaveCache = function(e) {
  var a = e || {},
    c = a.config,
    i = a.data,
    o = a.profile,
    s = a.header,
    d = void 0 === s ? {} : s,
    h = a.cookies,
    v = a.statusCode,
    n = a.errMsg,
    C = a.errCode,
    l = c || {},
    f = l.__TaskId__,
    p = l.cache,
    u = l.cachePrefix,
    w = void 0 === u ? "" : u,
    S = l.preloadType,
    x = void 0 === S ? 0 : S,
    y = l.header,
    T = void 0 === y ? {} : y,
    m = T && T["el-traceid"];
  if (m && (d["el-trace-id"] = m), e && c && f && !(1 >= +p) && t(v, i) && r(i)) {
    var k = +d["el-se-cache"] || 0;
    k > 0 && (p = Math.min(k, p)), c.__cacheKey__ = w + f;
    var K = {
      data: i,
      profile: o,
      header: d,
      reqHeader: T,
      cookies: h,
      statusCode: v,
      errMsg: n,
      errCode: C,
      preloadType: x
    };
    c.__SaveCacheStart__ = Date.now(), _(c.__cacheKey__, K, +p) && (c.__WriteJsonTimes__ = _.lastWriteJsonTimes || []), c.__SaveCacheEnd__ = Date.now()
  }
}, exports.onReadCache = function(e) {
  var _ = e || {},
    t = _.__TaskId__,
    i = _.cache,
    o = _.cachePrefix,
    s = void 0 === o ? "" : o;
  if (e && t && !(1 >= i)) {
    e.__cacheKey__ = s + t;
    var d = a(e.__cacheKey__);
    return e.__CheckCacheStart__ = Date.now(), d && r(d.data) ? (e.__ReadJsonTimes__ = a.lastReadJsonTimes || [], e.__CheckCacheEnd__ = Date.now(), e.disposableCache && d && c(e.__cacheKey__), d) : void(d && c(e.__cacheKey__))
  }
}, wx.trace && wx.trace.ev("hotelfw-servicecache-inited");