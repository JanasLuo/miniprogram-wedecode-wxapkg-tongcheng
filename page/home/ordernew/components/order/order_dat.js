Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.Order_Dat = void 0;
var e = require("../../../../../@babel/runtime/helpers/defineProperty"),
  t = require("../../../../../@babel/runtime/helpers/classCallCheck"),
  a = require("../../../../../@babel/runtime/helpers/createClass"),
  o = require("../../../../../util/common.js"),
  r = require("../../../../../util/userInfo.js"),
  n = {},
  i = null,
  c = 0,
  l = "#tripcomp",
  s = !1,
  h = o.eventTrack("/page/home/order/order", 2e3, "微信同程入口-订单-小程序", "tab切换"),
  p = o.eventTrack("/page/home/order/order", 2e3, "微信同程入口-首页-消息频道", "公共"),
  d = o.eventTrack("/page/home/order/order", 2e3, "微信同程入口-订单-小程序", "分类订单"),
  u = o.eventTrack("/page/home/order/order", 2e3, "微信同程入口-订单-小程序", "头部模块"),
  b = o.eventTrack("/page/home/order/all_orders", 2058, "all_orders", "click"),
  g = {
    4: {
      name: "粤港通"
    }
  },
  v = ["", "待出行", "订单", "消息"],
  T = function() {
    function e() {
      t(this, e), i = this
    }
    return a(e, [{
      key: "setInstence",
      value: function() {
        i = this
      }
    }, {
      key: "OnInit",
      value: function(e) {
        this.ops = e, e.from ? (this.showFromOtherApp = !0, this.fromOtherId = e.from) : this.showFromOtherApp = !1;
        var t = getApp().globalData;
        this.headerTop = t.totalNavHeightNew, this.showNavBar = !t.hideNavBar
      }
    }, {
      key: "callCompoMethod",
      value: function(e, t) {
        for (var a = arguments.length, o = new Array(a > 2 ? a - 2 : 0), r = 2; r < a; r++) o[r - 2] = arguments[r];
        o && o.length || (o = [l, "#servicecomp", "#messagecomp"]);
        for (var n = [], i = 0, c = o; i < c.length; i++) {
          var s = c[i];
          "string" == typeof s && (s = this.page.selectComponent(s));
          try {
            s && "function" == typeof s[e] && n.push(s[e](t))
          } catch (e) {
            console.error(e)
          }
        }
        return n
      }
    }, {
      key: "handCache",
      value: function(e, t) {
        var a = {
          tab: 1,
          orderLoad: !1,
          fromorder: !1
        };
        if ("save" == t && (n[e] = {
            serviceScrollTop: c,
            isOrderCenterLoaded: s,
            odCenter: getApp().globalData.orderCenter || null
          }), "init" == t) {
          var o = n[e] || {};
          if (c = o.serviceScrollTop || 0, s = o.isOrderCenterLoaded || !1, n[e]) getApp().globalData.orderCenter = o.odCenter || a;
          else {
            var r = this && this.ops && this.ops.tab ? Object.assign(a, {
              tab: 1 * this.ops.tab
            }) : a;
            getApp().globalData.orderCenter = r
          }
        }
        "del" == t && (delete n[e], this && this.ops && "1" == this.ops.hidetabbar && (getApp().globalData.orderCenter = a))
      }
    }, {
      key: "getTicket",
      value: function(e) {
        r.getUnionid((function() {
          r.getTcTicket((function(t) {
            "function" == typeof e && e(t)
          }))
        }))
      }
    }]), e
  }();
