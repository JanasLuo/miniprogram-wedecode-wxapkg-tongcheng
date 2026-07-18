function t(t, e) {
  return "elong" === e ? t : "tc" === e ? n({
    info: {
      lat: t.lat,
      lng: t.lng,
      id: t.cityId,
      name: t.cityName,
      address: t.address,
      fromType: 1,
      type: t.type || 0
    },
    time: +new Date,
    isOutLand: t.isOutLand,
    attachment: t.attachment,
    isgat: t.isgat,
    locationInfo: {
      lat: t.lat,
      lng: t.lng,
      accuracy: t.accuracy
    }
  }, t) : t
}

function e() {
  this.$api.removeEStorage(l)
}

function o() {
  this.$api.removeEStorage(c)
}

function a() {
  this.$api.removeEStorage(g)
}
var n = function() {
    return wx.tn.tsCommon.__assign.apply("", arguments)
  },
  i = 24e4,
  c = "xcx_hotel_location",
  l = "poiCache",
  s = 13e3,
  g = "locationCache";
module.exports = {
  CACHE_TIME: i,
  COMMON_CACHE_KEY: c,
  setPoiCache: function(t) {
    var e = this.$utils;
    this.$api.setEStorage(l, e.cloneJson(t), +new Date + i)
  },
  getPoiCache: function() {
    var t = this.$utils,
      e = this.$api.getEStorage(l);
    return t.isObjectLike(e) ? t.cloneJson(e) : ""
  },
  setCommonCache: function(e) {
    void 0 === e && (e = {}), +this.$utils.get(e, "accuracy", -1) > 0 && this.$api.setEStorage(c, t(e, "tc"))
  },
  getCommonCache: function(e, o) {
    void 0 === e && (e = "gcj02"), void 0 === o && (o = "");
    var a = this.$utils,
      n = this.$api.getEStorage(c),
      l = n || {},
      s = l.coordType,
      g = l.lat,
      r = l.lng;
    if (!g || !r) return "";
    var u = function(t, e, o) {
      a.set(n, "coordType", o), [
        ["geoLocation.lat", "geoLocation.lng"],
        ["locationInfo.lat", "locationInfo.lng"],
        ["lat", "lng"],
        ["latitude", "longitude"],
        ["info.lat", "info.lng"]
      ].forEach((function(o) {
        a.set(n, o[0], t), a.set(n, o[1], e)
      }))
    };
    if (+new Date - a.get(n, "time", +new Date) > i) return "";
    if ("wgs84" === s && "gcj02" === e) {
      var h = a.wgs84ToGcj02(+g, +r);
      u(h.lat, h.lon, "gcj02")
    }
    if ("gcj02" === s && "wgs84" === e) {
      var f = a.gcj02ToWgs84(+g, +r);
      u(f.lat, f.lon, "wgs84")
    }
    return n ? t(n, "elong") : n
  },
  setLocationCache: function(t) {
    var e, o = t.latitude,
      a = t.longitude,
      i = t.type,
      c = "wgs84" === i ? "gcj02" : "wgs84",
      l = "wgs84" === i ? "wgs84ToGcj02" : "gcj02ToWgs84";
    if (t && o && a && i) {
      var r = wx.elong_utils[l](o, a),
        u = r.lat,
        h = r.lon,
        f = ((e = {})[i] = t, e[c] = n({}, t, {
          type: c,
          latitude: u,
          longitude: h
        }), e);
      return this.$api.setEStorage(g, f, +new Date + s)
    }
  },
  getLocationCache: function(t) {
    return void 0 === t && (t = "gcj02"), (this.$api.getEStorage(g) || {})[t] || ""
  },
  clearAllCache: function() {
    e.call(this), o.call(this), a.call(this)
  }
};