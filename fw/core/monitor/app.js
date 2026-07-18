Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.init = function() {
  !p && wx.onAppShow && wx.onAppHide && (p = !0, wx.onAppShow(e), wx.onAppHide(t))
}, exports.stop = function() {
  p && wx.offAppShow && wx.offAppHide && (p = !1, wx.offAppShow(e), wx.offAppHide(t))
};
var o = require("./util"),
  p = !1;

function e() {
  (0, o.triggerPageMethod)(!0, "onAppShow", arguments)
}

function t() {
  (0, o.triggerPageMethod)(!0, "onAppHide", arguments)
}