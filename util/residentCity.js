function t(t) {
  var n = {},
    o = void 0 === t.timeout ? 8e3 : parseInt(t.timeout, 10) || 8e3,
    c = wx.tcUtil.getUser() || {},
    i = c.openId,
    r = c.unionId,
    l = c.encryOpenId;
  Object.assign(n, {
    openId: i,
    unionId: r,
    encryOpenId: l
  }), a.requestData({
    method: "POST",
    url: "https://wx.17u.cn/homemarketapi/Home/MemberResidence",
    data: e({}, n),
    timeout: o,
    success: function(e) {
      getApp().globalData.residentCityInfo = e.data, t.callback && t.callback(e.data)
    },
    fail: function(e) {
      t.callback && t.callback(e.data)
    },
    complete: function() {}
  })
}
var e = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var a = arguments[e];
      for (var n in a) Object.prototype.hasOwnProperty.call(a, n) && (t[n] = a[n])
    }
    return t
  },
  a = require("util.js");
module.exports = {
  residentCity: function() {
    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
      a = getApp().globalData.residentCityInfo || "";
    return a ? void(e.callback && e.callback(a)) : void t(e)
  }
};