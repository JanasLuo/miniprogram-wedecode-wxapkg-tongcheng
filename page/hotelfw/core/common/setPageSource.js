exports.__esModule = !0;
var e = require("./getEnterOpts.js");
exports.setPageSourceCookie = function() {
  var t = wx.tn.getShadowInstance().$api,
    s = (e.getEnterOpts() || {}).key_app_launch_query || {},
    o = s.pageSource,
    i = s.wxSysUid;
  o ? (t.setCookie("pageSource", o), t.setCookie("wxSysUid", i), this && this.setData({
    isWxSearch: !0
  })) : (this && this.setData({
    isWxSearch: !1
  }), t.removeCookie("pageSource"), t.removeCookie("wxSysUid"))
};