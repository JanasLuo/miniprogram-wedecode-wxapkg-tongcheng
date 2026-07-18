function e(e) {
  r.wlGlobalData.idScannerCallback = function(t) {
    return e && e(t)
  }, e && o.default.go({
    url: "/page/top/pages/scenery/idScan/idScan"
  })
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.show = void 0;
var t, a = require("./navigation"),
  o = (t = a) && t.__esModule ? t : {
    default: t
  },
  r = getApp();
exports.show = e, exports.default = {
  show: e
};