Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.triggerPageMethod = function(e, r) {
  for (var t = arguments.length, o = new Array(t > 2 ? t - 2 : 0), a = 2; a < t; a++) o[a - 2] = arguments[a];
  var c = getCurrentPages() || [];
  e && (c = c.slice(-1)), c.forEach((function(e) {
    if (e && e.isNewFw) try {
      e[r] && e[r].apply(e, o)
    } catch (e) {
      console.error("triggerPageMethod ".concat(r, " error:"), e)
    }
  }))
};