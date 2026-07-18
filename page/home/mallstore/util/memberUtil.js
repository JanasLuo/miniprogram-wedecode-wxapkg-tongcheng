Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.QSAjax = function(n) {
  return new Promise((function(i, o) {
    (0, t.getUnionid)((function(t, r, a, s) {
      var u = n.data;
      (0, e.requestData)({
        url: "https://wx.17u.cn/qiushiinnerapi/" + n.url,
        header: {
          "Content-Type": "application/json;",
          platform: "WX_MP",
          secToken: s,
          osType: wx.tcUtil.getSystemInfoSync().system.indexOf("iOS") >= 0 ? 1 : 0
        },
        method: n.method || "post",
        data: u,
        success: function(e) {
          i(e)
        },
        fail: function(e) {
          o(e)
        }
      })
    }), (function(e) {
      o(e)
    }))
  }))
}, exports.ajax = function(n, i, o) {
  var r = "https://wx.17u.cn/membercenteruserapi/";
  i && (r = "https://wx.17u.cn/");
  var a = "20241205_01";
  return n.data ? n.data.versionNo = a : n.data = {
    versionNo: a
  }, new Promise((function(i, a) {
    (0, t.getUnionid)((function(t, s, u, c) {
      o && (n.data.openId = s), (0, e.requestData)({
        url: r + n.url,
        header: {
          "Content-Type": "application/json;",
          platform: 3,
          secToken: c || c,
          osType: wx.tcUtil.getSystemInfoSync().system.indexOf("iOS") >= 0 ? 1 : 0
        },
        method: n.method || "post",
        data: n.data,
        success: function(e) {
          i(e)
        },
        fail: function(e) {
          a(e)
        }
      })
    }), (function(e) {
      a(e)
    }))
  }))
}, exports.ev = function(e, t) {
  var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "点击";
  i.ev("page/home/mallassist/mallhome/eliteIndex", 2e3, "^平台：微信_小程序^".concat(e, "^"), "".concat(t), "黑卡页面", n || "点击")
}, exports.jumpToUrl = function(e, t) {
  if (e)
    if (-1 != e.indexOf("/page/home/index/index")) {
      var n = this.getOptions(e) || {};
      i.switchHome(n)
    } else if (-1 != e.indexOf("/page/")) wx.navigateTo({
    url: e
  });
  else {
    e.indexOf("refid=") <= 0 && (e = e.indexOf("?") > 0 ? e + "&refid=" + t : e + "?refid=" + t);
    var o = "/page/home/webview/webview?needwrap=1&src=" + encodeURIComponent(e);
    wx.navigateTo({
      url: o
    })
  }
}, exports.replaceOrAddRefid = void 0, exports.showToast = function(e) {
  i.showToast(e, "none", 2e3)
};
var e = require("../../../../util/util"),
  t = require("../../../../util/userInfo"),
  n = null,
  i = require("../../../../util/common.js");
exports.replaceOrAddRefid = function(e, t) {
  if (n) return n(e, t);
  try {
    var i = require("../../../activetemplate/membercenter/util/index.js").replaceOrAddRefid;
    if (console.log("memberUtil->", i), i) return (n = i)(e, t)
  } catch (e) {}
  return e
};