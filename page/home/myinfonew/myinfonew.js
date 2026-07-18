var e = require("../index/store/index");
Page({
  data: {
    screenIndex: ""
  },
  onLoad: function(e) {
    var t = e && e.screenIndex || "";
    this.setData({
      screenIndex: t
    })
  },
  onShow: function() {
    this.checkLoad()
  },
  loadOk: !1,
  checkLoad: function() {
    var t = this;
    if (!this.loadOk) {
      var a = Date.now(),
        n = "/page/home/my/test.js";
      wx.tcfw.requireAsync({
        path: n
      }).then((function(o) {
        console.log("checkLoad then", o), t.loadOk = !0, e.commonVm.ubtEvent("", "tabbar_checkLoad", "then", {
          path: n,
          time: Date.now() - a
        })
      })).catch((function(t) {
        console.log("checkLoad catch", t), wx.reLaunch({
          url: "/page/home/my/my"
        }), e.commonVm.ubtEvent("", "tabbar_checkLoad", "catch", {
          path: n,
          time: Date.now() - a
        })
      }))
    }
  },
  onShareAppMessage: function(e) {
    var t = e.target && e.target.dataset && e.target.dataset.shareinfo;
    if (t) return t
  }
});