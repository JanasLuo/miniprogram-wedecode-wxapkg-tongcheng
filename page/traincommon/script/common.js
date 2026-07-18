var e = require("./sign.js"),
  n = require("../../mergeTraincommon/new/store/storage").storage;
module.exports = {
  channelConf: {
    AppId: "wx336dcaf6a1ecf632"
  },
  userInfo: {
    memberId: "",
    openId: "",
    unionId: ""
  },
  setNewDefaultParam: function(e) {
    e = e || {};
    var t = {
      headus: 0,
      headver: "2.14.0.2",
      headtime: (new Date).getTime() / 1e3,
      openId: this.userInfo.openId || n.get("tongcheng.openid") || "",
      unionId: this.userInfo.unionId || n.get("tongcheng.unionid") || "",
      memberId: this.userInfo.memberId || n.get("tongcheng.memberid") || "",
      EncodeOpenId: n.get("tongcheng.aesOpenId") || "",
      EncodeUnionId: n.get("tongcheng.aesUnionId") || "",
      Source: 1,
      platId: 501,
      orderPlatId: 501,
      requestType: 2,
      AppId: this.channelConf.AppId
    };
    return JSON.stringify(this.extend(t, e))
  },
  formatMobile: function(e, n) {
    if (!e) return "";
    if ("8" == n || "46" == n) return e;
    var t = e.indexOf(" ") > 0 ? e.split(" ").join("") : e;
    if ("" != t) {
      var r = t.length;
      return 3 >= r ? t : 7 >= r ? t.substring(0, 3) + " " + t.substring(3, r) : t.substring(0, 3) + " " + t.substring(3, 7) + " " + t.substring(7, 11)
    }
  },
  formatIdCard: function(e) {
    return (e = e.replace(/\ /g, "")).length > 6 && (e = e.substring(0, 6) + " " + e.substring(6)), e.length > 15 && (e = e.substring(0, 15) + " " + e.substring(15)), e
  },
  _isObject: function(e) {
    return "[object Object]" === Object.prototype.toString.call(e)
  },
  _extend: function e(n, t) {
    var r;
    for (r in n)
      if (n.hasOwnProperty(r)) {
        if (this._isObject(n[r]) && this._isObject(t[r]) && e(n[r], t[r]), t.hasOwnProperty(r)) continue;
        t[r] = n[r]
      }
  },
  extend: function() {
    var e, n = arguments,
      t = {};
    if (!n.length) return {};
    for (e = n.length - 1; e >= 0; e--) this._isObject(n[e]) && this._extend(n[e], t);
    return n[0] = t, t
  },
  findIndex: function(e, n) {
    for (var t = -1, r = 0; r < e.length; r++)
      if (this.isObjectValueEqual(e[r], n, "isDelActive")) {
        t = r;
        break
      } return t
  },
  isObjectValueEqual: function(e, n, t) {
    var r = Object.getOwnPropertyNames(e),
      i = Object.getOwnPropertyNames(n);
    if (!t && r.length != i.length) return !1;
    for (var o = 0; o < r.length; o++) {
      var s = r[o];
      if (t != s && "hasChooseInAnothor" != s && e[s] !== n[s]) return !1
    }
    return !0
  },
  isEmptyObject: function(e) {
    var n;
    for (n in e) return !1;
    return !0
  },
  deepCopy: function(e) {
    var n = {};
    for (var t in e) n[t] = e[t];
    return n
  },
  urlReset: function(e) {
    return -1 != e.indexOf("=") ? e.split("=").join("!**") : e
  },
  jsonToQueryString: function(e) {
    return "?" + Object.keys(e).map((function(n) {
      return encodeURIComponent(n) + "=" + encodeURIComponent(e[n])
    })).join("&")
  },
  formatDate: function(e, n) {
    var t = new Date(e),
      r = {
        "M+": t.getMonth() + 1,
        "d+": t.getDate(),
        "h+": t.getHours(),
        "m+": t.getMinutes(),
        "s+": t.getSeconds(),
        "q+": Math.floor((t.getMonth() + 3) / 3),
        "S+": t.getMilliseconds()
      };
    for (var i in /(y+)/i.test(n) && (n = n.replace(RegExp.$1, (t.getFullYear() + "").substr(4 - RegExp.$1.length))), r) new RegExp("(" + i + ")").test(n) && (n = n.replace(RegExp.$1, 1 == RegExp.$1.length ? r[i] : ("00" + r[i]).substr(("" + r[i]).length)));
    return n
  },
  parseDate: function(e) {
    return e.match(/^\d{4}[\-\/\s+]\d{1,2}[\-\/\s+]\d{1,2}$/) ? new Date(e.replace(/[\-\/\s+]/i, "/")) : e.match(/^\d{8}$/) ? new Date(e.substring(0, 4) + "/" + e.substring(4, 6) + "/" + e.substring(6)) : "时间转换发生错误！"
  },
  signParam: function(n) {
    var t = this.setNewDefaultParam(n);
    return {
      para: t,
      sign: e(t)
    }
  },
  isSleeper: function(e) {
    return !(!e || "string" != typeof e || !(e.indexOf("卧") > -1 || "一人软包" == e))
  }
};