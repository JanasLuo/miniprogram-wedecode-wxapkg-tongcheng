module.exports = {
  open: function(a) {
    getApp().globalData.commonRealNameCallBack = a, wx.navigateTo({
      url: "/page/common/realname/index"
    })
  }
};