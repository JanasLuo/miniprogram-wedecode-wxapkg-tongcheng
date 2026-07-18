var e = "serverTimeDiff";
module.exports = {
  getServerTime: function() {
    var t = wx.elong_api;
    if (t.getCache("enableLocalTimeZone")) return new Date;
    var a = +new Date + +(t.getCache(e) || t.getStorageSync(e) || 0);
    return a ? new Date(a) : new Date
  },
  setServerTime: function(t) {
    if (t) try {
      wx.elong_api.setCache(e, +new Date(t) - +new Date)
    } catch (e) {}
  }
};