function e(e, r, t) {
  var a = t.fail;
  t.fail = function(n) {
    a && a(n), e && e.xlog && e.xlog("lib", {
      key: "router_navigate_fail",
      key_router_method: r,
      key_path: t.url || t.path,
      key_name: t.name,
      params: t.query || t.params || {},
      stack: n
    })
  }
}

function r() {
  return require("../../../../hotel/config/routes.js")
}
var t = function() {
  return wx.tn.tsCommon.__assign.apply("", arguments)
};
exports.__esModule = !0;
var a = require("./beforeEach.js"),
  n = require("./afterEach.js"),
  o = require("./afterEnterEach.js"),
  i = require("./register-preload.js");
exports.registerPreload = i.registerPreload, exports.createRouter = function(r) {
  var t = wx.tcfw.createRouter(r, !0);
  return function(e, r) {
    Object.keys(r).forEach((function(t) {
      var a = e[t];
      e[t] = function(e) {
        return void 0 === e && (e = {}), !1 !== r[t].call(this, e) ? a.call(this, e) : void 0
      }
    }))
  }(t, {
    back: function(e) {
      var r = this,
        t = e.fail;
      e.fail = function(e) {
        t && t(e), wx.tn.AsyncModWrap.invokeMethod("beforeunload.ignoreRouteFail", e) || r.$router.switchTab({
          url: "/page/home/index/index"
        })
      }
    },
    push: function(t) {
      e(r, "push", t)
    },
    replace: function(t) {
      e(r, "replace", t)
    }
  }), t.bindCtx(r)
}, exports.registerRoutes = function() {
  wx.tcfw.addRouter(t({}, r(), {
    afterEnterEach: o.afterEnterEach,
    beforeEach: a.beforeEach,
    afterEach: n.afterEach
  }))
}, exports.findRouteConfig = function(e) {
  var t = r(),
    a = t.basePath;
  return t.routes.find((function(r) {
    if (r.name === e) return r;
    var t = a + r.path;
    return t === e || t === "/" + e ? r : void 0
  }))
};