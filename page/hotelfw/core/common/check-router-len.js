exports.__esModule = !0, exports.checkRouterLen = function() {
  var e = getCurrentPages() || [],
    r = 0;
  return e.forEach((function(t, n) {
    var s = "skyline" === wx.elong_utils.get(t, "renderer"),
      o = "skyline" === wx.elong_utils.get(e, "[" + (n - 1) + "].renderer");
    s && o || r++
  })), r
};