Page({
  data: {},
  onLoad: function(e) {
    wx.redirectTo({
      url: "/page/home/ordernew/trip/ugc/shareTemplate/shareTemplate?" + wx.tcUtil.JsonToQuery(e)
    })
  }
});