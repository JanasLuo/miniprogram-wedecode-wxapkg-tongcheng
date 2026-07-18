Page({
  data: {},
  onLoad: function(e) {
    wx.redirectTo({
      url: "/page/home/ordernew/sky/pages/my-order/my-order?" + wx.tcUtil.JsonToQuery(e)
    })
  }
});