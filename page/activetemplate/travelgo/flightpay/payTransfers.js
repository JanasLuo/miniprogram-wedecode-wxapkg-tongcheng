var e = getApp(),
  a = require("../../../../util/util.js");
Page({
  data: {
    popState: !1,
    errorText: "",
    payConf: {}
  },
  onLoad: function(e) {
    this.lang = e.lang || "en", this.payCheckData(e)
  },
  onShow: function() {
    e.globalData.indexTag = !1
  },
  payCheckData: function(e) {
    var t = this,
      n = {
        payMethod: 1,
        tradeNo: e.tradeNo,
        serialId: e.serialId,
        version: 1,
        multiPaySerialId: ""
      };
    "" != e.isUnion && (1 == e.isUnion || 0 == e.isUnion) && (n.isUnion = e.isUnion), a.requestData({
      canDowngrade: !0,
      url: "https://wx.17u.cn/adapter/trade/check",
      header: {
        tcversion: "20201130",
        tcplat: 1047,
        tclang: e.lang || "en",
        tcuserid: wx.getStorageSync("tongcheng.memberid1"),
        tcunionid: wx.getStorageSync("tongcheng.unionid"),
        tcopenid: wx.getStorageSync("tongcheng.openid"),
        isxcx: 1,
        tctraceid: "",
        tcsectoken: "",
        tcsessionid: ""
      },
      data: n,
      timeout: 45e3,
      method: "POST",
      success: function(a) {
        var n = a.data.Data;
        n && !n.promptConfig && n.payToken ? (t.payConf = n.payToken, t.pay(e)) : t.goBack()
      },
      fail: function(e) {
        t.goBack()
      },
      complete: function() {}
    })
  },
  goBack: function() {
    var e = this;
    this.setData({
      popState: !0,
      errorText: this.getErrorDesc()
    }), setTimeout((function() {
      e.setData({
        popState: !1
      }), wx.navigateBack()
    }), 3e3)
  },
  getErrorDesc: function() {
    return "Oops! An error occurred. Please try again."
  },
  pay: function(e) {
    wx.requestPayment({
      timeStamp: this.payConf.timeStamp,
      nonceStr: this.payConf.nonceStr,
      package: this.payConf.package,
      signType: this.payConf.signType || "MD5",
      paySign: this.payConf.sign,
      success: function(a) {
        e && e.successUrl ? wx.navigateTo({
          url: "/page/home/webview/webview?src=" + e.successUrl
        }) : wx.navigateBack()
      },
      fail: function(a) {
        "requestPayment:fail" == a.errMsg ? setTimeout((function() {
          e && e.failUrl ? wx.navigateTo({
            url: "/page/home/webview/webview?src=" + e.failUrl
          }) : wx.navigateBack()
        }), 1e3) : "requestPayment:fail cancel" == a.errMsg && ("2" == e.wArea ? e && e.failUrl && wx.navigateTo({
          url: "/page/home/webview/webview?src=" + e.failUrl
        }) : wx.navigateBack())
      }
    })
  }
});