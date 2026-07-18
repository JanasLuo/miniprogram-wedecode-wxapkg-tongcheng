Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.track = void 0;
var r = Object.assign || function(r) {
    for (var t = 1; t < arguments.length; t++) {
      var e = arguments[t];
      for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && (r[o] = e[o])
    }
    return r
  },
  t = require("../../../util/track");
exports.track = function() {
  var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
    o = arguments[1];
  (0, t.track)(r({
    category: "cvg2021_xdj_新搜索页面"
  }, e), o)
};