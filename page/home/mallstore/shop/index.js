var e = getApp();
require("../../../../util/userInfo.js");
Page({
  data: {
    eliteCrileCompinent: -1,
    newCompinentMall: !1
  },
  onLoad: function(e) {
    var t = "page/home/mallstore/shop/index" == getCurrentPages()[0].route && getCurrentPages().length > 1;
    getApp(), this.setData({
      wxrefid: e.wxrefid || "",
      showTabbar: e.showTabbar || "",
      needBack: e.needBack || "",
      selfBack: t
    })
  },
  onReady: function() {},
  onShow: function() {
    var t = wx.getLaunchOptionsSync().scene || "";
    1154 != t || this.setData({
      totalTopHeight: e.globalData.totalNavHeightNew || 0,
      sceneValue: t
    })
  },
  onHide: function() {},
  onUnload: function() {},
  onShareAppMessage: function(e) {
    return {
      title: "同程旅行-里程商城",
      query: "showTabbar=1&wxrefid=1937365787"
    }
  },
  onShareTimeline: function() {
    return {
      title: "同程旅行-里程商城",
      query: "showTabbar=1&wxrefid=1937365787"
    }
  }
});