Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = function() {
    function e(e, n) {
      for (var o = 0; o < n.length; o++) {
        var t = n[o];
        t.enumerable = t.enumerable || !1, t.configurable = !0, "value" in t && (t.writable = !0), Object.defineProperty(e, t.key, t)
      }
    }
    return function(n, o, t) {
      return o && e(n.prototype, o), t && e(n, t), n
    }
  }(),
  n = require("./tools"),
  o = function() {
    function o() {
      ! function(e, n) {
        if (!(e instanceof n)) throw new TypeError("Cannot call a class as a function")
      }(this, o)
    }
    return e(o, null, [{
      key: "getInfo",
      value: function() {
        var e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return (e || !(0, n.isValid)(o.systemInfo)) && (o.systemInfo = wx.getSystemInfoSync() || {}), o.systemInfo
      }
    }, {
      key: "isIos",
      value: function() {
        return "ios" == this.getInfo().platform
      }
    }]), o
  }();
o.env = __wxConfig.envVersion, o.isDevelop = "develop" === __wxConfig.envVersion, o.version = getApp().appVersion, o.systemInfo = {}, o.weappConfig = {
  disablePopupPageContainer: !1
}, exports.default = o;