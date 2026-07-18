Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var e = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  t = require("../../../../../../@babel/runtime/helpers/asyncToGenerator"),
  r = require("../../../../../../@babel/runtime/helpers/classCallCheck"),
  s = require("../../../../../../@babel/runtime/helpers/createClass"),
  a = new(function() {
    function a() {
      r(this, a), this.cache = new Map, this.requests = new Map
    }
    var n;
    return s(a, [{
      key: "getApiData",
      value: (n = t(e().mark((function t(r, s) {
        var a, n = this,
          u = arguments;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (u.length > 2 && void 0 !== u[2] && u[2] && this.cache.delete(r), !this.cache.has(r)) {
                e.next = 3;
                break
              }
              return e.abrupt("return", this.cache.get(r));
            case 3:
              if (!this.requests.has(r)) {
                e.next = 5;
                break
              }
              return e.abrupt("return", this.requests.get(r));
            case 5:
              return a = s().then((function(e) {
                return n.cache.set(r, e), n.requests.delete(r), e
              })).catch((function(e) {
                throw n.requests.delete(r), e
              })), e.abrupt("return", (this.requests.set(r, a), a));
            case 7:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), function(e, t) {
        return n.apply(this, arguments)
      })
    }, {
      key: "clearCache",
      value: function(e) {
        e ? this.cache.delete(e) : this.cache.clear()
      }
    }]), a
  }());
exports.default = a;