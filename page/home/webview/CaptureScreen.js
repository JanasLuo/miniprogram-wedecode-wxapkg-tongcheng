require("../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../util/common");

function t() {
  var t = getCurrentPages(),
    n = t[t.length - 1];
  !n || "page/home/webview/webview" != n.route && "page/home/webview-ac/webview-ac" != n.route || (n.setData({
    showFeedback: !0
  }), (0, e.ev)(n.route, 2e3, "截屏组件", "意见反馈", "微信小程序H5组件", "曝光"), setTimeout((function() {
    n.setData({
      showFeedback: !1
    })
  }), 3e3), n._tapFeedback = function() {
    wx.navigateTo({
      url: "/page/home/webview/webview?stopCapture=1&src=" + encodeURIComponent("https://wx.17u.cn/kefu/#/suggestionNew/index/selectProject/0?h5=".concat(encodeURIComponent(n.nowSrc)))
    }), (0, e.ev)(n.route, 2e3, "截屏组件", "截屏组件", "微信小程序H5组件", "点击")
  }, n._closeFeedback = function() {
    n.setData({
      showFeedback: !1
    })
  })
}
var n = !1;
var i = null,
  c = !1;

function a() {
  var e = getCurrentPages() || [];
  return 0 === e.length || 1 === e.length && ["page/home/webview/webview", "page/home/webview-ac/webview-ac", "page/independent/webview/webview"].includes(e[0].route)
}
module.exports = {
  onCaptureScreen: function(e) {
    e.stopCapture ? n = !0 : wx.tcUtil.onUserCaptureScreen(t)
  },
  offCaptureScreen: function() {
    n || wx.tcUtil.offUserCaptureScreen(t)
  },
  dealSrcVersion: function(e) {
    return ["https://wx.17u.cn/wxorder", "https://wx.17u.cn/kylinwechat", "https://wx.17u.cn/carrental", "https://wx.17u.cn/cheapflights", "https://wx.17u.cn/wxiflightnfe", "https://train.17u.cn/universal-wx/wx/", "https://wx.17u.cn/mfe/wxmp/", "https://train.17u.cn/smarttravel/wxmp/", "https://wx.17u.cn/airporto2o", "https://wx.17u.cn/flightcheckin", "https://wx.17u.cn/flightdynamic", "https://wx.17u.cn/insurance", "https://wx.17u.cn/mileage", "https://wx.17u.cn/flightnami", "https://wx.17u.cn/flightunionsearch", "https://wx.17u.cn/flightactivities", "https://wx.17u.cn/reservation", "https://wx.17u.cn/tripcustomization", "https://wx.17u.cn/comparison", "https://wx.17u.cn/airportservice/", "https://wx.17u.cn/flightlynx", "https://wx.17u.cn/tripactivities/", "https://wx.17u.cn/mysterybox", "https://wx.17u.cn/multisearch/", "https://wx.17u.cn/marktingapwebservice"].find((function(t, n) {
      return 0 == e.indexOf(t)
    })) && e.indexOf("_miniAppVersion") < 0 && (e = e.indexOf("?") < 0 ? e + "?_miniAppVersion=" + getApp().appVersion || 0 : e + "&_miniAppVersion=" + getApp().appVersion || 0), e
  },
  hasSectoken: function(e) {
    return ["https://x.elong.com/minsu/", "https://x.elong.com/clockhotel/", "https://mp.elong.com/tenthousandaura/"].filter((function(t) {
      return 0 === (e || "").toLocaleLowerCase().indexOf(t)
    })).length
  },
  dealNeedWrap: function() {
    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
      t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
      n = wx.tcUtil.get(getApp(), "globalData.comConfigData.catchAuthor", []),
      i = 1 == t.catchAuthor || !1;
    return n.forEach((function(t, n) {
      e.indexOf(t) >= 0 && (i = !0)
    })), i
  },
  dealRetention: function() {
    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
      t = wx.tcUtil.get(getApp(), "globalData.comConfigData.catchRetention", []),
      n = !0;
    return t.forEach((function(t, i) {
      e.indexOf(t) >= 0 && (n = !1)
    })), n
  },
  dealNeedxcxAuth: function() {
    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
      n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
      a = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
      r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
      o = wx.tcUtil.get(getApp(), "globalData.comConfigData.catchxcxAuth", []),
      w = o && Array.isArray(o) && o.length > 0;
    w && (i = o, c || (wx.setStorageSync("webview_catchxcxAuth", o), c = !0)), null == i && (i = wx.getStorageSync("webview_catchxcxAuth") || []);
    var u = 0;
    return (w ? o : i).forEach((function(e, n) {
      t.indexOf(e) >= 0 && (u = 1)
    })), !a && 1 != n.needxcxauth && (0, e.ev)("/page/home/webview/webview", 2e3, "公共webview新授权分析", "^".concat(1 == r ? "初始化" : "兜底", "^").concat(w ? "有全局" : i && i.length > 0 ? "有缓存" : "无缓存", "数据^").concat(1 == u ? "有" : "无", "配置^").concat(t), "小程序公共h5监控", "公共数据分析"), u
  },
  shareEv: function(t) {
    var n = t.path || "",
      i = n.split("?")[0],
      c = n.split("?")[1] || "",
      a = wx.tcUtil.QueryToJson(c);
    i.indexOf("page/home/index/index") >= 0 || i.indexOf("page/home/transfer/transfer") >= 0 ? a.shareUrl && (i = (n = decodeURIComponent(a.shareUrl)).split("?")[0], c = n.split("?")[1] || "", ["/page/home/webview/webview", "/page/home/webview-ac/webview-ac"].indexOf(i) >= 0 && (a = wx.tcUtil.QueryToJson(c), n = decodeURIComponent(a.src))) : (i.indexOf("page/home/webview/webview") >= 0 || i.indexOf("page/home/webview-ac/webview-ac") >= 0) && (n = decodeURIComponent(a.src)), (0, e.ev)(i, 2e3, "发起分享", n, "小程序公共监控上报", "公共数据分析")
  },
  isFirstPage: a,
  isSecondPage: function() {
    var e = getCurrentPages() || [];
    if (2 !== e.length) return !1;
    try {
      var t = !(!["page/home/index/index", "page/home/transfer/transfer"].includes(e[0].route) || !e[0].options.shareUrl),
        n = ["page/home/webview/webview", "page/home/webview-ac/webview-ac", "page/independent/webview/webview"].includes(e[1].route);
      return 2 === e.length && t && n
    } catch (e) {
      return !1
    }
  },
  getRetainState: function(t) {
    var n = {};
    try {
      n = wx.getLaunchOptionsSync()
    } catch (t) {
      n = {}
    }
    if (n.query && (1 == n.query.agentflag || "1" == n.query.agentflag)) return !1;
    try {
      if (t = t || "page/home/webview/webview", a()) {
        var i = wx.getExptInfoSync && wx.getExptInfoSync(["expt_1762139160"]).expt_1762139160 || "";
        if ((0, e.ev)(t, 2e3, "实验分流", "^实验组:".concat(i, "^页面名称:").concat(t, "^"), "一级页面退出拦截", "曝光"), "1" == i) return !0
      }
    } catch (t) {}
  }
};