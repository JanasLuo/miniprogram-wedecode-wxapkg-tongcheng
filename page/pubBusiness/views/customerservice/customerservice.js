Page({
  data: {},
  onLoad: function(e) {
    this.setData({
      serviceurl: e.serviceurl
    })
  },
  jumpService: function() {
    wx.openCustomerServiceChat({
      extInfo: {
        url: this.data.serviceurl || "https://work.weixin.qq.com/kfid/kfc9003e7a7f6132ffd?enc_scene=ENC28VHiwFpPwb1T9ttdio6Qo84TbJeA6Bn7VmXkFqCbTH7s6GmzFuWhvxQ9TQMUeu3c8"
      },
      corpId: "ww05e58247d24a116f",
      success: function(e) {},
      fail: function(e) {}
    })
  }
});