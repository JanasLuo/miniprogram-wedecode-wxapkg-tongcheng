Object.defineProperty(exports, "__esModule", {
  value: !0
});
exports.storage = {
  get: wx.tcfw.getStorageSync,
  set: wx.tcfw.setStorageSync,
  remove: wx.tcfw.removeStorageSync
};