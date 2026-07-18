function e() {
  var e = wx.elong_api.getCache("homePageStayTimeStart") || t || 0;
  return (e ? +new Date : 0) - e
}
exports.__esModule = !0, exports.sendXlogTiming = function() {
  var t = this.$api,
    i = {},
    a = "page/home/index/index" === this.$referer.path,
    o = a ? e() : t.getCache("lastStayTime"),
    s = a ? e() : t.getCache("lastTotalStayTime");
  o && (i.int_stayTime = o, t.removeCache("lastStayTime")), s && (i.int_execTime = s, t.removeCache("lastTotalStayTime")), this.xlog("timing", i), this._sendXlogTiming = !0, this.$$emit("_sendXlogTiming")
}, exports.startHomeStayTime = function() {
  ["hotel-list", "hotel-sky-list", "hotel-detail", "hotel-sky-detail", "hotel-city-selector", "hotel-keyword", "hotel-webview"].indexOf(this.$route.name) > -1 && "page/home/index/index" === this.$referer.path && this.$api.setCache("homePageStayTimeStart", +new Date)
};
var t = +new Date;