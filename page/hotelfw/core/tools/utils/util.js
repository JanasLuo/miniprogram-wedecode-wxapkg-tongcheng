var t = require("../../../../../@babel/runtime/helpers/typeof");

function e(e, o) {
  if (null != e)
    if ("object" != t(e) && (e = [e]), Array.isArray(e))
      for (var r = 0, n = e.length; n > r; r++) o(e[r], r, e);
    else
      for (var i in e) Object.prototype.hasOwnProperty.call(e, i) && o(e[i], i, e)
}
exports.__esModule = !0, exports.isSdkPass = function(t) {
  var e = wx.tcfw.getShadowInstance().systemInfo;
  return wx.tcUtil.compareVersion(e.SDKVersion, t || "2.19.2") > -1
}, exports.cloneJson = function(t) {
  return JSON.parse(JSON.stringify(t))
}, exports.to = function(t) {
  return t && t.then ? new Promise((function(e) {
    t.then((function(t) {
      return e([t, null])
    })).catch((function(t) {
      return e([null, t])
    }))
  })) : Promise.resolve([null, new Error("promise is not a Promise")])
}, exports.xorData = function(t, e) {
  var o = e.length;
  return t.split("").map((function(t, r) {
    return String.fromCharCode(t.charCodeAt(0) ^ e.charCodeAt(r % o))
  })).join("")
}, exports.deepForEach = function(t, o) {
  var r = wx.tcValidate.isObjectLike;
  return e(t, (function t(n, i, s) {
    r(n) ? e(n, t) : o(n, i, s)
  })), t
}, exports.forEach = e, exports.rpxToPx = function(t) {
  var e = (getApp().globalData || {}).comSystemInfo;
  return +(t / 750 * ((void 0 === e ? {} : e).windowWidth || wx.tcfw.getShadowInstance().systemInfo.windowWidth)).toFixed(2)
}, exports.pxToRpx = function(t) {
  var e = (getApp().globalData || {}).comSystemInfo;
  return +(t / ((void 0 === e ? {} : e).windowWidth || wx.tcfw.getShadowInstance().systemInfo.windowWidth) * 750).toFixed(2)
};