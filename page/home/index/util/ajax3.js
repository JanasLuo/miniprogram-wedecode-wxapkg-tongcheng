var e = require("../../../../@babel/runtime/helpers/interopRequireDefault").default;
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.ajaxScenery = exports.ajax4 = exports.ajax3 = exports.ajax = void 0;
var t = e(require("./ajaxFactory")),
  r = new t.default("https://wx.17u.cn/xcxhomeapi/aggregator/index"),
  a = function(e) {
    return r.start(e)
  },
  x = a,
  n = new t.default("https://wx.17u.cn/homemarketapi/aggregator/index"),
  o = new t.default("https://wx.17u.cn/homemarketapi/aggregator/scenery");
exports.ajaxScenery = function(e) {
  return o.start(e)
}, exports.ajax4 = function(e) {
  return n.start(e)
}, exports.ajax = x, exports.ajax3 = a;