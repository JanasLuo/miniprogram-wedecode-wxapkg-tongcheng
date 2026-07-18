function e(e) {
  if (!e) return null;
  var o = n()[e];
  if (o) return o.value;
  var i = a()[e];
  if (i) {
    if (i.expires >= Date.now()) return i.value;
    t(e)
  }
  return null
}

function o(e, o, t) {
  var n = wx.elong_utils,
    a = n.isString,
    l = n.isNumber,
    s = n.isBoolean;
  a(e) && null != o && "" !== o && (a(o) || l(o) || s(o)) && (t > 0 ? r(e, o, t) : i(e, o))
}

function t(e) {
  i(e, null), r(e, null)
}

function n() {
  return l || (wx.elong_api.getCache("cookie") || wx.elong_api.setCache("cookie", {}), l = wx.elong_api.getCache("cookie") || {})
}

function i(e, o) {
  l = n(), null == o ? delete l[e] : l[e] = {
    value: o
  }, wx.elong_api.setCache("cookie", l)
}

function a() {
  return s || (wx.elong_api.getEStorage("cookie") || wx.elong_api.setEStorage("cookie", {}), s = wx.elong_api.getEStorage("cookie") || {})
}

function r(e, o, t) {
  s = a(), null == o ? delete s[e] : s[e] = {
    value: o,
    expires: +new Date(t) || 0
  }, wx.elong_api.setEStorage("cookie", s)
}
exports.__esModule = !0;
var l = null,
  s = null;
exports.getCookie = e, exports.getAllCookie = function(o) {
  void 0 === o && (o = "text");
  var t = Object.assign({}, a(), n()),
    i = {};
  return Object.keys(t).forEach((function(o) {
    var t = e(o);
    null != t && (i[o] = t)
  })), "text" === o ? Object.keys(i).map((function(e) {
    return e + "=" + encodeURIComponent(i[e])
  })).join("; ") : i
}, exports.setCookie = o, exports.setResponseCookie = function(e) {
  if (e) {
    var t = [];
    Array.isArray(e) ? t = e : "string" == typeof e && (t = e.replace(/(HttpOnly?)|(httponly?)|(Domain=[^,;]+[;\s])|(domain=[^,;]+[;\s])|(Path=[^,;]+[;\s])|(path=[^,;]+[;\s])/g, "").replace(/(Domain=[^,]+[,\s])|(domain=[^,]+[,\s])|(Path=[^,]+[,\s])|(path=[^,]+[,\s])/g, ",").split(" ,")), t.map((function(e) {
      var t = {
        key: "",
        value: "",
        expires: 0
      };
      e.split(";").map((function(e) {
        var o = e.split("=")[0].replace(/\s/g, ""),
          n = e.split("=")[1] || "";
        "H5Channel" === o && (n = decodeURIComponent(n)), "expires" === o.toLowerCase() ? t.expires = +new Date(n) : o && n && '""' !== n && "''" !== n && !["Domain", "domain", "Path", "path", "Secure", "HttpOnly", "httponly", "SameSite"].filter((function(e) {
          return e === o
        })).length && (t.key = o, t.value = n)
      }));
      var n = t.key,
        i = t.value,
        a = t.expires;
      n && i && o(n, i, a)
    }))
  }
}, exports.removeCookie = t, exports.clearCookie = function() {
  l = {}, s = {}, wx.elong_api.setCache("cookie", l), wx.elong_api.setEStorage("cookie", s)
};