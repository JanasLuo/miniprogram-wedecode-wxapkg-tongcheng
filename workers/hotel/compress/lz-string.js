Object.defineProperty(exports, "__esModule", {
  value: !0
});
var r, e, t = (r = String.fromCharCode, e = {
  compressToBase64: function(r) {
    if (null == r) return "";
    var t = e._compress(r, 6, (function(r) {
      return "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=".charAt(r)
    }));
    switch (t.length % 4) {
      default:
      case 0:
        return t;
      case 1:
        return t + "===";
      case 2:
        return t + "==";
      case 3:
        return t + "="
    }
  },
  compress: function(t) {
    return e._compress(t, 16, (function(e) {
      return r(e)
    }))
  },
  _compress: function(r, e, t) {
    if (null == r) return "";
    var o, s, p, u = {},
      a = {},
      c = "",
      h = "",
      n = "",
      f = 2,
      l = 3,
      i = 2,
      d = [],
      w = 0,
      y = 0;
    for (p = 0; p < r.length; p += 1)
      if (c = r.charAt(p), Object.prototype.hasOwnProperty.call(u, c) || (u[c] = l++, a[c] = !0), h = n + c, Object.prototype.hasOwnProperty.call(u, h)) n = h;
      else {
        if (Object.prototype.hasOwnProperty.call(a, n)) {
          if (n.charCodeAt(0) < 256) {
            for (o = 0; i > o; o++) w <<= 1, y == e - 1 ? (y = 0, d.push(t(w)), w = 0) : y++;
            for (s = n.charCodeAt(0), o = 0; 8 > o; o++) w = w << 1 | 1 & s, y == e - 1 ? (y = 0, d.push(t(w)), w = 0) : y++, s >>= 1
          } else {
            for (s = 1, o = 0; i > o; o++) w = w << 1 | s, y == e - 1 ? (y = 0, d.push(t(w)), w = 0) : y++, s = 0;
            for (s = n.charCodeAt(0), o = 0; 16 > o; o++) w = w << 1 | 1 & s, y == e - 1 ? (y = 0, d.push(t(w)), w = 0) : y++, s >>= 1
          }
          0 == --f && (f = Math.pow(2, i), i++), delete a[n]
        } else
          for (s = u[n], o = 0; i > o; o++) w = w << 1 | 1 & s, y == e - 1 ? (y = 0, d.push(t(w)), w = 0) : y++, s >>= 1;
        0 == --f && (f = Math.pow(2, i), i++), u[h] = l++, n = String(c)
      } if ("" !== n) {
      if (Object.prototype.hasOwnProperty.call(a, n)) {
        if (n.charCodeAt(0) < 256) {
          for (o = 0; i > o; o++) w <<= 1, y == e - 1 ? (y = 0, d.push(t(w)), w = 0) : y++;
          for (s = n.charCodeAt(0), o = 0; 8 > o; o++) w = w << 1 | 1 & s, y == e - 1 ? (y = 0, d.push(t(w)), w = 0) : y++, s >>= 1
        } else {
          for (s = 1, o = 0; i > o; o++) w = w << 1 | s, y == e - 1 ? (y = 0, d.push(t(w)), w = 0) : y++, s = 0;
          for (s = n.charCodeAt(0), o = 0; 16 > o; o++) w = w << 1 | 1 & s, y == e - 1 ? (y = 0, d.push(t(w)), w = 0) : y++, s >>= 1
        }
        0 == --f && (f = Math.pow(2, i), i++), delete a[n]
      } else
        for (s = u[n], o = 0; i > o; o++) w = w << 1 | 1 & s, y == e - 1 ? (y = 0, d.push(t(w)), w = 0) : y++, s >>= 1;
      0 == --f && (f = Math.pow(2, i), i++)
    }
    for (s = 2, o = 0; i > o; o++) w = w << 1 | 1 & s, y == e - 1 ? (y = 0, d.push(t(w)), w = 0) : y++, s >>= 1;
    for (;;) {
      if (w <<= 1, y == e - 1) {
        d.push(t(w));
        break
      }
      y++
    }
    return d.join("")
  }
});
exports.default = t;