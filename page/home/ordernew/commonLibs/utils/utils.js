var e = require("../../../../../@babel/runtime/helpers/interopRequireDefault").default;
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.convertIntlTimeStamp = exports.consultUrl = exports.clearObserver = void 0, exports.debounce = function(e, t, o) {
  var r;
  return function() {
    var n = this,
      i = arguments,
      c = o && !r;
    clearTimeout(r), r = setTimeout((function() {
      r = null, o || e.apply(n, i)
    }), t), c && e.apply(n, i)
  }
}, exports.observerIntersection = exports.obElementShow = exports.navigateToOtherMP = exports.goHotelDetail = exports.goConsultFunc = exports.getBoundingRect = exports.getAB = void 0, exports.openUrl = i, exports.pulldownRefreshThrottle = exports.parseTime = void 0, exports.redirectUrl = function(e) {
  if (console.log("redirectUrl", e), e) try {
    if (new RegExp("^/page/home/index/index+", "i").test(e)) return void wx.reLaunch({
      url: e
    });
    if (/^\/page\//gi.test(e)) /^\/page\/hotel\//gi.test(e) ? wx.elong_api.redirectTo({
      url: e
    }) : wx.redirectTo({
      url: e
    });
    else {
      var t = encodeURIComponent(e.replace(/^(http:\/\/|https:\/\/|\/\/)((\w|=|\?|\.|\/|&|-)+)/g, "https://$2"));
      wx.redirectTo({
        url: "/page/home/webview/webview?src=".concat(t)
      })
    }
  } catch (e) {}
}, exports.showModal = void 0;
var t = require("../../../../hotelfw/js/misc/toOrderdetail"),
  o = e(require("./dayjs/index")),
  r = require("../../../../../util/userInfo"),
  n = e(require("./newTrack"));

function i(e) {
  var t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
    o = arguments.length > 2 ? arguments[2] : void 0;
  console.log("openUrl", e);
  try {
    if (t) wx.switchTab({
      url: e
    });
    else {
      if (new RegExp("^/page/home/index/index+", "i").test(e)) return void wx.reLaunch({
        url: e
      });
      if (/^\/page\//gi.test(e)) /^\/page\/hotel\//gi.test(e) ? wx.elong_api.navigateTo({
        url: e
      }) : wx.navigateTo({
        url: e,
        routeType: o
      });
      else {
        var r = encodeURIComponent(e.replace(/^(http:\/\/|https:\/\/|\/\/)((\w|=|\?|\.|\/|&|-)+)/g, "https://$2"));
        wx.navigateTo({
          url: "/page/home/webview/webview?src=".concat(r)
        })
      }
    }
  } catch (e) {}
}
exports.parseTime = function(e) {
  if ("number" != typeof e || e <= 0) return "";
  var t = "",
    o = Math.floor(e / 864e5),
    r = Math.floor(e % 864e5 / 36e5),
    n = Math.floor(e % 36e5 / 6e4);
  return o && (t += "".concat(o, "天")), r && (t += "".concat(r, "小时")), n && (t += "".concat(n, "分钟")), t
};
exports.goHotelDetail = function(e) {
  (0, t.getOrderdetail)(e)
};
exports.convertIntlTimeStamp = function(e) {
  var t = e.split("-")[0],
    r = e.split("-")[1].padStart(2, "0"),
    n = e.split("-")[2].padStart(2, "0");
  return (0, o.default)("".concat(t, "-").concat(r, "-").concat(n, "T00:00:00+08:00")).valueOf()
};
exports.navigateToOtherMP = function(e) {
  var t = e.appid,
    o = void 0 === t ? "" : t,
    r = e.path,
    n = void 0 === r ? "" : r,
    i = (e.params, e.embeddedMiniProgram),
    c = void 0 !== i && i,
    a = e.success,
    l = void 0 === a ? function() {} : a,
    s = e.fail,
    u = {
      appId: o,
      path: n,
      extraData: {},
      envVersion: "release",
      success: l,
      fail: void 0 === s ? function() {} : s
    },
    p = c ? wx.openEmbeddedMiniProgram : wx.navigateToMiniProgram;
  p || (p = wx.navigateToMiniProgram), o && p(u)
};
exports.getBoundingRect = function(e, t) {
  var o = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
  return new Promise((function(r, n) {
    var i = o ? "selectAll" : "select";
    t.createSelectorQuery()[i](e).boundingClientRect((function(e) {
      r(e)
    })).exec()
  }))
};
exports.showModal = function(e, t) {
  var o = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "确认",
    r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "点错了";
  return new Promise((function(n, i) {
    wx.showModal({
      title: e,
      content: t,
      confirmText: o,
      confirmColor: "#18b861",
      cancelText: r,
      cancelColor: "#333333",
      complete: function(e) {
        e.confirm && n(!0), e.cancel && n(!1)
      }
    })
  }))
};
var c = "https://wx.17u.cn/kefu/#/other?plat=wxordercenter";
exports.consultUrl = c;
exports.goConsultFunc = function() {
  var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
    t = c;
  e && e.OrderConsultationUrl && (t = e.OrderConsultationUrl), i(t)
};
exports.pulldownRefreshThrottle = function() {
  var e, t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 6e4,
    o = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4,
    r = t,
    n = o,
    i = !0,
    c = 0;
  return function() {
    return c++, clearTimeout(e), i = !(c > n), e = setTimeout((function() {
      c = 0
    }), r), i
  }
};
exports.getAB = function(e) {
  return new Promise((function(t, o) {
    (0, r.getAbTesting)([e], (function(o) {
      var r = (o || {})[e] || "Z";
      console.info("%cgetAbTesting------\x3e".concat(r), "background:#00BF4C;padding:10px;color: #fff;font-size: 14px;"), t(r)
    }))
  }))
};
var a = function(e, t, o) {
  var r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
  try {
    var n = e.createIntersectionObserver(r);
    return n.relativeToViewport().observe(t, o), n
  } catch (e) {
    console.log("observerIntersection异常", e)
  }
};
exports.observerIntersection = a;
exports.obElementShow = function(e, t, o) {
  var r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
  try {
    return a(e, t, (function(e) {
      e.intersectionRatio > 0 && (console.log("ele show"), n.default.show(o))
    }), r)
  } catch (e) {
    console.log("obElementShow注册异常")
  }
};
exports.clearObserver = function(e) {
  e && (e.disconnect(), e = null)
};