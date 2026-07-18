function e(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.tPage = void 0;
var t = e(require("../../../flightcommon/util/iPage")),
  o = e(require("utils"));
exports.tPage = function(e) {
  ["onHide", "onUnload"].map((function(t) {
    var u = e[t] || function() {};
    e[t] = function(e) {
      return o.default.routeLocker = !1, u && u.call(this, e)
    }
  })), (0, t.default)(e, {
    pid: ""
  })
};