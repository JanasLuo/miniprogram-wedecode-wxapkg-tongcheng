var e = {
    get wallet() {
      return n().wallet
    },
    get scene() {
      return n().scene
    },
    get walletHotel() {
      return n().walletHotel
    },
    get wxrefid() {
      return n().wxrefid
    },
    get isCareMode() {
      return n().isCareMode
    },
    benchmarkLevel: -1,
    modelLevel: -1,
    isConnected: !0,
    isWeakNetwork: !1,
    networkType: "",
    signalStrength: 0,
    hasSystemProxy: !1,
    BatteryLevel: 100,
    isCharging: !1,
    isLowPowerModeEnabled: !1,
    screenRecording: "",
    memoryWarning: ""
  },
  t = !1;

function n() {
  return (getApp() || {}).globalData || {}
}
module.exports = {
  basicState: e,
  initBasicState: function() {
    t || (wx.getNetworkType({
      success: function(t) {
        e.networkType = t.networkType || "", e.signalStrength = t.signalStrength || 0, e.hasSystemProxy = t.hasSystemProxy || !1
      }
    }), wx.getBatteryInfo && wx.getBatteryInfo({
      success: function(t) {
        e.BatteryLevel = t.level, e.isCharging = t.isCharging || !1, e.isLowPowerModeEnabled = t.isLowPowerModeEnabled || !1
      }
    }), wx.getScreenRecordingState && wx.getScreenRecordingState({
      success: function(t) {
        e.screenRecording = "on" === t.state
      }
    }), wx.getDeviceBenchmarkInfo && wx.getDeviceBenchmarkInfo({
      success: function(t) {
        var n = t || {},
          r = n.benchmarkLevel,
          o = n.modelLevel;
        e.benchmarkLevel = r, e.modelLevel = o
      }
    }), t = !0)
  }
};