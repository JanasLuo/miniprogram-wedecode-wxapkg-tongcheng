var e = require("../../../../../../../@babel/runtime/helpers/interopRequireDefault").default;
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var t = e(require("./api")),
  r = require("./vm"),
  n = require("../../../../../index/store/index");
var i = {
  vm: r.vm,
  api: t.default,
  getXIndex: function(e) {
    var t = 0,
      r = e.filter((function(e) {
        return 1 == e.mainType && 1 === e.state
      }));
    return r.length || (r = e.filter((function(e) {
      return 1 == e.mainType && 1 === e.isNewOrder
    }))), r.length || (r = e.filter((function(e) {
      return 0 == e.mainType
    }))), r.length && (t = r[0].i), t
  },
  ubtEvent: function(e, t, i, u) {
    e = e || r.vm.category || "下单省钱", t = t || "点击", i = "^平台:微信_小程序^下单省钱" + i, u = (u || "^") + "".concat(r.vm.refid, "^"), n.commonVm.ubtEvent(e, t, i, u)
  }
};
exports.default = i;