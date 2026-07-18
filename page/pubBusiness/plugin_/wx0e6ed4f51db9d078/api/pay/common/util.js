var e = {
  cc2str: function(e) {
    for (var r = "", t = 0; t < e.length; t++) r += String.fromCharCode(e[t]);
    return r
  }
};
e.base64 = {
  key: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",
  btoa: function(r, t) {
    for (var n = (t = t || {}).key || e.base64.key, o = "", a = 0, c = t.charCodeArray ? function(e) {
        return r[e]
      } : function(e) {
        return r.charCodeAt(e)
      }; a < r.length;) {
      var u = c(a++),
        s = c(a++),
        i = c(a++);
      o += n[u >> 2] + n[(3 & u) << 4 | s >> 4] + n[isNaN(s) ? 64 : (15 & s) << 2 | i >> 6] + n[isNaN(i) ? 64 : 63 & i]
    }
    return o
  },
  atob: function(r, t) {
    for (var n = (t = t || {}).key || e.base64.key, o = {}, a = 0; a < n.length; a++) o[n[a]] = a;
    var c = [];
    for (a = 0; a < r.length;) {
      var u = o[r[a++]],
        s = o[r[a++]],
        i = o[r[a++]],
        d = o[r[a++]];
      c.push(u << 2 | s >> 4), 64 != i && c.push((15 & s) << 4 | i >> 2), 64 != d && c.push((3 & i) << 6 | d)
    }
    return t.charCodeArray ? c : e.cc2str(c)
  },
  encode: function(r) {
    return e.base64.btoa(unescape(encodeURIComponent(r)))
  },
  decode: function(r) {
    return decodeURIComponent(escape(e.base64.atob(r)))
  }
}, e.base64Encode = function(r) {
  return e.base64.encode(r)
}, e.base64Decode = function(r) {
  return e.base64.decode(r)
}, e.multiNum = function(e, r) {
  e = e || 0, r = r || 0;
  var t = 0;
  try {
    t += e.toString().split(".")[1].length
  } catch (e) {}
  try {
    t += r.toString().split(".")[1].length
  } catch (e) {}
  return Number(e.toString().replace(".", "")) * Number(r.toString().replace(".", "")) / Math.pow(10, t)
}, module.exports = e;