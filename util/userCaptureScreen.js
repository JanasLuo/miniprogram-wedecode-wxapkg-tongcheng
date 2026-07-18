function e(e) {
  if (e) {
    var r = t.indexOf(e);
    r >= 0 && t.splice(r, 1)
  }
}
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var r = wx.onUserCaptureScreen,
  t = [],
  n = !1;
exports.onUserCaptureScreen = function(e, o) {
  r && e && (e.route = o ? "global" : wx.tcUtil.getPageRoute(), t.push(e), n || (n = !0, r((function(e) {
    try {
      t.forEach((function(r) {
        return r(e)
      }))
    } catch (e) {}
    var r = {},
      n = getCurrentPages(),
      o = n[n.length - 1] || {};
    if (o.onUserCaptureScreen) {
      var u = o.onUserCaptureScreen();
      u && (r.query = u.query || "", u.promise && (r.promise = u.promise))
    } else r.query = wx.tcUtil.JsonToQuery(o.options || {});
    return r
  }))))
}, exports.offUserCaptureScreen = function(r, n) {
  return r ? void e(r) : (n = n || wx.tcUtil.getPageRoute(), void t.filter((function(e) {
    return n && e.route === n
  })).forEach((function(r) {
    return e(r)
  })))
};