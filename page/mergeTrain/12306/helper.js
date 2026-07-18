var e = require("../../mergeTraincommon/script/tUtil.js"),
  t = "/page/mergeTrain/12306/login/login",
  n = null,
  r = -1 != require("../../../util/api").trainRoots.online.indexOf("/uniontrain/");
module.exports = {
  selected_user_key: "train_selected_user",
  login_options_key: "train_login_options",
  login_pop_key: "train_login_pop",
  login_btn_code: "login_btn_code",
  miniapp_web: r ? "https://wx.17u.cn/miniapp/wxmp/#" : "https://wx.17u.cn/miniapptest/wxmp/#",
  toLogin: function() {
    ("/" + e.getPrevPageUrl()).indexOf(t) > -1 ? wx.navigateBack() : wx.redirectTo({
      url: t
    })
  },
  toLoginWithParams: function(n) {
    ("/" + e.getPrevPageUrl()).indexOf(t) > -1 ? wx.navigateBack() : n ? wx.redirectTo({
      url: t + (-1 == n.indexOf("?") ? "?" : "") + n
    }) : wx.redirectTo({
      url: t
    })
  },
  backPageToLogin: function(e) {
    n && clearTimeout(n), this.pollPageStatus(e)
  },
  pollPageStatus: function(t) {
    var r = this;
    n = setTimeout((function() {
      e.findPageUrlAt("/setNewPassword/setNewPassword") > -1 ? r.pollPageStatus(t) : e.findPageUrlAt("/forgetpswd/forgetpswd") > -1 && r.toLoginWithParams(t)
    }), 50)
  },
  setCheckKpToBookUrl: function(t) {
    var n = e.getStorage("tmp_loginCallbackUrl"),
      r = e.getStorage("tmp_loginBackMaybethisUrl");
    n = this.getTransferUrl(n, t), r = this.getTransferUrl(n, t), e.setStorage("tmp_loginCallbackUrl", n), e.setStorage("tmp_loginBackMaybethisUrl", r)
  },
  getTransferUrl: function(e, t) {
    var n = this;
    return t.forEach((function(t) {
      e = n.changeUrlValue(e, t.key, t.value)
    })), e
  },
  changeUrlValue: function(e, t, n) {
    var r = new RegExp("([&?]" + t + "=)[^&]*(?=&?)");
    return e.replace(r, "$1" + n)
  },
  getSegmentType: function() {
    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
      t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
    if (!e.length) return "";
    var n = e.every((function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return "T" === e.routeType
    }));
    if (!n) return "";
    var r = e.filter((function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return "2" === e.saleFlag
    })).length;
    if (r > 0) return "抢票";
    var i = t.firstSeat,
      a = t.secondSeat,
      o = t.thirdSeat,
      l = [i, a, o].filter((function(e) {
        return !!e && void 0 !== e.seatCode
      }));
    if (!l.length) return "";
    var g = l.filter((function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return 4 === e.flag
    })).length;
    return 2 === l.length && 2 === g ? "四程" : 3 === l.length || 2 === l.length && 1 === g ? "三程" : 2 !== l.length || g ? "" : "两程"
  }
};