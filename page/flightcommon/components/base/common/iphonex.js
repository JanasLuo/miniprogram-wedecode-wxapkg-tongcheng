Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = null;
exports.iphonex = Behavior({
  properties: {
    safeAreaInsetBottom: {
      type: Boolean,
      value: !1
    }
  },
  created: function() {
    var t = this;
    new Promise((function(t, o) {
      t(null !== e ? e : wx.tcValidate.isIPhoneX())
    })).then((function(e) {
      t.setData({
        isIPhoneX: e
      })
    }))
  }
});