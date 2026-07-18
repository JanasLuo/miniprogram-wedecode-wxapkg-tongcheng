module.exports = {
  dealImgStart: function(e) {
    var r = (getApp() || wx.tcUtil.getApp()).globalData.scene,
      a = e.openType;
    if (("1265" == r || "1266" == r) && ("appLaunch" == a || "autoReLaunch" == a) && e.query.imgCaptureScreenUrl) {
      var n = decodeURIComponent(e.query.imgCaptureScreenUrl || "");
      "home" == n || 0 == n.indexOf("/page/home/index/index") ? wx.reLaunch({
        url: "home" == n ? "/page/home/index/index" : n
      }) : n && wx.reLaunch({
        url: "/page/home/transfer/transfer?shareUrl=" + e.query.imgCaptureScreenUrl + "&homeUrl=" + (e.query.homeUrl || "")
      })
    }
  }
};