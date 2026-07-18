function e(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.preFetchHotelData = exports.HOTEL_CACHE_KEY = void 0;
var t = e(require("./api")),
  o = e(require("./navigation")),
  r = require("../../../util/userInfo"),
  a = (wx.tn.regeneratorRuntime, getApp()),
  i = exports.HOTEL_CACHE_KEY = "book3_scenery_resource_hotel";
exports.preFetchHotelData = function(e) {
  r.getUnionid((function(r, d) {
    var n = e.sid,
      l = e.wxrefid,
      s = void 0 === l ? "" : l,
      u = e.anchorDetailCh,
      c = e.anchorListCh,
      p = e.anchorPCh,
      g = e.topHotelIds,
      f = wx.getSystemInfoSync().windowWidth,
      h = o.default.getNewCh(2030),
      C = o.default.getIf(),
      y = o.default.getOf(),
      x = parseFloat((f / 750 * 180).toFixed(2)),
      _ = a.wlGlobalData.trackLocation,
      I = {
        barIds: ["29909"],
        resourceId: Number(n),
        pageWidth: f - x,
        userKey: r,
        deviceId: r,
        unionId: r,
        openId: d,
        pageFrom: "scenerywxxcx",
        refid: s,
        uCityId: _ && _.cityId || "",
        uLng: _ && _.longitude || "",
        uLat: _ && _.latitude || "",
        gpsType: 3,
        pch: p || h,
        pof: y,
        pif: C,
        btColor: "linear-gradient(271deg, #00C180 0%, #1BC76E 99%)",
        ondDayTravelSize: 7,
        detailCh: u,
        listCh: c,
        topHotelIds: g
      };
    wx.removeStorageSync(i), getApp().wlGlobalData.HOTEL_CACHE_KEY_FLAG = 1, t.default.fetchCrossListWithCheck({
      params: I
    }, (function(e) {
      e && 200 === e.StateCode && e.Body && e.Body.length && wx.setStorageSync(i, JSON.stringify({
        sid: n,
        data: e.Body && e.Body.length && e.Body[0]
      }))
    }))
  }))
};