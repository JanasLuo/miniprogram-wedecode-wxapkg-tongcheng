var a = Object.assign || function(a) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t];
    for (var o in n) Object.prototype.hasOwnProperty.call(n, o) && (a[o] = n[o])
  }
  return a
};
Page({
  data: {
    bgImage: ""
  },
  onLoad: function(a) {
    a.bgImage && this.setData({
      bgImage: decodeURIComponent(a.bgImage)
    }), this.jumpWxApp()
  },
  onShow: function() {
    this._goBack && wx.navigateBack()
  },
  jumpWxApp: function() {
    var t = this,
      n = this.options || {},
      o = n.appId,
      e = n.path,
      i = n.version,
      p = {
        appId: o,
        path: decodeURIComponent(e),
        version: i
      };
    wx.navigateToMiniProgram(a({}, p, {
      success: function() {
        t._goBack = !0
      },
      fail: function(a) {}
    }))
  }
});