var e = function() {
    return wx.tn.tsCommon.__assign.apply("", arguments)
  },
  t = function(e, t) {
    var a = {};
    for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (a[o] = e[o]);
    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
      var r = 0;
      for (o = Object.getOwnPropertySymbols(e); r < o.length; r++) t.indexOf(o[r]) < 0 && (a[o[r]] = e[o[r]])
    }
    return a
  };
exports.__esModule = !0, exports.TRANSFROMPAGENAME = {
  List: "hotel-list",
  SkyList: "hotel-sky-list",
  SkyList2: "hotel-sky-list2",
  Detail: "hotel-detail",
  SkyDetail: "hotel-sky-detail",
  SkyDetail2: "hotel-sky-detail2",
  Comment: "hotel-comment",
  Booking: "hotel-sky-booking",
  BookingCart: "hotel-sky-booking-cart",
  HotelImgNew: "hotel-imgNew",
  SimilarRoom: "hotel-similarroom"
};
var a = !1;
exports.default = function(o) {
  var r = o.routerMode,
    l = o.pageName,
    i = o.params,
    n = o.placeholder,
    s = o.tjParams,
    c = o.autoJump,
    m = void 0 === c || c,
    u = t(o, ["routerMode", "pageName", "params", "placeholder", "tjParams", "autoJump"]),
    g = wx.tn.getShadowInstance(),
    d = g.$router,
    p = g.$api,
    h = g.$utils,
    y = m ? {
      navigateTo: "push",
      redirectTo: "replace",
      navigateBack: "back",
      reLaunch: "reLaunch"
    } [r] || "push" : "preload",
    f = i || {},
    v = f.attachment,
    w = f._is_from_sugs,
    k = void 0 === w ? 0 : w,
    x = f.isnear,
    S = void 0 === x ? "0" : x;
  if (o.forceCleanCache && p.removeServiceCache("/api/main/flow/list/data/v2", !0), i.startlat && i.startlng && 1 == +i.coord) {
    var P = g.getCommonCache("gcj02", "openHotelPageSelector");
    if (P && P.latitude && P.longitude) {
      var O = P || {},
        C = O.latitude,
        b = O.longitude;
      i.startlat = C || "", i.startlng = b || ""
    } else if (h.wgs84ToGcj02) {
      var j = h.wgs84ToGcj02(+i.startlat, +i.startlng),
        A = j.lat,
        N = j.lon;
      i.startlat = A || "", i.startlng = N || ""
    }
  }
  p.setCache("error-correction-mode", !1);
  var M = d[y](e({
    name: exports.TRANSFROMPAGENAME[l] || l,
    query: e({}, i || {}, n || {}, s || {}, v || {}, {
      isnear: S,
      isFromSugs: k
    })
  }, u));
  return wx.tn.lastPage && "page/home/index/index" === wx.tn.lastPage.is && !a && M && (wx.trace && wx.trace.ev("home-preload-init"), M.getPreload().then((function(e) {
    return Array.isArray(e) ? e[0] : e
  })).finally((function() {
    wx.trace && wx.trace.ev("home-preload-inited")
  })), a = !0), M
};