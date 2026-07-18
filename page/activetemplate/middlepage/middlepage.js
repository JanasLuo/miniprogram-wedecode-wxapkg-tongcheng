Page({
  data: {
    appId: "",
    apppath: ""
  },
  onLoad: function(n) {
    if (console.log(decodeURIComponent(n.OperJumpUrl)), this.setData({
        appId: n.OperMiniAppId,
        apppath: decodeURIComponent(n.OperJumpUrl)
      }), wx.navigateToMiniProgram) try {
      wx.navigateToMiniProgram({
        appId: n.OperMiniAppId,
        path: decodeURIComponent(n.OperJumpUrl),
        extraData: {
          foo: "bar"
        },
        envVersion: "release",
        success: function(n) {
          setTimeout((function() {
            wx.navigateBack({
              delta: 1
            })
          }), 2e3)
        }
      })
    } catch (n) {} else wx.showModal({
      title: "温馨提示",
      content: "请升级到新版微信",
      showCancel: !1
    })
  },
  jumpotherpage: function() {
    setTimeout((function() {
      wx.navigateBack({
        delta: 1
      })
    }), 2e3)
  },
  onReady: function() {},
  onShow: function() {},
  onHide: function() {},
  onUnload: function() {},
  onPullDownRefresh: function() {},
  onReachBottom: function() {},
  onShareAppMessage: function() {}
});