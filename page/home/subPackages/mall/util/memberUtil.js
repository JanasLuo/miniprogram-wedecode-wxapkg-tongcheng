Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.QSAjax = function(n) {
  return new Promise((function(o, i) {
    (0, t.getUnionid)((function(t, r, a, s) {
      var c = n.data;
      (0, e.requestData)({
        url: "https://wx.17u.cn/qiushiinnerapi/" + n.url,
        header: {
          "Content-Type": "application/json;",
          platform: "WX_MP",
          secToken: s,
          osType: wx.tcUtil.getSystemInfoSync().system.indexOf("iOS") >= 0 ? 1 : 0
        },
        method: n.method || "post",
        data: c,
        success: function(e) {
          o(e)
        },
        fail: function(e) {
          i(e)
        }
      })
    }), (function(e) {
      i(e)
    }))
  }))
}, exports.QSCReq = function(n) {
  return new Promise((function(o, i) {
    (0, t.getUnionid)((function(t, r, a, s) {
      var c = n.data;
      (0, e.requestData)({
        url: "https://wx.17u.cn/qiushiseckill" + n.url,
        header: {
          "Content-Type": "application/json;",
          platform: "WX_MP",
          secToken: s,
          osType: wx.tcUtil.getSystemInfoSync().system.indexOf("iOS") >= 0 ? 1 : 0
        },
        method: n.method || "post",
        data: c,
        success: function(e) {
          o(e)
        },
        fail: function(e) {
          i(e)
        }
      })
    }), (function(e) {
      i(e)
    }))
  }))
}, exports.ajax = function(n, o, i) {
  var r = "https://wx.17u.cn/membercenteruserapi/";
  o && (r = "https://wx.17u.cn/");
  var a = "20241205_01";
  return n.data ? n.data.versionNo = a : n.data = {
    versionNo: a
  }, new Promise((function(o, a) {
    (0, t.getUnionid)((function(t, s, c, u) {
      i && (n.data.openId = s), (0, e.requestData)({
        url: r + n.url,
        header: {
          "Content-Type": "application/json;",
          platform: 3,
          secToken: u || u,
          osType: wx.tcUtil.getSystemInfoSync().system.indexOf("iOS") >= 0 ? 1 : 0
        },
        method: n.method || "post",
        data: n.data,
        success: function(e) {
          o(e)
        },
        fail: function(e) {
          a(e)
        }
      })
    }), (function(e) {
      a(e)
    }))
  }))
}, exports.configAjax = function(n) {
  return new Promise((function(o, i) {
    (0, t.getUnionid)((function(t, r, a, s) {
      var c = n.data;
      (0, e.requestData)({
        url: "https://wx.17u.cn/" + n.url,
        header: {
          "Content-Type": "application/json;",
          platform: "WX_MP",
          secToken: s,
          osType: wx.tcUtil.getSystemInfoSync().system.indexOf("iOS") >= 0 ? 1 : 0
        },
        method: n.method || "post",
        data: c,
        success: function(e) {
          o(e)
        },
        fail: function(e) {
          i(e)
        }
      })
    }), (function(e) {
      i(e)
    }))
  }))
}, exports.ev = function(e, t) {
  var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "点击",
    i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "下单省钱";
  o.ev("page/home/subPackages/mall/index", 2e3, "^平台：微信_小程序^".concat(e, "^"), "".concat(t), i, n || "点击")
}, exports.jumpToUrl = function(e, t) {
  if (e)
    if (-1 != e.indexOf("/page/home/index/index")) {
      var n = this.getOptions(e) || {};
      o.switchHome(n)
    } else if (-1 != e.indexOf("/page/")) wx.navigateTo({
    url: e
  });
  else {
    e.indexOf("refid=") <= 0 && (e = e.indexOf("?") > 0 ? e + "&refid=" + t : e + "?refid=" + t);
    var i = "/page/home/webview/webview?needwrap=1&src=" + encodeURIComponent(e);
    wx.navigateTo({
      url: i
    })
  }
}, exports.replaceOrAddRefid = void 0, exports.showToast = function(e) {
  o.showToast(e, "none", 2e3)
};
var e = require("../../../../../util/util"),
  t = require("../../../../../util/userInfo"),
  n = null,
  o = require("../../../../../util/common.js");
exports.replaceOrAddRefid = function(e, t) {
  if (n) return n(e, t);
  try {
    var o = require("../../../activetemplate/membercenter/util/index.js").replaceOrAddRefid;
    if (console.log("memberUtil->", o), o) return (n = o)(e, t)
  } catch (e) {}
  return e
};