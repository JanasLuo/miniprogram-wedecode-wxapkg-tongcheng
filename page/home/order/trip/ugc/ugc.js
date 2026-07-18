Page({
  onLoad: function(e) {
    wx.redirectTo({
      url: "/page/home/ordernew/trip/ugc/ugc?" + wx.tcUtil.JsonToQuery(e)
    })
  }
});