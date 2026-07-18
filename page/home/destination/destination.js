var a = require("../index/store/index");
Page({
  data: {
    pageOptions: {},
    hidetabbar: !1
  },
  onLoad: function(a) {
    this.setData({
      pageOptions: {
        options: a
      },
      hidetabbar: 1 == a.hidetabbar
    })
  },
  onShow: function() {
    this.checkLoad()
  },
  loadOk: !1,
  checkLoad: function() {
    var t = this;
    if (!this.loadOk) {
      var e = Date.now(),
        o = "/page/pubBusiness/config.js";
      wx.tcfw.requireAsync({
        path: o
      }).then((function(n) {
        console.log("checkLoad then", n), t.loadOk = !0, a.commonVm.ubtEvent("", "tabbar_checkLoad", "then", {
          path: o,
          time: Date.now() - e
        })
      })).catch((function(t) {
        console.log("checkLoad catch", t), wx.reLaunch({
          url: "/page/pubBusiness/views/travel/travel"
        }), a.commonVm.ubtEvent("", "tabbar_checkLoad", "catch", {
          path: o,
          time: Date.now() - e
        })
      }))
    }
  }
});