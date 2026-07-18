Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.init = function(e) {
  a || (wx.onNetworkStatusChange && wx.onNetworkStatusChange(o), wx.onScreenRecordingStateChanged && wx.onScreenRecordingStateChanged(o), wx.onMemoryWarning && wx.onMemoryWarning(s), (n = wx.createCacheManager && wx.createCacheManager()) && (n.on("enterWeakNetwork", r), n.on("exitWeakNetwork", i)), a = !0)
}, exports.stop = function() {
  a && (a = !1, wx.offNetworkStatusChange && wx.offNetworkStatusChange(o), wx.offScreenRecordingStateChanged && wx.offScreenRecordingStateChanged(o), wx.offMemoryWarning && wx.offMemoryWarning(s), n && (n.off("enterWeakNetwork", r), n.off("exitWeakNetwork", i), n = ""))
};
var e = require("./util"),
  t = require("../plugins/basic/checkState"),
  n = "",
  a = !1;

function o(e) {
  e.state ? t.basicState.screenRecording = "start" === e.state : (t.basicState.isConnected = e.isConnected, t.basicState.networkType = e.networkType), w()
}

function r(e) {
  t.basicState.isWeakNetwork = !0, w()
}

function i(e) {
  t.basicState.isWeakNetwork = !1, w()
}
var c = [];

function s(e) {
  t.basicState.memoryWarning = e.level, c.unshift({
    time: Date.now(),
    level: e.level
  }), w()
}

function w() {
  (0, e.triggerPageMethod)(!0, "onBasicStateChange", t.basicState)
}