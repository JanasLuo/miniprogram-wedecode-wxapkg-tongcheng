function e() {
  var e = getCurrentPages();
  return e[e.length - 1].route
}

function r() {
  var e = getCurrentPages(),
    r = e[e.length - 1];
  return r ? r.options : {}
}

function t() {
  var e = getCurrentPages(),
    r = e[e.length - 1],
    t = r.route,
    n = r.options,
    g = t + "?";
  for (var i in n) {
    g += i + "=" + n[i] + "&"
  }
  return g = g.substring(0, g.length - 1), n.wxrefid || (n.refid && (g = g.replace("refid", "wxrefid")), n.refId && (g = g.replace("refId", "wxrefid"))), g
}

function n() {
  var e = getCurrentPages();
  if (e.length < 2) return "";
  var r = e[e.length - 2];
  if (!r) return "";
  var t = "/" + r.route,
    n = r.options,
    g = t + "?";
  if (r.route.indexOf("home") >= 0 && n.tab) {
    for (var i in g += "tab=" + n.tab + "&", n)
      if ("tab" != i) {
        g += i + "=" + n[i] + "&"
      }
  } else
    for (var a in n) {
      g += a + "=" + n[a] + "&"
    }
  return g.substring(0, g.length - 1)
}

function g(e, r, t) {
  var n = r + t;
  return e.top >= r && e.bottom <= n ? "full" : e.bottom > r && e.top < n ? "partial" : "hidden"
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.getCurrentPageUrl = e, exports.getCurrentPageArgs = r, exports.getCurrentPageUrlWithArgs = t, exports.getlastPageUrlWithArgs = n, exports.checkVisibility = g, exports.default = {
  getCurrentPageUrl: e,
  getCurrentPageArgs: r,
  getCurrentPageUrlWithArgs: t,
  getlastPageUrlWithArgs: n,
  checkVisibility: g
};