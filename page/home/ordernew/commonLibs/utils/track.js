var e = require("../../../../../@babel/runtime/helpers/interopRequireDefault").default;
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var r = e(require("../../../../../util/common")),
  o = {
    tab: "/page/home/ordernew/order",
    my: "/page/home/ordernew/indents/mineindent/mineindent",
    project: "/page/home/ordernew/indents/projects/projects",
    old: "/page/home/ordernew/care-old/index",
    newTab: "/page/home/ordernew/order",
    newMy: "/page/home/ordernew/sky/pages/my-order/my-order",
    newProject: "/page/home/ordernew/sky/pages/project-order/project-order",
    newSearch: "/page/home/ordernew/sky/pages/search-order/search-order",
    middlePage: "/page/home/ordernew/sky/pages/middle-page/middle-page"
  },
  d = function(e, d) {
    var a, n, t, p = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
      m = o[d],
      s = "click";
    "tab" === d || "newTab" === d ? (a = 2058, n = "dd_mapp_ddfw410", t = "订单服务") : (a = "my_orders", n = "minapp_my_orders920", t = "my_orders"), a = p.productCode || a, n = p.label || n, t = p.category || t, s = p.action || s;
    try {
      r.default.ev(m, a, n, e, t, s)
    } catch (e) {
      console.warn("埋点异常", e)
    }
  };
exports.default = d;