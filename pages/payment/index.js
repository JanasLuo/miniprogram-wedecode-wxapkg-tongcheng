Page({
  data: {},
  onLoad: function(e) {
    wx.redirectTo({
      url: "/page/AC/payment/index?" + wx.tcUtil.JsonToQuery(e)
    })
  }
});