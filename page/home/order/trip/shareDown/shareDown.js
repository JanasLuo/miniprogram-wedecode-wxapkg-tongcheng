Page({
  onLoad: function(e) {
    wx.redirectTo({
      url: "/page/home/ordernew/trip/shareDown/shareDown?" + wx.tcUtil.JsonToQuery(e)
    })
  }
});