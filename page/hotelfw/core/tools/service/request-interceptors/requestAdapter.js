function e(e) {
  return e.requestChannel || (e.requestChannel = "http"), e
}

function t(e) {
  for (var t = [], n = 1; n < arguments.length; n++) t[n - 1] = arguments[n];
  var r;
  return (r = wx.tn.AsyncModWrap).invokeMethod.apply(r, [e].concat(t))
}
exports.__esModule = !0, exports.requestAdapter = function(n) {
  return t("checkBusReqLimit", n) ? n : n.websocket ? function(n) {
    var r = t("socketRequest", n);
    return r || (n.websocket = !1, n.requestChannel = "socket_down_http", e(n))
  }(n) : e(n)
};