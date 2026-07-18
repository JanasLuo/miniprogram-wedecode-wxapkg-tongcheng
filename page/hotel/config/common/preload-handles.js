function e(e) {
  return [r(e)]
}
var t = require("./service-api.js"),
  o = t.bookingPreload,
  l = t.bookingCartPreload,
  r = t.skyListService,
  i = t.skyListMapV2,
  s = t.detailPreload,
  a = {
    "hotel-sky-list": e,
    "hotel-sky-list2": e,
    "hotel-sky-detail": s,
    "hotel-sky-detail2": s,
    "hotel-sky-booking": function(e, t) {
      return [o(e, t)]
    },
    "hotel-sky-orderdetail": t.orderdetailPreload,
    "hotel-sky-albumList": t.albumPagePreload,
    "hotel-sky-listmapv2": i,
    "hotel-sky-booking-cart": function(e, t) {
      return [l(e, t)]
    }
  };
module.exports = {
  preloadHandles: a
};