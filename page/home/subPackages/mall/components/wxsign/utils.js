var e = require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default;
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.ajax = o, exports.debounce = function(e, t) {
  var n;
  return function() {
    for (var r = arguments.length, o = new Array(r), a = 0; a < r; a++) o[a] = arguments[a];
    var i = this;
    n && clearTimeout(n), n = setTimeout((function() {
      e.apply(i, o)
    }), t)
  }
}, exports.getFiveDays = function() {
  for (var e = new Date, t = [], n = -2; n <= 2; n++) {
    var r = new Date(e);
    r.setDate(e.getDate() + n), a(r, "yyyy-MM-dd"), t.push(a(r, "yyyy-MM-dd"))
  }
  return t
}, exports.getStorageSync = function(e) {
  try {
    var t = wx.getStorageSync("".concat(e));
    if (t) return t.EXPIRED && t.EXPIRED <= Date.now() ? (wx.removeStorageSync("".concat(e)), null) : t.DATA
  } catch (e) {
    return null
  }
}, exports.go = function() {
  var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
    t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
    n = wx.navigateTo;
  if (t) return void(n = wx.navigateToMiniProgram)({
    path: e,
    appId: t
  });
  0 == e.indexOf("https://") && (e = "/page/home/webview/webview?src=".concat(encodeURIComponent(e))), 0 == e.indexOf("/page/home/index/index") && (n = wx.reLaunch), e && n({
    url: e
  })
}, exports.participatedYesterday = function() {
  o({
    url: "wxmpsign/share/mileage/yesterdayParticipateInShareMileage",
    method: "get",
    data: {}
  }).then((function(e) {
    var t = e.data || {};
    200 == t.code && t.data && o({
      url: "wxmpsign/share/mileage/finishSignInTime",
      method: "get",
      data: {}
    }).then((function(e) {})).catch((function(e) {
      console.log(e)
    }))
  })).catch((function(e) {
    console.log(e)
  }))
}, exports.setStorageSync = function(e, t, n) {
  var r = {
    DATA: t
  };
  n > 0 && (r.EXPIRED = Date.now() + n), wx.setStorageSync("".concat(e), r)
}, exports.trackEvent = function(e, t, n) {
  r.default.ev("/page/AC/sign/msindex/msindex", 2e3, t, n, "里程签到2026", e)
};
var t = require("../../../../../../util/util"),
  n = require("../../../../../../util/userInfo"),
  r = e(require("../../../../../../util/common"));

function o(e) {
  return new Promise((function(r, o) {
    (0, n.getUnionid)((function(n, a, i, u) {
      (0, t.requestData)({
        url: "https://wx.17u.cn/" + e.url,
        header: {
          platform: "WX_MP",
          osType: wx.tcUtil.getSystemInfoSync().system.indexOf("iOS") >= 0 ? 1 : 0,
          secToken: u,
          "TC-MALL-PLATFORM-CODE": "WX_MP",
          "TC-MALL-USER-TOKEN": u
        },
        method: e.method || "post",
        data: e.data,
        success: function(e) {
          r(e)
        },
        fail: function(e) {
          o(e)
        }
      })
    }), (function(e) {
      o(e)
    }))
  }))
}

function a(e, t) {
  var n = {
    "M+": e.getMonth() + 1,
    "d+": e.getDate(),
    "h+": e.getHours() % 12 == 0 ? 12 : e.getHours() % 12,
    "H+": e.getHours(),
    "m+": e.getMinutes(),
    "s+": e.getSeconds(),
    "q+": Math.floor((e.getMonth() + 3) / 3),
    S: e.getMilliseconds(),
    a: e.getHours() < 12 ? "上午" : "下午",
    A: e.getHours() < 12 ? "AM" : "PM"
  };
  for (var r in /(y+)/.test(t) && (t = t.replace(RegExp.$1, (e.getFullYear() + "").substr(4 - RegExp.$1.length))), n) new RegExp("(" + r + ")").test(t) && (t = t.replace(RegExp.$1, 1 === RegExp.$1.length ? n[r] : ("00" + n[r]).substr(("" + n[r]).length)));
  return t
}