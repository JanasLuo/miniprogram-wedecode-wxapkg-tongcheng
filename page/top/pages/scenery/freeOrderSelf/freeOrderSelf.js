function e(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var t = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var o = arguments[t];
      for (var n in o) Object.prototype.hasOwnProperty.call(o, n) && (e[n] = o[n])
    }
    return e
  },
  o = e(require("../../../../../util/common")),
  n = e(require("../../../utils/index")),
  r = require("../../../utils/proxy"),
  i = e(require("./common/data")),
  u = e(require("./common/pagefn"));
(0, r.$Page)(t({}, i.default, u.default, {
  decodeOptions: function(e) {
    return e.q ? n.default.formatUrl(decodeURIComponent(e.q)) : e
  },
  onLoad: function(e) {
    o.default.loading(), this.setConfig(), this.init(this.decodeOptions(e))
  },
  onReachBottom: function() {}
}));