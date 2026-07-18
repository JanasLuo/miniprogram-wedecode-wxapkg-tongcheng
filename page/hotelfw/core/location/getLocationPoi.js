function e(e) {
  var t = (e = e || {}).cityName || "",
    r = e.address || "";
  return e.isgat || 0 ? r : "" + t + r
}
var t = function() {
    return wx.tn.tsCommon.__assign.apply("", arguments)
  },
  r = function() {
    return wx.tn.tsCommon.__awaiter.apply("", arguments)
  },
  o = function() {
    return wx.tn.tsCommon.__generator.apply("", arguments)
  };
wx.tn.regeneratorRuntime;
module.exports = {
  getLocationPoi: function(a, n, i) {
    return r(this, void 0, void 0, (function() {
      var r, i, s, c, g, u, l, d, m, y, p, C, v, w, x, f, h, N, _, M, T;
      return o(this, (function(o) {
        switch (o.label) {
          case 0:
            return r = this.$utils, i = {
              wgs84: 1,
              gcj02: 5
            }, s = t({}, a, {
              lat: r.get(a, "latitude", 0),
              lng: r.get(a, "longitude", 0),
              accuracy: r.get(a, "accuracy", 9999)
            }), c = t({
              errorCode: 1,
              errMsg: "城市反解析失败"
            }, s), g = r.get(n, "extendParams", {}), u = r.get(n, "url"), l = t({
              lat: s.lat,
              lng: s.lng,
              accuracy: s.accuracy,
              version: 2,
              retry: 1,
              mixgat: 1
            }, g, {
              coord: i[s.type || "gcj02"] || 5
            }), [4, r.to(this.service.request({
              method: "get",
              url: u || "/api/main/flow/map/mixpoi",
              timeout: 7e3,
              cache: 6e5,
              data: l
            }))];
          case 1:
            return d = o.sent(), m = d[0], y = d[1], p = r.get(m, "data", {}), C = r.get(p, "errorCode"), v = r.get(y, "errorCode"), w = r.get(y, "errorMessage"), x = "MATCH_INTERNATIONAL" === C, y ? [2, Promise.reject(t({}, c, {
              errorCode: v,
              errorMessage: w || y
            }))] : p ? (f = r.get(p, "geoLocation", {}), h = f.lat, N = void 0 === h ? s.lat : h, _ = f.lng, M = void 0 === _ ? s.lng : _, T = t({}, p, s, {
              lat: N,
              lng: M,
              latitude: N,
              longitude: M,
              coordType: s.type,
              errorCode: null,
              errorMessage: "",
              errMsg: "",
              type: x ? 1 : 0,
              typeName: x ? "国际" : "国内",
              isGAT: r.get(p, "isgat", 0),
              countryCode: x ? r.get(p, "countryCode", "") : "CN",
              countryName: r.get(p, "nation", ""),
              showText: e(p),
              time: Date.now()
            }), [2, Promise.resolve(T)]) : [2, Promise.reject(c)]
        }
      }))
    }))
  }
};