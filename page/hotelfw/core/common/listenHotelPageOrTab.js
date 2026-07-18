function e(e) {
  try {
    var o = getApp().homeComInfo;
    return t(e) || 3 === o.home_last_tab
  } catch (e) {}
}

function o() {
  return getCurrentPages()[0] || {}
}
var t = require("../../../hotel/config/common/isHotelPage");
module.exports = {
  isHotelPage: t,
  isHotelPageOrTab: e,
  listenHotelPageOrTab: function(t) {
    function n(a) {
      var r = (a || {}).path,
        u = o(),
        f = u.is,
        s = u.route;
      e(r || f || s) && (t && t(), i.$off("homeTabChange", n), wx.offAppRoute && wx.offAppRoute(n))
    }
    var a = o(),
      r = a.is,
      u = a.route;
    if (e(r || u)) t && t();
    else {
      var i = wx.tn.getShadowInstance();
      i.$on("homeTabChange", n), wx.onAppRoute && wx.onAppRoute(n)
    }
  }
};