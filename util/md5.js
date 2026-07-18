function n(n, r) {
  var t = (65535 & n) + (65535 & r);
  return (n >> 16) + (r >> 16) + (t >> 16) << 16 | 65535 & t
}

function r(r, t, e, u, o, c) {
  return n(function(n, r) {
    return n << r | n >>> 32 - r
  }(n(n(t, r), n(u, c)), o), e)
}

function t(n, t, e, u, o, c, f) {
  return r(t & e | ~t & u, n, t, o, c, f)
}

function e(n, t, e, u, o, c, f) {
  return r(t & u | e & ~u, n, t, o, c, f)
}

function u(n, t, e, u, o, c, f) {
  return r(t ^ e ^ u, n, t, o, c, f)
}

function o(n, t, e, u, o, c, f) {
  return r(e ^ (t | ~u), n, t, o, c, f)
}

function c(r, c) {
  r[c >> 5] |= 128 << c % 32, r[14 + (c + 64 >>> 9 << 4)] = c;
  var f, i, a, h, g, l = 1732584193,
    d = -271733879,
    v = -1732584194,
    C = 271733878;
  for (f = 0; f < r.length; f += 16) i = l, a = d, h = v, g = C, l = t(l, d, v, C, r[f], 7, -680876936), C = t(C, l, d, v, r[f + 1], 12, -389564586), v = t(v, C, l, d, r[f + 2], 17, 606105819), d = t(d, v, C, l, r[f + 3], 22, -1044525330), l = t(l, d, v, C, r[f + 4], 7, -176418897), C = t(C, l, d, v, r[f + 5], 12, 1200080426), v = t(v, C, l, d, r[f + 6], 17, -1473231341), d = t(d, v, C, l, r[f + 7], 22, -45705983), l = t(l, d, v, C, r[f + 8], 7, 1770035416), C = t(C, l, d, v, r[f + 9], 12, -1958414417), v = t(v, C, l, d, r[f + 10], 17, -42063), d = t(d, v, C, l, r[f + 11], 22, -1990404162), l = t(l, d, v, C, r[f + 12], 7, 1804603682), C = t(C, l, d, v, r[f + 13], 12, -40341101), v = t(v, C, l, d, r[f + 14], 17, -1502002290), l = e(l, d = t(d, v, C, l, r[f + 15], 22, 1236535329), v, C, r[f + 1], 5, -165796510), C = e(C, l, d, v, r[f + 6], 9, -1069501632), v = e(v, C, l, d, r[f + 11], 14, 643717713), d = e(d, v, C, l, r[f], 20, -373897302), l = e(l, d, v, C, r[f + 5], 5, -701558691), C = e(C, l, d, v, r[f + 10], 9, 38016083), v = e(v, C, l, d, r[f + 15], 14, -660478335), d = e(d, v, C, l, r[f + 4], 20, -405537848), l = e(l, d, v, C, r[f + 9], 5, 568446438), C = e(C, l, d, v, r[f + 14], 9, -1019803690), v = e(v, C, l, d, r[f + 3], 14, -187363961), d = e(d, v, C, l, r[f + 8], 20, 1163531501), l = e(l, d, v, C, r[f + 13], 5, -1444681467), C = e(C, l, d, v, r[f + 2], 9, -51403784), v = e(v, C, l, d, r[f + 7], 14, 1735328473), l = u(l, d = e(d, v, C, l, r[f + 12], 20, -1926607734), v, C, r[f + 5], 4, -378558), C = u(C, l, d, v, r[f + 8], 11, -2022574463), v = u(v, C, l, d, r[f + 11], 16, 1839030562), d = u(d, v, C, l, r[f + 14], 23, -35309556), l = u(l, d, v, C, r[f + 1], 4, -1530992060), C = u(C, l, d, v, r[f + 4], 11, 1272893353), v = u(v, C, l, d, r[f + 7], 16, -155497632), d = u(d, v, C, l, r[f + 10], 23, -1094730640), l = u(l, d, v, C, r[f + 13], 4, 681279174), C = u(C, l, d, v, r[f], 11, -358537222), v = u(v, C, l, d, r[f + 3], 16, -722521979), d = u(d, v, C, l, r[f + 6], 23, 76029189), l = u(l, d, v, C, r[f + 9], 4, -640364487), C = u(C, l, d, v, r[f + 12], 11, -421815835), v = u(v, C, l, d, r[f + 15], 16, 530742520), l = o(l, d = u(d, v, C, l, r[f + 2], 23, -995338651), v, C, r[f], 6, -198630844), C = o(C, l, d, v, r[f + 7], 10, 1126891415), v = o(v, C, l, d, r[f + 14], 15, -1416354905), d = o(d, v, C, l, r[f + 5], 21, -57434055), l = o(l, d, v, C, r[f + 12], 6, 1700485571), C = o(C, l, d, v, r[f + 3], 10, -1894986606), v = o(v, C, l, d, r[f + 10], 15, -1051523), d = o(d, v, C, l, r[f + 1], 21, -2054922799), l = o(l, d, v, C, r[f + 8], 6, 1873313359), C = o(C, l, d, v, r[f + 15], 10, -30611744), v = o(v, C, l, d, r[f + 6], 15, -1560198380), d = o(d, v, C, l, r[f + 13], 21, 1309151649), l = o(l, d, v, C, r[f + 4], 6, -145523070), C = o(C, l, d, v, r[f + 11], 10, -1120210379), v = o(v, C, l, d, r[f + 2], 15, 718787259), d = o(d, v, C, l, r[f + 9], 21, -343485551), l = n(l, i), d = n(d, a), v = n(v, h), C = n(C, g);
  return [l, d, v, C]
}

function f(n) {
  var r, t = "";
  for (r = 0; r < 32 * n.length; r += 8) t += String.fromCharCode(n[r >> 5] >>> r % 32 & 255);
  return t
}

function i(n) {
  var r, t = [];
  for (t[(n.length >> 2) - 1] = void 0, r = 0; r < t.length; r += 1) t[r] = 0;
  for (r = 0; r < 8 * n.length; r += 8) t[r >> 5] |= (255 & n.charCodeAt(r / 8)) << r % 32;
  return t
}

function a(n) {
  var r, t, e = "0123456789abcdef",
    u = "";
  for (t = 0; t < n.length; t += 1) r = n.charCodeAt(t), u += e.charAt(r >>> 4 & 15) + e.charAt(15 & r);
  return u
}

function h(n) {
  return unescape(encodeURIComponent(n))
}

function g(n) {
  return function(n) {
    return f(c(i(n), 8 * n.length))
  }(h(n))
}

function l(n, r) {
  return function(n, r) {
    var t, e, u = i(n),
      o = [],
      a = [];
    for (o[15] = a[15] = void 0, u.length > 16 && (u = c(u, 8 * n.length)), t = 0; 16 > t; t += 1) o[t] = 909522486 ^ u[t], a[t] = 1549556828 ^ u[t];
    return e = c(o.concat(i(r)), 512 + 8 * r.length), f(c(a.concat(e), 640))
  }(h(n), h(r))
}
module.exports = {
  md5: function(n, r, t) {
    return r ? t ? l(r, n) : function(n, r) {
      return a(l(n, r))
    }(r, n) : t ? g(n) : function(n) {
      return a(g(n))
    }(n)
  }
};