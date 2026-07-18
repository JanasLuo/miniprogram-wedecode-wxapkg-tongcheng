var e = require("../../../@babel/runtime/helpers/objectSpread2"),
  n = require("../../../util/userInfo"),
  t = require("../../../util/userProfile");
module.exports = {
  getUserProfile: t.getUserProfile,
  login: function() {
    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
      t = !1;
    return e.hasOwnProperty("implementSucc") && (t = e.implementSucc), new Promise((function(o, i) {
      (0, n.getUnionid)((function() {
        var e = wx.tcUtil.getUser();
        "function" == typeof o && o(e)
      }), (function(e) {
        "function" == typeof i && i(e)
      }), e.isMust, t)
    }))
  },
  elLogin: function() {
    var t = [n.getsessiontoken, n.getElongCardNo];
    return new Promise((function(n, o) {
      Promise.all(t).then((function(t) {
        var o = wx.tcUtil.getUser(),
          i = e({
            hotelSessionToken: t[0],
            cardNo: t[1].cardNo
          }, o);
        "function" == typeof n && n(i)
      })).catch((function(e) {
        "function" == typeof o && o(e)
      }))
    }))
  },
  getElSessionToken: function() {
    return new Promise((function(e, t) {
      (0, n.getsessiontoken)().then((function(n) {
        "function" == typeof e && e({
          sessiontoken: n
        })
      })).catch((function(e) {
        "function" == typeof t && t(e)
      }))
    }))
  }
};