require("../../../../@babel/runtime/helpers/Arrayincludes");
var e = "page/hotel/pages/",
  n = {
    HOTEL_PAGES: [e + "sky/list/index", e + "sky/detail/index", e + "sky/sug/index", e + "sky/sugs/index", e + "sky/booking/index", e + "sky/listmapv2/index", e + "inlandnew/booking/index", e + "inlandnew/vitalviews/detail/index", e + "common/hotel-city-selector/index", e + "sky/hotel-list-sse/index", e + "common/hotel-keyword/index", "https://x.elong.com/hotelcommon/hotelcollect", "https://x.elong.com/wxhotelh5/#/abroadHotelMap"]
  },
  t = {
    HOTEL_PAGES: [e + "sky/orderdetail/index"]
  },
  o = ["wxnearby_8icon"],
  i = ["wxhotelgeneral", "wxhomesug_01", "wxmylocation", "wxhotelgeneral-global"];
module.exports = {
  shouldShowExternalToast: function(e, r) {
    void 0 === r && (r = {});
    try {
      var l = r.ch,
        s = void 0 === l ? "" : l,
        a = getCurrentPages(),
        d = a[a.length - 1].$referer || {},
        u = d.h5Path || d.path || "";
      if (!u || "unknown" === u) return !0;
      if (t.HOTEL_PAGES.some((function(e) {
          return u.includes(e)
        }))) return !0;
      var c = e.includes("/list/");
      if (c && o.includes(s)) return !0;
      var x = n.HOTEL_PAGES.slice().some((function(e) {
          return u.includes(e)
        })),
        h = !1;
      return c && (h = i.includes(s)), !x && !h
    } catch (e) {
      return !1
    }
  },
  getToastConfig: function() {
    return {
      text: "请确认入离时间、人数是否正确",
      duration: 3e3
    }
  },
  INTERNAL_FLOW_PAGES: n,
  EXTERNAL_FLOW_PAGES: t,
  LIST_EXTERNAL_CHANNELS: o,
  LIST_INTERNAL_CHANNELS: i
};