function e(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var t = e(require("./date")),
  n = e(require("./validate")),
  o = e(require("./tcUtil")),
  r = e(require("./tcCommon")),
  c = e(require("./worker"));
wx.tcDate = t.default, wx.tcValidate = n.default, wx.tcUtil = o.default, wx.tcCommon = r.default, wx.tcUtil.getApp = function() {
  return getApp()
}, wx.tcUtil.getUser = function() {
  return {}
}, wx.tcWorker = c.default;
wx.tcOpenTradeComment = function() {
  var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
  requirePlugin("wxatradecommentplugin", (function(t) {
    t.openComment({
      wx_pay_id: e.wx_pay_id || "",
      success: function(t) {
        console.log("plugin.openTradeComment success", t), e.success && e.success(t), e.complete && e.complete(t)
      },
      fail: function(t) {
        console.log("plugin.openTradeComment fail", t), e.fail && e.fail(t), e.complete && e.complete(t)
      }
    })
  }), (function(e) {
    var t = e.mod,
      n = e.errMsg;
    console.error("path: " + t + ", " + n)
  }))
};