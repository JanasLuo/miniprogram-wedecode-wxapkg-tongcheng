var a = getApp(),
  e = require("util.js");
module.exports = {
  show: function(n) {
    var l = n.basePageUrl || "",
      r = n.isShowPri || !1,
      o = e.extend(!0, {}, n, {
        callback: "calendarCallback"
      });
    a.globalData.calendarCallback = function(a) {
      return n.callback && n.callback(a)
    }, o.isFlightCross = !!n.isFlightCross, n.rangeFn && (o.rangeFn = "calendarRangeFn", a.globalData.calendarRangeFn = function(a) {
      return n.rangeFn(a)
    }), n.rangeUnPass && (o.rangeUnPass = "calendarrangeUnPass", a.globalData.calendarrangeUnPass = function(a) {
      return n.rangeUnPass(a)
    }), n.goBack && (o.goBack = "calendargoBack", a.globalData.calendargoBack = function(a) {
      n.goBack(a)
    }), n.ishotelInterLocaltime && n.hotelInterLocal && (o.ishotelInterLocaltime = !0, o.hotelInterLocal = n.hotelInterLocal), a.globalData.calendarParam = o;
    var c = r ? "" : "?isNotShowPri=true";
    l ? wx.navigateTo({
      url: l + "page/common/calendar/calendar" + c,
      routeType: o.halfScreen ? "wx://modal" : ""
    }) : wx.navigateTo({
      url: "/page/common/calendar/calendar",
      routeType: o.halfScreen ? "wx://modal" : ""
    })
  }
};