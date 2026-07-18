var t = require("../../../../../track/eventTrack");
module.exports = {
  closeCouponandtipsPop: function() {
    this.setData({
      couponandtipsData: [],
      couponandtipsVisible: !1
    })
  },
  handlePreview: function(e) {
    var a = e.currentTarget.dataset.imgSrc;
    wx.previewImage({
      current: a,
      urls: [a],
      indicator: "default",
      loop: !1,
      success: function() {},
      fail: function() {},
      complete: function() {}
    }), t.EventTrack.track(100326, {
      hasImg: !0,
      typeName: "图片点击"
    })
  }
};