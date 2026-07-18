exports.__esModule = !0, exports.default = function() {
  var e = this,
    t = wx.tn.getShadowInstance(),
    o = wx.elong_utils,
    r = {},
    n = null;
  if (Array.from(arguments).map((function(e) {
      o.isObjectLike(e) && (r = e), o.isFunction(e) && (n = e)
    })), 1 == +r.type || 0 == +r.type || 2 == +r.type || !r.type) {
    r.sourceType = "keyword";
    var i = function(r) {
      var i = r.routerMode,
        u = void 0 === i ? "navigateTo" : i,
        a = r.routeType,
        c = {
          navigateTo: "push",
          redirectTo: "replace",
          navigateBack: "back"
        } [u],
        s = t.$router[c]({
          name: "hotel-sky-keyword",
          query: r,
          routeType: a
        });
      return s.on("search", (function(e) {
        o.isFunction(n) && n.call(t, e)
      })), s.on("fireSugsBackfill", (function(t) {
        console.log("🚀 ~ function ~ res:", t), e && e.fireSugsBackfill && e.fireSugsBackfill(t)
      })), s
    };
    return i(r)
  }
};