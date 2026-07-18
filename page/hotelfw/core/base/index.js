var e = function() {
  return wx.tn.tsCommon.__extends.apply("", arguments)
};
exports.__esModule = !0;
var t = require("./shadowInstance.js"),
  o = require("../common/getWebviewURL.js"),
  n = require("../common/can-use-advanced-features.js"),
  s = function(o) {
    function s(e) {
      var n, s = o.call(this, e) || this;
      s.business = "hotel";
      var r = t.getShadowInstance(),
        i = r.$api,
        a = r.$utils,
        u = r.$router,
        c = r.$service,
        p = r.$timezoneUtil,
        d = r.userInfo;
      s.$api = i, s.$utils = a, s.$router = u, s.$service = c, s.$timezoneUtil = p, s.userInfo = d, s.enableMethodProxy = !0, s.$plugins.add("$hotel.baseCommon"), s.$plugins.add("$hotel.recorder");
      var h = require("../behaviors/index");
      return (n = s.$behaviors).push.apply(n, h), s.$data && (s.$data.__enableAdvancedFeatures__ = !1), s
    }
    return e(s, o), s.prototype.created = function() {
      this.service = this.$service, this.hotelService = this.$service
    }, s.prototype.attached = function() {
      var e = {};
      n.canUseAdvancedFeatures() && (this.enableAdvancedFeatures = !0, e.__enableAdvancedFeatures__ = !0), "skyline" === this.renderer && wx.router && wx.router.getRouteContext(this) && (this.usedSkylineCustomRouterMode = !0, e.__usedSkylineCustomRouterMode__ = !0), Object.keys(e).length && this.setData(e)
    }, s
  }(wx.tcfw.Base),
  r = function(t) {
    function n(e) {
      var o = t.call(this, e) || this;
      return o.type = o.__type__ = "page", o.$plugins.add("$hotel.stay"), o.$plugins.add("$hotel.basePage"), o.$plugins.add("$hotel.aiPreload"), o.$plugins.add("$hotel.globalVideo"), o.$plugins.add("$heroElementsCheck"), o
    }
    return e(n, t), n.prototype.created = function() {
      this.$basePerformance = this.$performance
    }, n.prototype.onReady = function() {
      setTimeout((function() {
        return wx.tn.AsyncModWrap.startLoad(200)
      }))
    }, n.prototype.onLoad = function() {
      o.checkH5PathRouter(this), this.$route && (this.$route.isCustomRouterMode = this.usedSkylineCustomRouterMode || !1)
    }, n.prototype.onUnload = function() {
      this.flushXlogQueue()
    }, n.prototype.onAppHide = function() {
      this.flushXlogQueue()
    }, n.prototype.getOptions = function() {
      var e = this.$utils.cloneJson(this.options || {});
      return "attached" === this.__status__ && this.__routeIndex__ >= 0 && Object.assign(e, wx.tcfw.getPageData(this.__routeIndex__, "pageParams") || {}), this.$utils.cloneJson(e)
    }, n.prototype.onRouteDone = function() {
      this.__routeDone__ = !0
    }, n.prototype.onUserCaptureScreen = function() {
      return wx.tn.AsyncModWrap.invokeMethod("pageUserCaptureScreen", this)
    }, n.prototype.onShareAppMessage = function() {
      function e() {
        clearTimeout(o)
      }
      var t = this,
        o = setTimeout((function() {
          t.xlog("lib", {
            key: "shareError"
          }), t.$off("appHide", e)
        }), 1e3);
      this.$once("appHide", e)
    }, n
  }(s);
exports.BasePage = r;
var i = function(t) {
  function o(e) {
    var o = t.call(this, e) || this;
    return o.type = o.__type__ = "component", o.$plugins.add("$hotel.baseComponent"), o
  }
  return e(o, t), o
}(s);
exports.BaseComponent = i;