var n = require("../../orderlist/util/util");
Page({
  data: {
    hasurl: !1,
    src: ""
  },
  onLoad: function(o) {
    o && o.invoiceUrl ? this.setData({
      hasurl: !0,
      src: o.invoiceUrl
    }) : (0, n.appendTrack)("^发票链接为空！^")
  },
  onReady: function() {},
  onShow: function() {},
  onHide: function() {},
  onUnload: function(n) {},
  onPullDownRefresh: function() {},
  onReachBottom: function() {},
  onShareAppMessage: function() {}
});