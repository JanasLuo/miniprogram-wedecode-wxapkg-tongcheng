exports.__esModule = !0;
var e = require("../../utils/helper.js");
exports.checkSessionToken = function(o) {
  if (!o) return o;
  try {
    var t = wx.elong_utils,
      r = wx.elong_api,
      i = "SessionToken",
      s = "sessiontoken";
    if (!e.isXapi(o.url)) return o;
    var n = o.header.Cookie;
    if (!t.isString(n) || n.indexOf(i + "=") < 0) {
      var a = r.getCookie(i) || r.getEStorage(s) || t.get(getApp(), "globalData.hotelSessionToken") || r.getStorageSync("elong." + s) || "";
      if (a) {
        var g = Date.now() + 2592e5;
        r.setCookie(i, a, g), r.setEStorage(s, a, g), o.header.Cookie = r.getAllCookie()
      }
    }
  } catch (e) {}
  return o
};