var a, e = require("../../../../util/common"),
  t = (a = e) && a.__esModule ? a : {
    default: a
  };
Page({
  data: {
    cardid: "",
    cardcode: "",
    cango: !1
  },
  onLoad: function(a) {
    wx.redirectTo({
      url: "/page/home/webview/webview?needwrap=1&src=https%3A%2F%2Fwx.17u.cn%2Fmileagemall%2Factivity%2FGiftCard%2FbindCard%3Frefid%3D2000027553"
    })
  },
  onShow: function() {},
  inputid: function(a) {
    this.setData({
      cardid: a.detail.value
    }), this.judgeCango()
  },
  judgeCango: function() {
    this.data.cardid && this.data.cardcode && this.setData({
      cango: !0
    })
  },
  inputcode: function(a) {
    this.setData({
      cardcode: a.detail.value
    }), this.judgeCango()
  },
  gotocharge: function() {
    var a = this;
    return this.data.cardid && this.data.cardcode ? (this.data.cardcode.length < 16 && setTimeout((function() {
      t.default.ev("page/pubBusiness/views/giftcard/bindnew", 2e3, "卡密异常", "^" + a.data.cardid + "^" + a.data.cardcode + "^")
    }), 500), void wx.redirectTo({
      url: "/page/pubBusiness/views/giftcard/index?cardtype=1&code=" + this.data.cardcode + "&id=" + this.data.cardid
    })) : void wx.showToast({
      title: "请填入卡号和密码",
      icon: "none"
    })
  },
  gotozhangcheng: function() {
    wx.navigateTo({
      url: "/page/home/webview/webview?src=" + encodeURIComponent("https://file.40017.cn/touchweixinqq/wxapp/act/index.html?v=" + Date.now())
    })
  }
});