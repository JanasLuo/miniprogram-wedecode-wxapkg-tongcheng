function e() {
  o.trainStore.setStore(i, !0)
}

function r(e) {
  var r = a.hostConfig.host + "/smarttravel/wxmp/#/orderdetail?sid=" + e;
  return "/page/mergeTrain/wisdomtravel/webview/webview?src=" + encodeURIComponent(r)
}

function t(e, r) {
  var t = r || {},
    o = t.isGrab,
    i = t.repeatOrder,
    n = t.errMsg,
    s = o ? a.webList.h5grabOrderDetail : a.webList.h5OrderDetail;
  return '/page/home/webview/webview?stopCapture=1&needwrap=1&isSocket=TravelTrainH5&navBg={"frontColor":"#ffffff","backgroundColor":"#06c584"}&src=' + encodeURIComponent(s + "?orderNo=" + e + "&newapp=1&back=1&fromPage=bookSecond&repeatOrder=" + (i || "") + "&errMsg=" + (n || ""))
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.setOrderDetailFlag = e, exports.getHxOrderDetailUrl = r, exports.getOrderDetailUrl = t, exports.goOrderDetail = function(o, a) {
  var i, n = a || {},
    s = n.errMsg,
    d = n.isGrab,
    p = n.hxOrderNo,
    g = n.repeatOrder,
    c = n.wxPay;
  i = p ? r(p) : t(o, {
    isGrab: d,
    repeatOrder: g,
    errMsg: s
  }), c ? setTimeout((function() {
    e()
  }), 1e3) : e(), wx.navigateTo({
    url: i
  })
};
var o = require("../../../mergeTraincommon/new/store/store"),
  a = require("../../../mergeTraincommon/new/script/api.js"),
  i = "trainBookingToOrderDetail";