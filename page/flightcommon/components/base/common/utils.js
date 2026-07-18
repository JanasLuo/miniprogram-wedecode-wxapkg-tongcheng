Object.defineProperty(exports, "__esModule", {
  value: !0
});
exports.getClientHeightRpx = function() {
  var t = void 0,
    e = void 0;
  try {
    t = wx.getSystemInfoSync().windowHeight, e = wx.getSystemInfoSync().windowWidth
  } catch (t) {}
  return t * (750 / e)
}, exports.getClientWidthRpx = function() {
  var t = void 0;
  try {
    t = wx.getSystemInfoSync().windowWidth
  } catch (t) {}
  return t * (750 / t)
};