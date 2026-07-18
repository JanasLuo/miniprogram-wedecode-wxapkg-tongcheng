var e = "../../../util/",
  i = (require(e + "userInfo.js"), require(e + "api.js"), require(e + "common.js")),
  t = (require(e + "util.js"), "page/activetemplate/modmobile/unbundling");
getApp();
Page({
  data: {
    mobileShow: ""
  },
  onLoad: function(e) {
    this.setData({
      mobileShow: e.mobile
    }), i.ev(t, "2000", "绑定失败页面\t", "^进入^", "微信同程入口-组件-小程序", "绑定手机号组件")
  },
  gotobangding: function() {
    i.ev(t, "2000", "绑定失败页面\t", "^点击^更换手机号", "微信同程入口-组件-小程序", "绑定手机号组件"), wx.navigateBack({
      delta: 1
    })
  },
  gotojiebang: function() {
    wx.navigateTo({
      url: "/page/activetemplate/modmobile/unbundling?from=2&mobile=" + this.data.mobileShow
    }), i.ev(t, "2000", "绑定失败页面\t", "^点击^解绑", "微信同程入口-组件-小程序", "绑定手机号组件")
  }
});