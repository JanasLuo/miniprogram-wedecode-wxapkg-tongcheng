Page({
  data: {},
  onLoad: function(e) {
    wx.redirectTo({
      url: "/page/home/ordernew/sky/pages/project-order/project-order?" + wx.tcUtil.JsonToQuery(e)
    })
  }
});