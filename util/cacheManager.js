function e() {
  t || (t = require("./common.js"))
}
var a = null,
  t = "";
module.exports = {
  initCacheManager: function() {
    try {
      if (a || !wx.createCacheManager) return;
      a = wx.createCacheManager();
      var o = Date.now();
      a.on("enterWeakNetwork", (function(a) {
        console.log(a, "进入弱网状态"), o = Date.now(), wx.getNetworkType({
          success: function(e) {
            var a = e.networkType || "";
            getApp().globalData.canUseCellularNet = "wifi" == a.toLocaleLowerCase()
          }
        }), getApp().globalData.isWeakNetwork = !0, e(), t.ev("page/home/index/index", 2e3, "enterWeakNetwork")
      })), a.on("exitWeakNetwork", (function(a) {
        console.log(a, "退出弱网状态"), getApp().globalData.isWeakNetwork = !1, getApp().globalData.canUseCellularNet = !1, getApp().appGlobalEvent.emit("exitWeakNetwork", !1), e(), t.ev("page/home/index/index", 2e3, "exitWeakNetwork", Date.now() - o), o = 0
      }))
    } catch (e) {}
  }
};