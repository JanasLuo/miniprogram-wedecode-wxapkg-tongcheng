var e = require("../../../../../@babel/runtime/helpers/interopRequireDefault").default;
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var r = e(require("../../../../../util/common")),
  t = {
    baseTrack: function(e, t, a) {
      try {
        var o = getCurrentPages(),
          n = o[o.length - 1].route,
          u = a.label || "订单列表";
        r.default.ev(n, "my_orders", u, t, "订单中心^微信", e)
      } catch (e) {
        console.warn("埋点异常", e)
      }
    },
    show: function(e) {
      var r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      e && this.baseTrack("曝光", e, r)
    },
    click: function(e) {
      var r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      e && this.baseTrack("点击", e, r)
    },
    logError: function(e) {
      if (e) try {
        var t = getCurrentPages(),
          a = t[t.length - 1].route;
        r.default.ev(a, 2e3, "订单中心异常", e, "小程序公共监控上报", "微信前端js报错")
      } catch (e) {
        console.warn("埋点异常", e)
      }
    }
  };
exports.default = t;