exports.Order_Dat = T, T.DataSource = {
  currentTab: 0,
  pageIsShow: !1,
  headerTop: getApp().globalData.totalNavHeightNew,
  showFromOtherApp: !1,
  showNavBar: !getApp().globalData.hideNavBar,
  fromOtherId: 0
}, T.Watch = {
  currentTab: function(e, t) {
    e !== t && i.callCompoMethod("setTabIndex", i.currentTab)
  }
}, T.EventSource = {
  setTabIndex: function(e) {
    var t, a = e.currentTarget.dataset.tabindex,
      o = getApp().globalData.orderCenter;
    2 == a && b("minapp_all_orders510", "pub_all_in^order");
    try {
      var r = ["", "待出行", "全部订单", "消息"];
      p("头部导航切换", "点击^切换前:".concat(r[i.currentTab], "^切换后:").concat(r[a])), 2 == a && this.data.newAB && c >= 0 && setTimeout((function() {
        wx.pageScrollTo && wx.pageScrollTo({
          scrollTop: c,
          duration: 0
        })
      }), 10)
    } catch (e) {}
    i.currentTab = a, 1 === i.currentTab && !1 === o.orderLoad && 1 != o.tab && (o.orderLoad = !0, o.tab = 1, i.callCompoMethod("onPageShow", i.currentTab)), "1019" == (null === (t = getApp().globalData) || void 0 === t ? void 0 : t.scene) && 3 === Number(a) && this.data.newAB ? this.insertPullDown() : this.showSubscribe(), o.tab = a
  },
  onShow: function(e) {
    i.ops.hidetabbar || i.ops.from || this.setData({
      newOdAB: !0
    }), i.callCompoMethod("onDcxStay", i.ops.staydcx || "0", l);
    var t = getApp().globalData.orderCenter;
    if (3 != t.tab || this.data.newAB || (t.tab = 2), wx.setNavigationBarColor && getApp().globalData.hideNavBar && (wx.setNavigationBarTitle && wx.setNavigationBarTitle({
        title: "订单"
      }), wx.setNavigationBarColor && wx.setNavigationBarColor({
        frontColor: "#000000",
        backgroundColor: "#ffffff",
        animation: {
          duration: 400,
          timingFunc: "easeIn"
        }
      })), getApp().globalData.existUnpaid) return b("minapp_all_orders510", "pub_all_in^home"), i.currentTab = 2, i.callCompoMethod("setTabIndex", i.currentTab), i.pageIsShow = !0, s = !0, void i.callCompoMethod("onPageShow", i.currentTab);
    i.currentTab = t.tab, i.pageIsShow = !0, i.callCompoMethod("onPageShow", i.currentTab), 2 === i.currentTab && 0 == t.orderLoad && t.fromhome ? (b("minapp_all_orders510", "pub_all_in^home"), i.callCompoMethod("setTabIndex", i.currentTab), t.fromhome = !1, s = !0) : 2 === i.currentTab && (i.callCompoMethod("setTabIndex", i.currentTab), b("minapp_all_orders510", "pub_all_in^order"), s = !0), wx.hideShareMenu(), this.getNewsData()
  },
  onHide: function(e) {
    i.pageIsShow = !1, i.callCompoMethod("onPageHide", i.currentTab)
  },
  onPullDownRefresh: function(e) {
    i.callCompoMethod("onPullDownRefresh", i.currentTab)
  },
  onReachBottom: function(e) {
    i.callCompoMethod("onReachBottom", i.currentTab)
  },
  onPageScroll: function(e) {
    i.callCompoMethod("onPageScroll", i.currentTab, "#servicecomp"), i.callCompoMethod("onPageScroll", {
      e: e,
      tab: i.currentTab
    }, l), i.callCompoMethod("onPageScroll", {
      e: e,
      tab: i.currentTab
    }, "#messagecomp");
    try {
      2 == i.currentTab && (c = e.scrollTop || 0)
    } catch (e) {}
  },
  onShareAppMessage: function(e) {
    return 1 == i.currentTab ? i.callCompoMethod("onShareAppMessage", Object.assign({}, e, {
      tab: i.currentTab
    }), l)[0] || {} : i.callCompoMethod("onShareAppMessage", Object.assign({}, e, {
      tab: i.currentTab
    }), "#servicecomp")[0] || {}
  },
  afterquerytrip: function(e) {
    if (e && e.detail && e.detail.dcxTp) {
      var t = wx.tcUtil.get(e, "detail.isTripPlan", !1);
      this.setData({
        isTripPlan: t
      })
    } else !e.detail || e.detail.hasorder || s || (s = !0, h("待出行", "自动跳转^订单服务"), i.currentTab = 2, i.callCompoMethod("autoChangeTabIndex", i.currentTab), b("minapp_all_orders510", "pub_all_in^order"), getApp().globalData.orderCenter.tab = i.currentTab)
  },
  goto_order_filters: function(e) {
    d("点击分类订单", "点击"), wx.navigateTo({
      url: "/page/home/ordernew/indents/filtrate/filtrate"
    })
  },
  backminiapp: function(e) {
    this.data.hideTabbar ? wx.navigateBack() : (wx.navigateBackMiniProgram(), u("返回", "点击^来源:".concat((g[i.fromOtherId] || {}).name)))
  },
  goSearch: function() {
    this.onNavFloatClose(), wx.navigateTo({
      url: "/page/home/ordernew/sky/pages/search-order/search-order?refid=1032930567&pathSourceType=2"
    });
    try {
      this.data.newAB ? this.evTrk("头部导航栏更多功能点击", "^头部导航栏tab:".concat(v[i.currentTab] || "", "^功能名称:搜索订单^")) : this.evTrk("搜索订单入口", "^点击^" + (2 == i.currentTab ? "全部订单" : "待出行"), "微信同程入口-订单-小程序", "公共")
    } catch (e) {}
  },
  onShowNavMore: function() {
    this.setData({
      showNavMore: !this.data.showNavMore
    });
    try {
      this.data.showNavMore && this.evTrk("头部导航栏更多功能曝光", "^头部导航栏tab:".concat(v[i.currentTab] || "", "^20251204_12306shouqi:").concat(this.data.navToolsOutAB, "^"))
    } catch (e) {}
  },
  onNavFloatClose: function() {
    this.setData({
      showNavMore: !1
    })
  },
  goFootprint: function(e) {
    this.onNavFloatClose(), wx.homeUtil.navigateTo({
      url: "/page/home/webview/webview?needxcxauth=1&isRdUserId=1&src=https%3A%2F%2Fwx.17u.cn%2Ftrip%2Fscene%2Ftravelmap%2Fhome%3Ftab%3D1%26refid%3D2000257273"
    });
    try {
      this.evTrk("头部导航栏更多功能点击", "^头部导航栏tab:".concat(v[i.currentTab] || "", "^功能名称:足迹地图^"))
    } catch (e) {}
  },
  goTripPlan: function(e) {
    this.onNavFloatClose(), i.callCompoMethod("goTripPlanList", e, l)
  },
  onUpdate12306: function(e) {
    this.onNavFloatClose(), i.callCompoMethod("updateIpt12306", e, l);
    try {
      this.evTrk("头部导航栏更多功能点击", "^头部导航栏tab:".concat(v[i.currentTab] || "", "^功能名称:导入12306订单^刷新^20251204_12306shouqi:").concat(this.data.navToolsOutAB, "^"))
    } catch (e) {}
  },
  onSwitch12306: function(e) {
    var t = e.detail.value;
    this.setData({
      isOpen12306: t
    });
    try {
      wx.setStorageSync("to_travel_imp12306_switch", t ? 1 : 0)
    } catch (e) {}
    try {
      this.evTrk("头部导航栏更多功能点击", "^头部导航栏tab:".concat(v[i.currentTab] || "", "^功能名称:导入12306订单^").concat(t ? "打开" : "关闭", "^20251204_12306shouqi:").concat(this.data.navToolsOutAB, "^"))
    } catch (e) {}
  },
  catchClick: function(e) {},
  getUiAB: function() {
    var e = null;
    try {
      e = wx.getExptInfoSync(["expt_1704263221"])
    } catch (t) {
      e = null
    }
    var t = !1;
    e && (t = "A" == e.expt_1704263221), this.setData({
      newAB: t
    }), i.callCompoMethod("onHeaderAB", t), i.callCompoMethod("onExpAB", e)
  },
  getOdLsAB: function() {
    this.setData({
      newOdAB: !0
    })
  },
  getNavToolsAB: function(e) {
    var t = this,
      a = "20251204_12306shouqi";
    r.getAbTesting([a], (function(o) {
      var r = (o || {})[a] || "Z";
      t.setData({
        navToolsOutAB: e ? r : "Z"
      }), i.callCompoMethod("onNavToolsAB", e ? {
        toolsAB: r
      } : {
        toolsAB: "Z"
      }, l)
    }))
  },
  evTrk: function(e, t) {
    var a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "行程助手",
      r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "行程助手首页焕新";
    o.ev("page/home/ordernew/order", 2e3, e, t, a, r)
  }
}, T.prototype.setInit = function(t, a) {
  i.page = t;
  var o = function(a) {
    t.data.hasOwnProperty(a) && (delete i[a], Object.defineProperty(i, a, {
      configurable: !0,
      get: function() {
        return t.data[a]
      },
      set: function(o) {
        var r = t.data[a];
        t.setData(e({}, a, o)), T.Watch && "function" == typeof T.Watch[a] && T.Watch[a](o, r)
      }
    }))
  };
  for (var r in t.data) o(r);
  i.OnInit(a)
};