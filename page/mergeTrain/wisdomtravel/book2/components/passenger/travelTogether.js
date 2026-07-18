var e = require("../../../../../mergeTraincommon/script/tUtil"),
  t = "train.travelTogether.clickFlag",
  r = !1,
  n = !1,
  a = !1;
module.exports = {
  isFirstUse: function(r) {
    r && r(!e.getStorage(t))
  },
  random: function() {
    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10,
      t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
    e = e || 10, t = t || 0;
    var r = Math.random() * (e - t) + t;
    return Math.floor(r)
  },
  getUserCount: function() {
    return this.random(7e4, 6e4)
  },
  setFirstUseFlag: function() {
    e.setStorage(t, 1)
  },
  getWechatMembers: function(t) {
    var r = this,
      n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
    e.apiPost("QueryWechatMember", e.getApiPara(n), (function(n, a) {
      var o = e.getBackData(n, a, !0);
      r.setIsToShare(!(o || []).length), t && t(o), o || e.pushListenEvent({
        QueryWechatMember: a
      })
    }), {
      showLoading: !1
    })
  },
  setIsToShare: function(e) {
    r = e
  },
  isToShare: function() {
    return r
  },
  isUserTrigger: function() {
    return n
  },
  setUserTrigger: function(e) {
    n = e
  },
  get isShared() {
    return a
  },
  set isShared(e) {
    a = e
  },
  shareCallback: null,
  millisecondToDate: function(e) {
    var t = e / 1e3,
      r = Math.floor(t / 3600),
      n = Math.floor(t % 3600 / 60),
      a = t % 60;
    return "" + (r > 0 ? r + "小时" : "") + (n > 0 ? n + "分" : "") + (a > 0 ? a + "秒" : "")
  }
};