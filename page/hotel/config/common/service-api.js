function e(e, r) {
  var t = wx.tn.AsyncModWrap.loadModule(e);
  return r ? new Promise((function(e, n) {
    t.then(e), setTimeout((function() {
      return n(new Error("loadTimeout"))
    }), r)
  })) : t.catch((function() {}))
}
exports.__esModule = !0;
var r = "/page/hotel/pages",
  t = r + "/common/async-components/common/misc";
exports.skyListService = function(r, n) {
  var o = this;
  return e(t + "/sky-list-service-api.js").then((function(e) {
    return e && e.listService.call(o, r, n)
  }))
}, exports.priceStarService = function() {
  for (var r = [], n = 0; n < arguments.length; n++) r[n] = arguments[n];
  return e(t + "/priceStarService.js").then((function(e) {
    return e && e.service.apply(e, r)
  }))
}, exports.skyListMapV2 = function(t, n) {
  var o = this;
  return e(r + "/sky/listmapv2/utils/preload-kit.js").then((function(e) {
    return e && e.onPreload.call(o, t, n)
  }))
}, exports.detailPreload = function(t) {
  return e(r + "/sky/detail/utils/preload-kit.js", 5e3).then((function(e) {
    return e && e.requestMainData(t)
  }))
}, exports.bookingPreload = function(t) {
  return e(r + "/sky/booking/common/preload-kit.js", 5e3).then((function(e) {
    return e && e.bookingPreload(t)
  }))
}, exports.bookingCartPreload = function(t) {
  return e(r + "/sky/booking-cart/common/preload-kit.js", 5e3).then((function(e) {
    return e && e.bookingPreload(t)
  }))
}, exports.orderdetailPreload = function(t) {
  return e(r + "/sky/orderdetail/service/preload-kit.js", 5e3).then((function(e) {
    return e && e.orderdetailPreload(t, !0)
  }))
}, exports.albumPagePreload = function(t) {
  return e(r + "/sky/myhotel/subpages/albumList/preload/preload-kit.js").then((function(e) {
    return e && e.handleAlbumPagePreLoad(t)
  }))
};