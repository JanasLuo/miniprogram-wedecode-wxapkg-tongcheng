var e = getApp(),
  n = require("../../../util/common.js");
Page({
  data: {},
  onLoad: function(e) {
    try {
      var o = getCurrentPages(),
        t = "";
      o && o.length > 1 && (t = o[o.length - 2].route), n.page("/page/home/userInfo/userInfo?type=" + (e.type || 0), 2e3, t)
    } catch (e) {}
    this.setData({
      type: e.type || 0
    }), n.ev("/page/home/userInfo/userInfo", 2e3, "进入授权页")
  },
  clickBtn2: function() {
    var e = this;
    wx.getUserProfile({
      desc: this.options.desc || "获取头像昵称展示",
      lang: "zh_CN",
      success: function(o) {
        e.detail = o, o.userInfo ? (n.ev("/page/home/userInfo/userInfo", 2e3, "允许授权"), wx.navigateBack({
          delta: 1
        })) : n.ev("/page/home/userInfo/userInfo", 2e3, "拒绝授权")
      },
      fail: function(e) {
        n.ev("/page/home/userInfo/userInfo", 2e3, "拒绝授权")
      }
    }), n.ev("/page/home/userInfo/userInfo", 2e3, "点击授权按钮")
  },
  clickBtn: function() {
    n.ev("/page/home/userInfo/userInfo", 2e3, "点击授权按钮")
  },
  getUserInfo: function(e) {
    this.detail = e.detail, e.detail.userInfo ? (n.ev("/page/home/userInfo/userInfo", 2e3, "允许授权"), wx.navigateBack({
      delta: 1
    })) : n.ev("/page/home/userInfo/userInfo", 2e3, "拒绝授权")
  },
  detail: {},
  onUnload: function() {
    e.userInfo && e.userInfo(this.detail), e.userInfo1 && e.userInfo1(this.detail)
  },
  onHide: function() {
    var n = this;
    setTimeout((function() {
      getApp().globalData.appShow && (e.userInfo && e.userInfo(n.detail), e.userInfo1 && e.userInfo1(n.detail))
    }), 100)
  },
  noAuthorization: function() {
    wx.navigateBack({
      delta: 1
    })
  }
});