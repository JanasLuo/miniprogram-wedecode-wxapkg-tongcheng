function e(e) {
  return o || (o = new Promise((function(e) {
    t ? n ? e(!0) : wx.checkIsSupportAgent && wx.openAgent ? wx.checkIsSupportAgent().then((function(t) {
      return e(!(!t || !t.isSupport))
    })).catch((function() {
      return e(!1)
    })) : e(!1) : e(!1)
  }))), e ? void o.then(e) : o
}
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var t = !0,
  n = !1,
  o = null;
exports.checkIsSupportAgent = e, exports.openAgent = function() {
  var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
  e((function(e) {
    if (e) {
      t.context = t.context ? "" + t.context : "";
      var n = {
        followUpMessage: t.followUpMessage || "",
        context: t.context || "",
        navigationBarTitleText: t.navigationBarTitleText || "小程",
        success: function(e) {
          t.success && t.success(e)
        },
        fail: function(e) {
          t.fail && t.fail(e)
        }
      };
      console.log("wx.openAgent opt", n), wx.openAgent(n)
    } else t.fail && t.fail({
      errMsg: "not support agent"
    })
  }))
};