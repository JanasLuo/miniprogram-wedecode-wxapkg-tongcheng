var e, a = require("../../../../util/util"),
  t = (e = a) && e.__esModule ? e : {
    default: e
  },
  i = require("../../config");
Page({
  onLoad: function() {
    this.checkOrder()
  },
  checkOrder: function() {
    var e = this;
    wx.showLoading({
      title: "校验中..."
    });
    try {
      wx.checkBeforeAddOrder({
        success: function(a) {
          wx.hideLoading(), console.log("=====checkOrder======>", a), a && a.data ? e.setSphInfo(a.data) : wx.navigateBack()
        },
        fail: function(e) {
          wx.hideLoading(), wx.navigateBack()
        }
      })
    } catch (e) {
      wx.hideLoading(), wx.navigateBack()
    }
  },
  setSphInfo: function(e) {
    try {
      var a = e.requireOrder,
        n = e.requiredFundType,
        c = e.traceId,
        r = wx.tcfw.getStorageSync("tongcheng.openid");
      t.default.requestData({
        method: "POST",
        url: i.baseURL + "/journey/book/setSphInfo",
        data: {
          shoptoken: this.options.shoptoken,
          value: {
            requireOrder: a,
            requiredFundType: n,
            traceId: c,
            miniOpenId: r
          },
          isDjMini: !0
        },
        success: function() {
          wx.navigateBack()
        },
        fail: function() {
          wx.navigateBack()
        }
      })
    } catch (e) {
      wx.navigateBack()
    }
  }
});