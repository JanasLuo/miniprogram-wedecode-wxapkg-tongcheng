module.exports = {
  coldBootFlag: function(o, e) {
    void 0 === o && (o = "get"), void 0 === e && (e = !1);
    var t = wx.elong_api,
      i = "coldBoot";
    if ("get" === o) {
      var r = t.getCache(i);
      return void 0 === r || r
    }
    return "set" === o ? t.setCache(i, e) : void 0
  }
};