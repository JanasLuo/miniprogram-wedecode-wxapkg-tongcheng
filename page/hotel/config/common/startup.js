exports.__esModule = !0, exports.startup = function() {
  setTimeout((function() {
    wx.tn.getShadowInstance().$api.removeStorageSync("roomNumber")
  }))
};