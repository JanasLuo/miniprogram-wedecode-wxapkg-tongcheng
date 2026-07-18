function e(e, t) {
  t.$utils.set(getApp(), "globalData.hotel.wxOutLandTimeHours", e)
}
module.exports = {
  getLocalTimeZone: function() {
    return -wx.tcDate().$zone
  },
  getBaseTime: function(t, i, n) {
    var r = wx.tcDate,
      a = this.$timezoneUtil,
      o = this;
    if (n) {
      if (i = Number(i), 1 >= t) {
        var m = a.getTimeByTimeZone(8, "YYYY/MM/DD HH:mm:ss");
        return e(a.getTimeByTimeZone(8, "HH"), o), this.eDate(m).toDate()
      }
      if (100 == +i || isNaN(i)) return e((new Date).getHours(), o), new Date;
      var s = a.getTime(),
        D = a.getTimeZoneOffset(),
        u = a.timeZoneConvert(s, D, i, "YYYY/MM/DD HH:mm:ss"),
        H = a.timeZoneConvert(s, D, i, "HH");
      return e(Number(H), o), this.eDate(u).toDate()
    }
    if (1 >= t) {
      var T = a.getTimeByTimeZone(8, "YYYY/MM/DD HH:mm:ss");
      return e(a.getTimeByTimeZone(8, "HH"), o), this.eDate(T).toDate()
    }
    if (100 == +i || isNaN(i)) return new Date;
    m = r().unix();
    var Y = r(new Date).$zone;
    return new Date(1e3 * (m - 3600 * (-Y - i)))
  }
};