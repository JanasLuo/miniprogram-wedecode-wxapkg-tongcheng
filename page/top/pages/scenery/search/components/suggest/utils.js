function e(e, t, s) {
  var a = t || 0,
    r = s || "",
    c = "",
    i = e.destIdShow,
    d = e.destShow,
    o = e.title,
    y = i ? i.split(",").map(Number).reverse() : [],
    l = d ? d.split(",").reverse() : [],
    n = Number(e.destId || 0),
    u = Number(e.destLevel || 0),
    h = y.length > 1 ? y[1] : 0;
  return 3 === u ? (a = n, r = l[u], c = "") : 4 === u ? (a = y.length > 3 ? y[3] : 0, r = l.length > 3 ? l[3] : "", c = o || "") : c = o || "", {
    countryId: h,
    cityId: a,
    cityName: r,
    keyword: c
  }
}
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var t = Object.assign || function(e) {
  for (var t = 1; t < arguments.length; t++) {
    var s = arguments[t];
    for (var a in s) Object.prototype.hasOwnProperty.call(s, a) && (e[a] = s[a])
  }
  return e
};
exports.getCitySearchInfo = e, exports.useItemClick = function(e, r) {
  var c = e.viewType,
    i = e.destId,
    d = e.title,
    o = e.resourceId,
    y = e.themeId,
    l = e.jumpUrl;
  if ("hotDest" !== c || void 0 !== r) {
    var n = {
      type: "",
      title: d
    };
    switch (c) {
      case "dest":
      case "destScenery":
      case "destSceneryPure":
        Object.assign(n, t({
          type: "list",
          isTicket: "destSceneryPure" === c,
          ch: 13
        }, a.call(this, e)));
        break;
      case "destDayTour":
      case "destDayTourPure":
        Object.assign(n, t({
          type: "dayTripList",
          ch: 2041
        }, a.call(this, e)));
        break;
      case "destWifi":
      case "destCard":
        Object.assign(n, {
          type: "wifiPhoneList",
          tab: "destWifi" === c ? 1 : 2,
          areaId: i,
          ch: "destWifi" === c ? 2054 : 2056
        });
        break;
      case "hotDest":
        Object.assign(n, t({
          type: "list",
          ch: 2051
        }, a.call(this, e, r)));
        break;
      case "scenery":
        Object.assign(n, {
          type: "detail",
          resourceId: o,
          ch: 14
        });
        break;
      case "dayTour":
        Object.assign(n, {
          type: "dayTripDetail",
          resourceId: o,
          ch: 2042
        });
        break;
      case "wifi":
      case "card":
        Object.assign(n, {
          type: "wifiPhoneDetail",
          resourceId: o,
          ch: "wifi" === c ? 2055 : 2057
        });
        break;
      case "destTheme":
        var u = a.call(this, e);
        u.keyword = d ? d.replace("·", "") : "", Object.assign(n, t({
          type: "list",
          theme: y,
          ch: 2052
        }, u));
        break;
      case "activity":
        Object.assign(n, {
          type: "url",
          url: l,
          ch: 2053
        });
        break;
      case "prohibitedWord":
        Object.assign(n, t({
          type: "list",
          pureKeyword: !0,
          ch: 2050
        }, a.call(this, e)));
        break;
      case "noResult":
        Object.assign(n, t({
          type: "list",
          pureKeyword: !0,
          ch: 2064
        }, a.call(this, e)))
    }
    s.useNavigateToResource.call(this, n)
  }
}, exports.useTrackData = function(e) {
  var t = e.viewType,
    s = e.fullMatch,
    a = [];
  switch (t) {
    case "dest":
      a = [100792, 100793];
      break;
    case "destScenery":
    case "destDayTour":
    case "destCard":
    case "destWifi":
      a = [100741, 100742];
      break;
    case "destSceneryPure":
    case "destDayTourPure":
      a = [100743, 100744];
      break;
    case "scenery":
      a = s ? [100747, 100748] : [100749, 100750];
      break;
    case "dayTour":
      a = [100751, 100752];
      break;
    case "destTheme":
      a = [100753, 100754];
      break;
    case "activity":
      a = [100755, 100756];
      break;
    case "card":
      a = [100757, 100758];
      break;
    case "wifi":
      a = [100759, 100760];
      break;
    case "noResult":
      a = [100761, 100762]
  }
  return a.length ? {
    exposureId: a[0],
    clickId: a[1]
  } : {
    exposureId: "",
    clickId: ""
  }
};
var s = require("../../utils"),
  a = function(t, s) {
    var a = this.searchStore,
      r = a.cityId,
      c = a.cityName,
      i = a.keyword,
      d = a.isCitySelect,
      o = t.viewType,
      y = t.destShow,
      l = void 0 === y ? "" : y,
      n = t.destination,
      u = t.hotDest,
      h = void 0 === u ? [] : u,
      b = {
        cityId: r,
        cityName: c,
        keyword: i
      };
    if ("dest" === o && d) {
      var p = e(t, r, c);
      Object.assign(b, p)
    } else if ("hotDest" === o && void 0 !== s) {
      var v = h[s],
        k = v.id,
        f = void 0 === k ? 0 : k,
        I = v.shortName,
        m = void 0 === I ? "" : I,
        w = v.name,
        g = void 0 === w ? "" : w;
      b.cityId = f, b.cityName = m || g, b.keyword = b.cityName
    } else n && 3 === n.level ? (b.cityId = n.id || 0, b.cityName = n.shortName || n.name || "") : n && 4 === n.level && (b.cityId = n.pid || 0, b.cityName = l);
    return b
  };