var r = function(r, t) {
  if (Array.isArray(r)) return r;
  if (Symbol.iterator in Object(r)) return function(r, t) {
    var e = [],
      n = !0,
      a = !1,
      o = void 0;
    try {
      for (var i, h = r[Symbol.iterator](); !(n = (i = h.next()).done) && (e.push(i.value), !t || e.length !== t); n = !0);
    } catch (r) {
      a = !0, o = r
    } finally {
      try {
        !n && h.return && h.return()
      } finally {
        if (a) throw o
      }
    }
    return e
  }(r, t);
  throw new TypeError("Invalid attempt to destructure non-iterable instance")
};
module.exports = {
  processImage: function(r) {
    var t = this;
    return new Promise((function(e, n) {
      wx.createSelectorQuery().select("#topimgCanvas").fields({
        node: !0,
        size: !0
      }).exec((function(a) {
        try {
          if (!a[0] || !a[0].node) return;
          var o = a[0].node,
            i = o.getContext("2d");
          if (!i || "function" != typeof i.getImageData) return;
          var h = o.createImage();
          h.src = r, h.onload = function() {
            if (o.width = Math.floor(.125 * h.width), o.height = Math.floor(.125 * h.height), 0 !== o.width && 0 !== o.height) {
              i.clearRect(0, 0, o.width, o.height), i.drawImage(h, 0, 0, o.width, o.height);
              var r = i.getImageData(0, 0, o.width, o.height),
                n = t.getDominantColor(r.data);
              i.clearRect(0, 0, o.width, o.height), h.src = "", e(n)
            }
          }
        } catch (r) {
          n(r)
        }
      }))
    }))
  },
  getDominantColor: function(r) {
    for (var t = {}, e = 0, n = "", a = 0; a < r.length; a += 40) {
      var o = 10 * Math.floor(r[a] / 10),
        i = 10 * Math.floor(r[a + 1] / 10),
        h = 10 * Math.floor(r[a + 2] / 10);
      if (0 !== r[a + 3]) {
        var u = "rgb(" + o + ", " + i + ", " + h + ")";
        t[u] = (t[u] || 0) + 1, t[u] > e && (e = t[u], n = u)
      }
    }
    return this.getGradientBgColor(n)
  },
  getGradientBgColor: function(t) {
    var e = t.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
    if (!e) return t;
    var n = r(e, 4),
      a = (n[0], n[1]),
      o = n[2],
      i = n[3],
      h = this.darkerColor(Number(a), Number(o), Number(i), .3);
    return "linear-gradient(0deg, rgba(" + h + ", 0.9) 35%, rgba(" + h + ", 0) 100%)"
  },
  darkerColor: function(r, t, e, n) {
    n = Math.max(0, Math.min(1, n));
    var a = this.rgbToHsl(r, t, e),
      o = a.h,
      i = a.s,
      h = a.l,
      u = Math.min(100, h - h * n),
      l = this.hslToRgb(o, i, u);
    return l.r + ", " + l.g + ", " + l.b
  },
  rgbToHsl: function(r, t, e) {
    var n = r / 255,
      a = t / 255,
      o = e / 255,
      i = Math.max(n, a, o),
      h = Math.min(n, a, o),
      u = i - h,
      l = 0,
      g = 0,
      d = (i + h) / 2;
    return 0 !== u && (g = d > .5 ? u / (2 - i - h) : u / (i + h), l = i === n ? (a - o) / u + (o > a ? 6 : 0) : i === a ? (o - n) / u + 2 : (n - a) / u + 4, l /= 6), {
      h: 360 * l,
      s: 100 * g,
      l: 100 * d
    }
  },
  hslToRgb: function(r, t, e) {
    var n = r / 360,
      a = t / 100,
      o = e / 100,
      i = void 0,
      h = void 0,
      u = void 0;
    if (0 === a) i = h = u = o;
    else {
      var l = function(r, t, e) {
          return 0 > e && (e += 1), e > 1 && (e -= 1), 1 / 6 > e ? r + 6 * (t - r) * e : .5 > e ? t : 2 / 3 > e ? r + (t - r) * (2 / 3 - e) * 6 : r
        },
        g = .5 > o ? o * (1 + a) : o + a - o * a,
        d = 2 * o - g;
      i = l(d, g, n + 1 / 3), h = l(d, g, n), u = l(d, g, n - 1 / 3)
    }
    return {
      r: Math.round(255 * i),
      g: Math.round(255 * h),
      b: Math.round(255 * u)
    }
  }
};