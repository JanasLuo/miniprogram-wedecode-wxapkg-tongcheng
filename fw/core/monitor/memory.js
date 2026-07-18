Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.init = function() {
  !n && wx.onMemoryWarning && (n = !0, wx.onMemoryWarning(r))
}, exports.stop = function() {
  n && wx.offMemoryWarning && (n = !1, wx.offMemoryWarning(r))
};
var e = require("./util"),
  n = !1;

function r(n) {
  (0, e.triggerPageMethod)(!0, "onMemoryWarning", arguments)
}