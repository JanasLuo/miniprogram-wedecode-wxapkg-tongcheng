Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.addostm = function(e, n, r, t) {
  p = {
    btn: e,
    pname: n,
    pos: r,
    cardId: t
  }
}, exports.appendTrack = function(e) {
  s("/page/pubBusiness/views/mineindent/mineindent", "".concat(e), "我的订单", "click")
}, exports.ckIsFresh = function(e) {
  try {
    var n = p,
      t = e.that;
    if (n && n.btn) {
      d(), n.cardId && e.singleFunc ? e.singleFunc(n.cardId, t) : e.pageFunc ? e.pageFunc(3) : t && t.onPullDownRefresh(3);
      var o = getCurrentPages(),
        a = o[o.length - 1].route;
      "page/home/ordernew/order" == a && (a = "page/home/order/order");
      var c = "^订单操作^自动刷新^".concat(n.btn, "^").concat(n.pname, "^").concat(n.pos);
      r.ev(a, "my_orders", "minapp_my_orders920", c, "我的订单", "onshow")
    }
  } catch (e) {}
}, exports.compareVersion = function(e) {
  return r.compareVersion(c, e)
}, exports.extendVer = void 0, exports.getLastPage = function() {
  try {
    var e = getCurrentPages();
    if (e.length >= 2) return e[e.length - 2].route
  } catch (e) {}
  return ""
}, exports.getThridOrderTip = function() {
  return l
}, exports.openUrl = function(e) {
  var n = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
  if (e) try {
    if (n) wx.switchTab({
      url: e
    });
    else {
      if (new RegExp("^/page/home/index/index+", "i").test(e)) return void wx.reLaunch({
        url: e
      });
      if (/^\/page\//gi.test(e)) /^\/page\/hotel\//gi.test(e) ? wx.elong_api.navigateTo({
        url: e
      }) : wx.navigateTo({
        url: e
      });
      else {
        var r = encodeURIComponent(e.replace(/^(http:\/\/|https:\/\/|\/\/)((\w|=|\?|\.|\/|&|-)+)/g, "https://$2"));
        wx.navigateTo({
          url: "/page/home/webview/webview?src=".concat(r)
        })
      }
    }
  } catch (e) {}
}, exports.regeneratorRuntime = void 0, exports.removeostm = d, exports.requireInterface = function(n, r) {
  var o = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "GET";
  return new Promise((function(c, s) {
    i().then((function(i) {
      var u = i.unionId,
        p = i.openId;
      try {
        t.requestData({
          url: n,
          method: o,
          canDomainDemotion: !0,
          data: e({
            unionId: u,
            openId: p,
            cts: Date.now(),
            entertype: 2,
            token: a.globalData.TCsectoken || "",
            mainVer: a.appVersion
          }, r),
          success: function(e) {
            c(e)
          },
          fail: function(e) {
            s(e)
          }
        })
      } catch (e) {
        s(e)
      }
    })).catch((function(e) {
      s(e)
    }))
  }))
}, exports.searchTrack = function(e, n) {
  s("/page/home/ordernew/indents/search/search", "".concat(e), "my_orders", n = n || "搜索")
}, exports.setThridOrderTip = function(e) {
  l = e
}, exports.trackObj = function(e) {
  if (!e || !e.value) return;
  var n = e.pagename || "",
    t = e.productCode || "my_orders",
    o = e.label || "minapp_my_orders920",
    a = e.value,
    c = e.category || "我的订单",
    i = e.action || "click";
  try {
    r.ev(n, t, o, a, c, i)
  } catch (e) {
    console.warn("埋点异常")
  }
};
var e = require("../../../../../@babel/runtime/helpers/objectSpread2"),
  n = "../../../../../",
  r = require("".concat(n, "util/common.js")),
  t = require("".concat(n, "util/util")),
  o = require("".concat(n, "util/userInfo")),
  a = getApp(),
  c = wx.tcUtil.getSystemInfoSync().SDKVersion;

function i() {
  return new Promise((function(e, n) {
    o.getUnionid((function(n, r) {
      e({
        unionId: n,
        openId: r
      })
    }), (function(e) {
      console.warn("获取用户信息失败:".concat(e)), n(e)
    }))
  }))
}

function s(e, n, t, o) {
  try {
    r.ev(e, "my_orders", "minapp_my_orders920", n, t, o)
  } catch (e) {
    console.warn("埋点异常")
  }
}
var u = require("".concat(n, "util/regenerator-runtime.js"));
exports.regeneratorRuntime = u;
var p = null;

function d() {
  p = null
}
exports.extendVer = "1.0.1";
var l = "此订单您通过第三方合作平台预订，您可便捷管理该订单。若您不需要关注此类订单，可前往“我的”-“设置”-“隐私设置”-“第三方合作平台订单展示”进行关闭。";