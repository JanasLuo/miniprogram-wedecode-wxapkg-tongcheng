function e(e, t, a, o, n) {
  i.event({
    pagename: o || "page/home/index/index",
    productcode: 2e3,
    category: a || "微信同程入口-首页-小程序路径测试",
    action: n || "曝光",
    label: e,
    value: t
  }).submit()
}

function t(t) {
  if (g = g || require("../page/home/index/store/index").commonVm, wx.tcUtil.get(g, "comConfigData.hotelHotStartClose", !1) || 1019 != getApp().globalData.realScene || t.query.wallet && (t.reLaunch || t.reLaunch)) 1019 == getApp().globalData.realScene && t.query.wallet && (t.reLaunch || t.reLaunch) && (getApp().globalData.wallet = 1);
  else {
    if (1 == getApp().globalData.wallet)
      if (getApp().globalData.wallet = 2, "page/home/index/index" == t.path) {
        var a = getCurrentPages()[0] || {};
        a.dealHotelHome && a.dealHotelHome()
      } else wx.reLaunch({
        url: "/page/home/index/index?wallet=2&tab=3"
      });
    getApp().globalData.wallet = 2, getApp().globalData.walletHotel = !0
  }
  e("小程序启动", t)
}

function a() {
  var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
  if (!c) {
    c = !0;
    var a = t.userConfig || {};
    (a.isWechatUser || "CN" != a.regCountry) && r.reported(4, a), e("用户微信配置", t, "微信钱包同程入口")
  }
}
var o, n = require("./regenerator-runtime"),
  i = ((o = n) && o.__esModule, require("eventtracer.js")),
  r = (require("./userInfo"), require("./gateway-challenge")),
  l = require("./switchScreen").setSwitchScreen,
  g = null,
  c = !1;
module.exports = {
  HotStart: function() {
    try {
      var o = wx.tcUtil.getSystemInfoSync(),
        n = (o.system || "").toLocaleLowerCase(),
        i = 0;
      try {
        var r = (wx.tcUtil.get(__wxConfig, "userConfig", {}), wx.tcUtil.get(__wxConfig, "appLaunchInfo", {}));
        console.log(__wxConfig), r.appLaunch = !0, e("小程序启动", r)
      } catch (e) {
        console.log(e)
      }
      var g = "",
        c = "";
      if (wx.onAppEnterBackground && wx.onAppEnterBackground((function(t) {
          if (console.log(t, "进入后台"), l(t, n), n.indexOf("ios") >= 0) try {
            g = t.mode, e("进入后台信息", t, "微信钱包同程入口")
          } catch (e) {}
          try {
            if (e("小程序进入后台", t, "", wx.tcNowPath), "hide" == t.mode && 8 == t.targetAction && ("com.tencent.mm.ui.transmit.SelectConversationUI" == t.targetPagePath || "com.tencent.mm.ui.transmit.SelectConversationDirectSelectUI" == t.targetPagePath || "com.tencent.mm.ui.mvvm.MvvmContactListUI" == t.targetPagePath || "com.tencent.mm.ui.halfscreen.HalfScreenTransparentActivity" == t.targetPagePath || "MMUINavigationController" == t.targetPagePath && !getApp().globalData._requestPaymenting)) {
              var a = getApp().globalData.nowPathInfo;
              if (["page/home/webview/webview", "page/home/webview-ac/webview-ac"].indexOf(wx.tcNowPath) < 0) {
                var o = a.h5 || a.path || "";
                0 == o.indexOf("page/home/index/index") && (o = o + (o.indexOf("?") >= 0 ? "&" : "?") + "tab=" + getApp().homeComInfo.home_last_tab), e("发起分享", "" + o, "小程序公共监控上报", wx.tcNowPath, "公共数据分析")
              }
            }
            var i = getCurrentPages() || [],
              r = i[i.length - 1].route;
            (r && r.indexOf("page/iflight/") >= 0 || r.indexOf("page/flightcommonPages/") >= 0) && (c = c || require("../page/iflight/common/js/preload.js")).ifAppHide(t)
          } catch (e) {
            console.log(e)
          }
        })), n.indexOf("android") >= 0 || "ohos" === o.platform) {
        try {
          if (!(i = wx.tcUtil.get(__wxConfig, "appLaunchInfo.clickTimestamp", 0))) {
            var p = wx.tcUtil.get(__wxConfig, "appLaunchInfo.sessionId", "");
            i = wx.tcUtil.QueryToJson(p).ts || Date.now()
          }
        } catch (e) {}
        wx.onAppEnterForeground && wx.onAppEnterForeground((function(e) {
          try {
            console.log("进入前台", e, i);
            var o = e.clickTimestamp || wx.tcUtil.QueryToJson(e.sessionId || e.sessionid || "").ts || 0;
            if (o && i && o - i > 100) {
              var n = o + "",
                r = i + "";
              n.length != r.length ? (n.length > 10 && (n.length = 10), r.length > 10 && (r.length = 10), n != r && t(e)) : t(e)
            }
            i = o, (e && e.path.indexOf("page/iflight/") >= 0 || e.path.indexOf("page/flightcommonPages/") >= 0) && (c = c || require("../page/iflight/common/js/preload.js")).ifAppHide("show"), getApp().globalData.appLaunch = e.reLaunch || e.reLaunch, a(e)
          } catch (e) {}
        }))
      } else n.indexOf("ios") >= 0 && wx.onAppEnterForeground && wx.onAppEnterForeground((function(e) {
        try {
          getApp().dealWallet(e, !1, !0), console.log("进入前台", e), "back" == g && t(e), g = "", (e && e.path.indexOf("page/iflight/") >= 0 || e.path.indexOf("page/flightcommonPages/") >= 0) && (c = c || require("../page/iflight/common/js/preload.js")).ifAppHide("show"), getApp().globalData.appLaunch = e.reLaunch || e.reLaunch, a(e)
        } catch (e) {}
      }))
    } catch (e) {}
  }
};