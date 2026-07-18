var e = "/page/mergeTrain/wisdomnew/pay/beforePay/beforePay";
Page({
  onLoad: function() {
    var n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
      o = Object.keys(n).map((function(e) {
        return e + "=" + encodeURIComponent(n[e])
      })).join("&"),
      r = o ? e + "?" + o : e;
    wx.redirectTo({
      url: r,
      fail: function() {
        wx.reLaunch({
          url: r
        })
      }
    })
  }
});