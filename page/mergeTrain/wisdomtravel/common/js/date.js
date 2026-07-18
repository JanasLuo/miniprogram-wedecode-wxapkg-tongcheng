function e(e) {
  return new Date(e.getFullYear() + "/" + (e.getMonth() + 1) + "/" + e.getDate())
}

function t(t) {
  var r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
    n = void 0;
  return t && t.constructor == Date ? n = new Date(t.getTime()) : ("string" == typeof t && (t = t.replace(/^(\d{4})(\d{2})(\d{2})(\d{2})?(\d{2})?(\d{2})?$/, (function(e, t, r, n, o, a, i) {
    return t + "/" + r + "/" + n + " " + (o || "00") + ":" + (a || "00") + ":" + (i || "00")
  })).replace(/\-/g, "/").replace(/T/, " ").replace(/(?:\.[\d]+)?(\+[\d]+)?$/, (function(e, t) {
    return t ? " GMT" + t : ""
  }))), n = t ? new Date(t) : new Date), 1 == r ? e(n) : n
}

function r(r) {
  var n = (r = t(r)).getFullYear(),
    a = r.getYear(),
    i = r.getMonth() + 1,
    u = ("0" + i).slice(-2),
    s = r.getDate(),
    c = ("0" + s).slice(-2),
    g = r.getHours(),
    l = ("0" + g).slice(-2),
    d = r.getMinutes(),
    f = ("0" + d).slice(-2),
    D = r.getSeconds(),
    p = ("0" + D).slice(-2),
    M = r.getDay(),
    h = o[M],
    v = e(r).getTime() - e(t()).getTime();
  return {
    YYYY: n,
    YY: a,
    MM: u,
    M: i,
    DD: c,
    D: s,
    hh: l,
    h: g,
    mm: f,
    m: d,
    ss: p,
    s: D,
    w: M,
    W: h,
    X: 864e5 == v ? "明天" : 0 == v ? "今天" : h
  }
}

function n(e) {
  var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "YYYY-MM-DD",
    n = r(e);
  for (var o in n) t = t.replace(new RegExp(o, "g"), n[o]);
  return t
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.create = t, exports.getDetail = r, exports.formatDate = n, exports.diffByMinutes = function(e) {
  var t = [],
    r = Math.floor(e / 60);
  r && t.push(r + "时");
  var n = e % 60;
  return n && t.push(n + "分"), t.join("") || "超光速"
}, exports.addDay = function(e, r, o) {
  var a = t(r);
  return a.setDate(a.getDate() + (e || 0)), o ? n(a, o) : a
}, exports.dateMinus = function(e, r) {
  e = t(e), r = t(r);
  var n = e.getTime() - r.getTime();
  return {
    day: Math.floor(n / 24 / 3600 / 1e3),
    hour: Math.floor(n / 3600 / 1e3 % 24),
    minute: Math.floor(n / 1e3 / 60 % 60),
    second: Math.floor(n / 1e3 % 60)
  }
};
var o = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];