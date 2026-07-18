var o = require("../index/store/index");
Page({
  odIns: null,
  loadOk: !1,
  data: {
    options: {}
  },
  onLoad: function(o) {
    this.setData({
      options: o
    }), this.getCompIns(), this.odIns && this.odIns.onLoad(o)
  },
  onShow: function() {
    this.checkLoad()
  },
  onReady: function(o) {
    this.getCompIns(), this.odIns && this.odIns.onReady(o)
  },
  onPullDownRefresh: function(o) {
    this.getCompIns(), this.odIns && this.odIns.onPullDownRefresh(o)
  },
  onPageScroll: function(o) {
    this.getCompIns(), this.odIns && this.odIns.onPageScroll(o)
  },
  onReachBottom: function(o) {
    this.getCompIns(), this.odIns && this.odIns.onReachBottom(o)
  },
  onShareAppMessage: function(o) {
    return this.getCompIns(), this.odIns ? this.odIns.onShareAppMessage(o) : {
      title: "同程旅行",
      path: "/page/home/order/order"
    }
  },
  onUserCaptureScreen: function(o) {
    this.getCompIns(), this.odIns && this.odIns.onUserCaptureScreen(o)
  },
  getCompIns: function() {
    return this.odIns || (this.odIns = this.selectComponent("#orderComp")), this.odIns
  },
  checkLoad: function() {
    var n = this;
    if (!this.loadOk) {
      var t = Date.now(),
        e = "/page/home/ordernew/components/order/async.js";
      wx.tcfw.requireAsync({
        path: e
      }).then((function(s) {
        console.log("checkLoad then", s), n.loadOk = !0, o.commonVm.ubtEvent("", "tabbar_checkLoad", "then", {
          path: e,
          time: Date.now() - t
        })
      })).catch((function(n) {
        console.log("checkLoad catch", n), wx.reLaunch({
          url: "/page/home/ordernew/order"
        }), o.commonVm.ubtEvent("", "tabbar_checkLoad", "catch", {
          path: e,
          time: Date.now() - t
        })
      }))
    }
  }
});