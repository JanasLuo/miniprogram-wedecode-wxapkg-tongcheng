function e(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var o = e(require("../wk/index")),
  r = e(require("../tq/tq")),
  n = require("./utils"),
  t = require("../recorder/index");
module.exports = function(e, u) {
  (e = e || {}).__type__ = "page", e.__components__ = [], ["onShow", "onReady", "onLoad", "onHide", "onReachBottom", "onPullDownRefresh", "onUnload", "wkTouchEnd", "wkTouchMove", "wkTap"].forEach((function(t) {
    (0, n.rewrite)(e, t, (function(e) {
      o.default[t] && o.default[t](e), r.default[t] && r.default[t](e)
    }))
  })), (0, n.rewrite)(e, "onLoad", (function(e) {
    t.registerRecorderPage.call(this, e)
  })), (0, n.rewrite)(e, "onUnload", (function() {
    t.unregisterRecorderPage.call(this)
  })), Page(e)
};