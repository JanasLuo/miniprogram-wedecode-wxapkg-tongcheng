Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.gcj02ToWgs84 = function(n, s) {
  return t.gcj02ToWgs84(n, s)
}, exports.getDistance = function(n, s, i, a) {
  return t.getDistance(n, s, i, a)
}, exports.wgs84ToGcj02 = function(n, s) {
  return t.wgs84ToGcj02(n, s)
};
var t = {
  PI: 3.141592653589793,
  delta: function(t, n) {
    var s = 6378245,
      i = .006693421622965943,
      a = this.transformLat(n - 105, t - 35),
      r = this.transformLon(n - 105, t - 35),
      h = t / 180 * this.PI,
      o = Math.sin(h);
    o = 1 - i * o * o;
    var e = Math.sqrt(o);
    return {
      lat: a = 180 * a / (s * (1 - i) / (o * e) * this.PI),
      lon: r = 180 * r / (s / e * Math.cos(h) * this.PI)
    }
  },
  wgs84ToGcj02: function(t, n) {
    if (this.outOfChina(t, n)) return {
      lat: t,
      lon: n
    };
    var s = this.delta(t, n);
    return {
      lat: (t + s.lat).toFixed(6),
      lon: (n + s.lon).toFixed(6)
    }
  },
  gcj02ToWgs84: function(t, n) {
    if (this.outOfChina(t, n)) return {
      lat: t,
      lon: n
    };
    var s = this.delta(t, n);
    return {
      lat: (t - s.lat).toFixed(6),
      lon: (n - s.lon).toFixed(6)
    }
  },
  outOfChina: function(t, n) {
    return n < 72.004 || n > 137.8347 || t < .8293 || t > 55.8271
  },
  transformLat: function(t, n) {
    var s = 2 * t - 100 + 3 * n + .2 * n * n + .1 * t * n + .2 * Math.sqrt(Math.abs(t));
    return s += 2 * (20 * Math.sin(6 * t * this.PI) + 20 * Math.sin(2 * t * this.PI)) / 3, s += 2 * (20 * Math.sin(n * this.PI) + 40 * Math.sin(n / 3 * this.PI)) / 3, s += 2 * (160 * Math.sin(n / 12 * this.PI) + 320 * Math.sin(n * this.PI / 30)) / 3
  },
  transformLon: function(t, n) {
    var s = 300 + t + 2 * n + .1 * t * t + .1 * t * n + .1 * Math.sqrt(Math.abs(t));
    return s += 2 * (20 * Math.sin(6 * t * this.PI) + 20 * Math.sin(2 * t * this.PI)) / 3, s += 2 * (20 * Math.sin(t * this.PI) + 40 * Math.sin(t / 3 * this.PI)) / 3, s += 2 * (150 * Math.sin(t / 12 * this.PI) + 300 * Math.sin(t / 30 * this.PI)) / 3
  },
  getDistance: function(t, n, s, i) {
    if (t && s && n && i) {
      var a = function(t) {
          return t * Math.PI / 180
        },
        r = a(t),
        h = a(s),
        o = r - h,
        e = a(n) - a(i);
      return 2 * Math.asin(Math.sqrt(Math.pow(Math.sin(o / 2), 2) + Math.cos(r) * Math.cos(h) * Math.pow(Math.sin(e / 2), 2))) * 6378137
    }
    return 9999999999
  }
};