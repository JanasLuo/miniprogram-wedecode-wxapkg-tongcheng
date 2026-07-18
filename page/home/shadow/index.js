Page({
  onLoad: function(e) {
    wx.reLaunch({
      url: "/page/home/index/index?" + wx.tcUtil.JsonToQuery(e)
    })
  }
});