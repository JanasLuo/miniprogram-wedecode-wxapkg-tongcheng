require("../../../../../@babel/runtime/helpers/Arrayincludes"), exports.__esModule = !0;
var e = require("../../../../hotel/config/common/ai-preload.js"),
  r = require("../../common/check-router-len.js"),
  o = require("../../common/cookies.js"),
  s = require("../../../js/messageManage.js"),
  t = require("../../common/appfrom.js"),
  i = require("../../common/xor-params.js");
exports.beforeEach = function(u, a, l) {
  var n = u.method,
    c = u.name,
    m = u.config,
    d = wx.tn.getShadowInstance();
  if (wx.elong_utils.set(m, "query.__preloadType__", "preload" === n ? 2 : 1), "hotel" === a.business && wx.tn.AsyncModWrap.invokeMethod("extendPageParams", m, n), i.xorParams(m.query), "preload" === n) {
    if (["hotel-sky-list", "hotel-list"].includes(c) && !e.checkPermission("HomeToList", m.query)) return !1
  } else s.routerGuard.rewriteConfig(m);
  return ["hotel-sky-list", "hotel-list", "hotel-detail", "hotel-sky-detail"].includes(c) && ["preload", "push"].includes(n) && o.updateStatCookies(m.query), "push" === n && t.routeAppfrom(l, u), "push" === n && r.checkRouterLen() >= 10 ? (d.xlog("routerOverflow"), l.$router.replace(m)) : void d.setXStart()
};