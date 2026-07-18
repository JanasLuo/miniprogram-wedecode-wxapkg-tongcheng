module.exports = function(e) {
  void 0 === e && (e = !1);
  var n = wx.getEnterOptionsSync || wx.getLaunchOptionsSync || null,
    t = getApp().globalData || {};
  return !0 === e && n ? n().scene : t.scene || ""
};