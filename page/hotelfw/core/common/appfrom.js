function e(e) {
  if (e) {
    var t = wx.elong_api;
    t.setCache(r, +e), t.setEStorage(r, +e)
  }
}

function t(t, r, i) {
  var o = i.appfrom || ((wx.tn.lastPage || {}).options || {}).appfrom || "";
  if (o) e(o);
  else if (["hotel-list", "hotel-detail", "hotel-orderdetail", "hotel-limiter", "hotel-sky-list", "hotel-sky-detail", "hotel-sky-orderdetail"].includes(r)) {
    var n = i || {},
      a = n.ch,
      l = void 0 === a ? "" : a,
      c = n.crossDiversion,
      s = void 0 === c ? 0 : c,
      x = n.islocation,
      f = void 0 === x ? "" : x,
      d = n.isMaintain,
      u = void 0 === d ? "" : d,
      g = n.isLaunch,
      h = void 0 === g ? "" : g,
      p = n.isNearByHotel,
      w = void 0 === p ? 0 : p,
      y = n.pageSource,
      m = l || wx.elong_api.getCookie("ch") || "",
      v = t.getScene(),
      b = 0,
      k = {
        4: ["wxmylocation", "wxhotelgeneral", "wxcitynearby", "wxkeywordnearby", "city", "wxkeywordsug", "entrybar", "wxhotelgeneral-global", "tcwxor_orderdetail", "wxhotel_reby_icon", "wxnearby_8icon", "hongbaoclick"],
        7: ["wxindex_search"],
        55: ["wxhome"]
      },
      O = {
        6: [1007, 1008, 1035, 1043, 1044, 1045, 1046, 1058, 1067, 1069, 1082, 1084, 1095, 1020],
        89: [1129]
      };
    b || 1 != +w || (b = 65), b || "searchForIt" !== y || (b = 92), !b && v && [1074].indexOf(v) > -1 && (b = 4), b || (b = m && Object.keys(k).filter((function(e) {
      return k[e].indexOf(m) > -1
    }))[0] || 0), b || !m || 0 !== m.indexOf("wxtr") && 0 !== m.indexOf("wxfl") && 0 !== m.indexOf("wxsc") && 0 !== m.indexOf("wxbus") || (b = 5), b || (b = Object.keys(O).filter((function(e) {
      return O[e].indexOf(v) > -1
    }))[0] || 0), b || 1 != +s && "true" !== String(f) && "true" !== String(u) && "true" !== String(h) || (b = 6), e(b)
  }
}
require("../../../../@babel/runtime/helpers/Arrayincludes");
var r = "appfrom";
module.exports = {
  setAppfrom: function(t) {
    var i = wx.elong_api,
      o = i.getCache(r);
    return o || (e(t ? +t : 55), i.getCache(r))
  },
  getAppfrom: function() {
    return wx.elong_api.getCache(r) || 55
  },
  routeAppfrom: function(e, r) {
    var i = r.config;
    t(e, i.name, i.query)
  },
  setPageAppfrom: t
};