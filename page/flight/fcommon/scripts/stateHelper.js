function t(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.getStateAndLocal = exports.setStateAndLocal = exports.getState = exports.setState = void 0;
t(require("../../../flightcommon/tq/tq"));
var e = t(require("./state")),
  r = exports.setState = function(t, r) {
    e.default[t] = r
  },
  o = exports.getState = function(t) {
    return e.default[t]
  };
exports.setStateAndLocal = function(t, e) {
  r(t, e);
  try {
    wx.tcfw.setStorageSync(t, e)
  } catch (t) {}
}, exports.getStateAndLocal = function(t) {
  var e = o(t);
  if (!e) try {
    e = wx.tcfw.getStorageSync(t)
  } catch (t) {}
  return e
};