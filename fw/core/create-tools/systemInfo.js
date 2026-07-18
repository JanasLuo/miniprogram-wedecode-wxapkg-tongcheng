Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.getSystemInfo = function() {
  var t, s = function() {
      var t = {};
      if (wx.getAppBaseInfo && wx.getWindowInfo && wx.getDeviceInfo) try {
        t = e(e(e({}, wx.getAppBaseInfo() || {}), wx.getWindowInfo() || {}), wx.getDeviceInfo() || {})
      } catch (t) {}
      return t && t.SDKVersion && t.platform || (t = e({}, wx.getSystemInfoSync() || {})), t
    }(),
    n = s.screenWidth || 0,
    r = s.screenHeight || 0;
  return t = s.safeArea && r - (s.safeArea.bottom || r) > 0 || r / (n || 1) > 2.1, {
    systemInfo: s,
    isAndroid: /android/gi.test(s.system),
    isIOS: /ios/gi.test(s.system),
    isInfinityDisplay: t
  }
};
var e = require("../../../@babel/runtime/helpers/objectSpread2");