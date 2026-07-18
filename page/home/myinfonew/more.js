Page({
  data: {},
  onLoad: function(e) {
    wx.redirectTo({
      url: "/page/home/feedback/more?" + wx.tcUtil.JsonToQuery(e)
    })
  }
});