function e(e) {
  return "page/home/index/index" === e
}

function t() {
  return (wx.tn.lastPage || {}).route || ""
}

function i(e) {
  void 0 === e && (e = {});
  var t = this.$utils,
    i = this.systemInfo,
    o = e.silent,
    c = void 0 !== o && o,
    a = e.type,
    n = void 0 === a ? "gcj02" : a,
    s = e.getInlandPoiConfig,
    l = e.getOutlandPoiConfig,
    u = (i || {}).platform,
    g = r.call(this, n),
    h = t.get(g, "accuracy", 9999);
  return g && h > 0 && (c ? 300 : "devtools" === u ? 65 : 40) >= h && !(s || l) ? g : ""
}

function o() {
  return c(this, void 0, void 0, (function() {
    var e, t;
    return a(this, (function(i) {
      switch (i.label) {
        case 0:
          return wx._hotconfig ? [4, Promise.race([wx._hotconfig, wx.elong_utils.sleep(500)])] : [3, 2];
        case 1:
          i.sent(), i.label = 2;
        case 2:
          return (e = wx.tcUtil.getPreloadLocInfo()) && e.lat && e.lng && e.time && (t = +(this.$api.getCache("HOT_CONFIG_PRE_LOAD_LOC") || {}).expireMs, t && Date.now() - e.time <= t) ? (A.send.call(this, "preload_loc_used", {}, {
            msg: e
          }), [2, {
            latitude: e.lat,
            longitude: e.lng,
            type: "wgs84"
          }]) : [2, null]
      }
    }))
  }))
}
var c = function() {
    return wx.tn.tsCommon.__awaiter.apply("", arguments)
  },
  a = function() {
    return wx.tn.tsCommon.__generator.apply("", arguments)
  },
  n = require("./cache.js"),
  r = n.getCommonCache,
  s = n.getPoiCache,
  l = n.COMMON_CACHE_KEY,
  u = n.setCommonCache,
  g = n.setPoiCache,
  h = n.CACHE_TIME,
  d = n.clearAllCache,
  y = require("./location.js").getLocation,
  f = require("./permission.js"),
  m = f.getLocationPermission,
  _ = f.checkLocationPermission,
  p = require("./getLocationPoi.js").getLocationPoi,
  C = require("./notifcation.js"),
  v = C.getLocationStatus,
  P = C.setLocationStatus,
  L = C.emitLocationEvent,
  w = require("./realtime.js"),
  k = w.startRealtimeLocation,
  j = w.stopRealtimeLocation,
  x = w.getRealtimeLocationInfo,
  I = w.getRealtimeLocationLog,
  R = w.clearRealtimeLocationLog,
  A = require("./collection.js"),
  b = (wx.tn.regeneratorRuntime, !0),
  O = function(e, t, i, o, n) {
    return c(this, void 0, void 0, (function() {
      var o, c, r, s, l;
      return a(this, (function(a) {
        switch (a.label) {
          case 0:
            return [4, this.$utils.to(p.call(this, e, t, i))];
          case 1:
            return o = a.sent(), c = o[0], r = o[1], c ? (g.call(this, c), u.call(this, c), s = {}, l = {
              key_cityname: "cityName",
              cityid: "cityIdOther",
              key_cityid: "cityId",
              key_map_brand: "brand",
              key_countryCode: "countryCode",
              key_district: "district",
              key_address: "address",
              int_accuracy: "accuracy",
              int_horizontalAccuracy: "horizontalAccuracy",
              key_province: "province",
              key_speed: "speed",
              int_verticalAccuracy: "verticalAccuracy",
              key_type: "typeName",
              key_coordType: "coordType"
            }, Object.keys(l).forEach((function(e) {
              s[e] = c[l[e]] || ""
            })), A.send.call(this, "getpoi_success", {
              coord: {
                lat: e.latitude || "",
                lng: e.longitude || ""
              }
            }, s, n), [2, Promise.resolve(c)]) : r ? (A.send.call(this, "getpoi_fail", {
              coord: {
                lat: e.latitude || "",
                lng: e.longitude || ""
              }
            }, {}, n), [2, Promise.reject(r)]) : [2]
        }
      }))
    }))
  };
