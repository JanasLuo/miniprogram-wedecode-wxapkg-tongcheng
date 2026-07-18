Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.screenClose = function(e) {
  var t = e.projectId,
    o = wx.homeUtil.commonVm,
    s = o.storage;
  t && ((s.screenCloseHash[t] = s.screenCloseHash[t] || []).push(Date.now()), o.setStorage())
}, exports.screenJump = function(e) {
  var t = e.projectId,
    o = wx.homeUtil.commonVm,
    s = o.storage;
  t && (s.screenCloseHash[t] = [], o.setStorage())
}, exports.screenShow = function(e) {
  var t = e.projectId,
    o = e.projectName,
    s = wx.homeUtil.commonVm,
    r = s.storage,
    n = Date.now(),
    c = r.screenCloseHash[t] || [];
  (c = r.screenCloseHash[t] = c.filter((function(e) {
    return e && wx.tcDate(n).diff(e, "d", !0) <= 15
  }))).length >= 5 && s.ubtEvent("微信同程入口-小程序-弹屏", "降曝光", o, "^关闭规则^".concat(c.length, "^"));
  var a = wx.tcDate(n).format(),
    h = r.screenCloseHash.show || [];
  (h = r.screenCloseHash.show = h.filter((function(e) {
    return e && e == a
  }))).push(a), h.length > 5 && s.ubtEvent("微信同程入口-小程序-弹屏", "降曝光", o, "^次数规则^".concat(h.length, "^")), s.setStorage()
};