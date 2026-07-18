Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.EventChannel = void 0;
var e = require("../../../../@babel/runtime/helpers/classCallCheck"),
  t = require("../../../../@babel/runtime/helpers/createClass"),
  n = function() {
    function n(t, r, u) {
      e(this, n), this.routeIndex = t, this.data = r || {}, this.eventBus = u
    }
    return t(n, [{
      key: "on",
      value: function(e, t) {
        this.eventBus && e && t && this.eventBus.$on(e, t)
      }
    }, {
      key: "getPreload",
      value: function() {
        return Promise.resolve(this.data.preload)
      }
    }], [{
      key: "formPromise",
      value: function(e) {
        return e.on = function(t, n) {
          e.then((function(e) {
            return e.on(t, n)
          })).catch((function() {}))
        }, e.getPreload = function() {
          return e.then((function(e) {
            return e.getPreload()
          })).catch((function() {}))
        }, e
      }
    }]), n
  }();
exports.EventChannel = n;