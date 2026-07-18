function e(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.iPage = void 0;
var r = Object.assign || function(e) {
    for (var r = 1; r < arguments.length; r++) {
      var t = arguments[r];
      for (var o in t) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o])
    }
    return e
  },
  t = e(require("../../../flightcommon/util/iPage")),
  o = e(require("utils")),
  i = e(require("./componentWillPreload")),
  n = require("../store/store"),
  l = e(require("dialog"));
exports.iPage = function(e, a) {
  ["onHide", "onUnload"].map((function(r) {
    var t = e[r] || function() {};
    e[r] = function(e) {
      return o.default.routeLocker = !1, t && t.call(this, e)
    }, "onUnload" == r && n.iflightStore.clearStore("IFREPORT_G")
  })), (e = (0, i.default)(e)).isNeedStore && (e = r({}, e, {
    iflightStore: n.iflightStore
  })), e.accessDialog && (e = r({}, e, l.default)), (0, t.default)(e, {
    pid: "2"
  })
};