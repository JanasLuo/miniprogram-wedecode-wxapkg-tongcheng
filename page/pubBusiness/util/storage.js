Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.setStorageSync = function(t, r, o) {
  var n = {
    DATA: r
  };
  o > 0 && (n.EXPIRED = Date.now() + o), wx.tcfw.setStorageSync(e.storageKeyPrefix + "." + t, n)
}, exports.getStorageSync = function(t) {
  try {
    var r = wx.tcfw.getStorageSync(e.storageKeyPrefix + "." + t);
    if (r) return r.EXPIRED && r.EXPIRED <= Date.now() ? (wx.tcfw.removeStorageSync(e.storageKeyPrefix + "." + t), null) : r.DATA
  } catch (e) {
    return null
  }
}, exports.removeStorageSync = function(t) {
  wx.tcfw.removeStorageSync(e.storageKeyPrefix + "." + t)
};
var e = require("../config");