module.exports = {
  homeInit: function(e) {
    void 0 === e && (e = 0);
    var t = wx.tn.__shadowInstance__,
      i = t.$utils,
      o = t.$api.getEStorage(l);
    i.get(o, "time", 0) + h < +new Date && (d.call(t), o = null);
    return o || {
      errCode: 1e3,
      errorCode: 1e3,
      errMsg: "定位获取缓存失败，无结果或缓存失效",
      showText: "附近酒店"
    }
  },
  getLocation: y,
  getLocationInfo: function(n) {
    return void 0 === n && (n = {}), c(this, void 0, void 0, (function() {
      var c, r, s, l, h, f, m, C, v, w, k, j, x, I, R, E, S, D, T, $, q, H, M, F, N, G, z, K, U, Y, B, J, Q, V, W, X, Z, ee, te, ie = this;
      return a(this, (function(a) {
        switch (a.label) {
          case 0:
            if (r = (c = this).$utils, s = c.$api, l = n.initiative = r.get(n, "initiative", !0), (h = n.skipAuthGuide = r.get(n, "skipAuthGuide", !1)) && !l ? (f = !0, n.silent = !0) : f = n.silent = r.get(n, "silent", !1), m = n.showPrivacy = r.get(n, "showPrivacy", !1), C = n.forceShowPrivacy = r.get(n, "forceShowPrivacy", !1), v = getCurrentPages() || [], w = wx.tn.lastPage, A.init.call(this, f), k = i.call(this, n), f && k) return P(0), L(5, k), L(0), [2, Promise.resolve(k)];
            a.label = 1;
          case 1:
            return a.trys.push([1, 4, , 5]), r.get(n, "locationInfo") || n.force ? [3, 3] : [4, o.call(this)];
          case 2:
            (j = a.sent()) && (n.locationInfo = j), a.label = 3;
          case 3:
            return [3, 5];
          case 4:
            return x = a.sent(), this.handleCaptureCatch(x), [3, 5];
          case 5:
            return (I = r.get(n, "locationInfo")) ? (P(2), L(4), [4, r.to(p.call(this, I))]) : [3, 7];
          case 6:
            if (R = a.sent(), E = R[0], te = R[1], P(0), E) return g.call(this, E), u.call(this, E), A.send.call(this, "conf_locationinfo_succ", {
              coord: {
                lat: I.latitude || "",
                lng: I.longitude || ""
              }
            }, {}, w), L(5, E), L(0), [2, Promise.resolve(E)];
            if (te) return A.send.call(this, "conf_locationinfo_fail", {
              coord: {
                lat: I.latitude || "",
                lng: I.longitude || ""
              }
            }, {}, w), L(6, te), L(0), [2, Promise.reject(te)];
            a.label = 7;
          case 7:
            return h ? (S = !0, D = null, [3, 10]) : [3, 8];
          case 8:
            return [4, r.to(_.call(this, {
              silent: f,
              showPrivacy: m,
              forceShowPrivacy: C
            }))];
          case 9:
            T = a.sent(), S = T[0], D = T[1], a.label = 10;
          case 10:
            return s.setCache("getLocationFailReason", r.get(D, "errMsg", "")), S ? (b && (n.isHighAccuracy = !1), e(t()) && !n.type && (n.type = "wgs84"), P(1), L(1), [4, r.to(y.call(this, n))]) : [3, 13];
          case 11:
            return $ = a.sent(), q = $[0], H = $[1], s.setCache("getLocationFailReason", r.get(H, "errMsg", "")), H ? (P(0), L(3, H), L(0), [2, Promise.reject(H)]) : q ? (M = i.call(this, n), F = +r.get(M, "lat", -1), N = +r.get(M, "lng", -1), G = r.get(k, "coordType", "gcj02"), z = r.get(q, "type", "gcj02"), K = +r.get(q, "speed", -1), U = +r.get(q, "latitude", 0), Y = +r.get(q, "longitude", 0), B = M ? r.getDistance(F, N, U, Y) : -1, L(2, q), J = +s.getCache("locDriftSwitch", 0) > 0, Q = +s.getCache("locDriftDistance", 0), V = +s.getCache("locDriftSpeed", 0), J && (!l && M || M && Q >= B && V >= K) ? (A.send.call(this, "use_cache", {
              coord: {
                lat: F,
                lng: N
              }
            }, {
              str3: z,
              key_latitude: U,
              key_longitude: Y,
              poi2: U + "," + Y,
              key_coordType: G,
              key_lat: F,
              key_lng: N,
              key_distance: B,
              float_distance: B
            }, w), P(0), L(5, M), L(0), [2, Promise.resolve(M)]) : (P(2), L(4), W = r.get(n, "getInlandPoiConfig", {}), X = r.get(n, "getOutlandPoiConfig", {}), [4, r.to(O.call(this, q, W, X, f, w))])) : [3, 13];
          case 12:
            return Z = a.sent(), ee = Z[0], te = Z[1], ee ? (b && (n.isHighAccuracy = !0, n.highAccuracyExpireTime = 3e3, b = !1, P(1), y.call(this, n).then((function(i) {
              var o = r.get(q, "accuracy", -1),
                c = r.get(i, "accuracy", -1),
                a = r.get(i, "latitude", 0),
                n = r.get(i, "longitude", 0),
                s = e(t());
              o >= c && s && (a !== U || n !== Y) && (P(2), O.call(ie, i, W, X, f, w).then((function(e) {
                var t = v[0],
                  i = r.get(ee, "address", ""),
                  o = r.get(e, "address", "");
                t.toHotelLocation && i !== o && t.toHotelLocation("", 10, "", {
                  useFakeResult: !0,
                  fakeResult: e
                }, (function() {
                  A.send.call(ie, "getpoi_fixed_succ", {}, {
                    poi1: ee,
                    poi2: e
                  }, w)
                })), P(0)
              })).catch((function() {
                P(0)
              })))
            })).catch((function() {
              P(0)
            }))), P(0), L(5, ee), L(0), [2, Promise.resolve(ee)]) : (P(0), L(6, te), L(0), [2, Promise.reject(te)]);
          case 13:
            return D ? (d.call(this), P(0), L(3, D), L(0), [2, Promise.reject(D)]) : [2, Promise.reject("未知定位错误")]
        }
      }))
    }))
  },
  getLocationPoi: p,
  getLocationPermission: m,
  checkLocationPermission: _,
  $setCommonCache: u,
  getPoiCache: s,
  getCommonCache: r,
  clearAllPoiCache: d,
  startRealtimeLocation: k,
  stopRealtimeLocation: j,
  getRealtimeLocationInfo: x,
  getRealtimeLocationLog: I,
  clearRealtimeLocationLog: R,
  getLocationStatus: v
};