var e = require("../../../@babel/runtime/helpers/interopRequireDefault").default;
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.BasePage = exports.BaseComponent = exports.Base = void 0, Object.defineProperty(exports, "getShadowInstance", {
  enumerable: !0,
  get: function() {
    return l.getShadowInstance
  }
});
var t = require("../../../@babel/runtime/helpers/inherits"),
  i = require("../../../@babel/runtime/helpers/createSuper"),
  s = require("../../../@babel/runtime/helpers/toConsumableArray"),
  n = require("../../../@babel/runtime/helpers/classCallCheck"),
  r = require("../../../@babel/runtime/helpers/createClass"),
  a = require("./common"),
  o = require("../create-plugins/index"),
  u = require("../monitor/index"),
  l = require("./shadowInstance"),
  h = e(require("../behaviors/index")),
  _ = function() {
    function e(t) {
      n(this, e), this.__props__ = t || {}, this.__status__ = "", this.__detached_handlers___ = [], this.type = "", this.business = "", this.isNewFw = !0;
      var i = (0, l.getShadowInstance)(),
        r = i.$fs,
        a = i.$api,
        o = i.$utils,
        u = i.$service,
        _ = i.$router,
        c = i.$timeZone,
        p = i.$userInfo,
        d = i.systemInfo,
        y = i.$basicState,
        f = i.eDate,
        $ = i.isIOS,
        v = i.isAndroid,
        m = i.isInfinityDisplay,
        g = i.$route,
        b = i.$referer;
      this.$fs = r, this.$api = a, this.$utils = o, this.$router = _, this.$service = u, this.$timeZone = c, this.$userInfo = p, this.$basicState = y, this.isIOS = $, this.isAndroid = v, this.systemInfo = d, this.isInfinityDisplay = m, this.$route = g, this.$referer = b, this.eDate = this.$date = f, this.$plugins = new Set(["$router", "$store", "$stayTime", "$basicCheck", "$methodProxy", "$performance", "$asyncBehaviors"]), this.$behaviors = s(h.default), this.$properties = {
        __routeIndex__: Number
      }, this.$data = {
        isSkyline: !1,
        renderer: "webview",
        __renderer__: "webview"
      }
    }
    return r(e, [{
      key: "created",
      value: function() {
        this.__status__ = "created", this.__createdTime__ = Date.now(), (0, o.initPlugins)(this, this.$plugins), (0, o.callPlugins)(this, "created")
      }
    }, {
      key: "attached",
      value: function() {
        this.__status__ = "attached", this.__enterTime__ = Date.now(), (0, a.setSkylineRenderer)(this), this.setData = (0, a.newSetData)(this), (0, o.callPlugins)(this, "attached")
      }
    }, {
      key: "detached",
      value: function() {
        var e = this;
        this.__status__ = "detached", this.__leaveTime__ = Date.now(), setTimeout((function() {
          var t = e.__detached_handlers___;
          t.length && (t.forEach((function(e) {
            try {
              e && e()
            } catch (e) {}
          })), t.length = 0)
        }), 1e3), (0, o.callPlugins)(this, "detached")
      }
    }, {
      key: "ready",
      value: function() {
        this.__status__ = "ready", (0, o.callPlugins)(this, "ready")
      }
    }, {
      key: "onReady",
      value: function() {
        this.__status__ = "ready", (0, o.callPlugins)(this, "onReady")
      }
    }, {
      key: "onLoad",
      value: function(e) {
        (0, u.initMonitor)(), (0, o.callPlugins)(this, "onLoad", e)
      }
    }, {
      key: "onShow",
      value: function() {
        var e = this;
        this.__status__ = "show", this.onCopyUrl && this.$api.onCopyUrl && this.$api.onCopyUrl((function() {
          return e.onCopyUrl()
        })), (0, o.callPlugins)(this, "onShow")
      }
    }, {
      key: "onHide",
      value: function() {
        this.__status__ = "hide", this.$api.offCopyUrl && this.$api.offCopyUrl(), (0, o.callPlugins)(this, "onHide")
      }
    }, {
      key: "onUnload",
      value: function() {
        this.$api.offCopyUrl && this.$api.offCopyUrl(), (0, u.stopMonitor)(), (0, o.callPlugins)(this, "onUnload")
      }
    }, {
      key: "onMemoryWarning",
      value: function(e) {
        (0, o.callPlugins)(this, "onMemoryWarning", e)
      }
    }, {
      key: "onAppShow",
      value: function(e) {
        this.__status__ = "show", (0, o.callPlugins)(this, "onAppShow", e)
      }
    }, {
      key: "onAppHide",
      value: function(e) {
        this.__status__ = "hide", (0, o.callPlugins)(this, "onAppHide", e)
      }
    }, {
      key: "onPageScroll",
      value: function(e) {
        (0, o.callPlugins)(this, "onPageScroll", e)
      }
    }, {
      key: "error",
      value: function(e) {
        (0, o.callPlugins)(this, "error", e)
      }
    }]), e
  }();
exports.Base = _;
var c = function(e) {
  t(a, _);
  var s = i(a);

  function a(e) {
    var t;
    return n(this, a), (t = s.call(this, e)).business = "common", t.type = t.__type__ = "page", t
  }
  return r(a)
}();
exports.BasePage = c;
var p = function(e) {
  t(a, _);
  var s = i(a);

  function a(e) {
    var t;
    return n(this, a), (t = s.call(this, e)).business = "common", t.type = t.__type__ = "component", t
  }
  return r(a)
}();
exports.BaseComponent = p;