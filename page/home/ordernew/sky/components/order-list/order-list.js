var e = require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default,
  t = require("../../../../../../@babel/runtime/helpers/defineProperty"),
  r = require("../../../../../../@babel/runtime/helpers/toConsumableArray"),
  a = require("../../../../../../@babel/runtime/helpers/objectSpread2"),
  n = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  o = require("../../../../../../@babel/runtime/helpers/asyncToGenerator"),
  i = e(require("../../../commonLibs/model/order")),
  s = require("../../../commonLibs/utils/utils"),
  d = e(require("../../../commonLibs/utils/track")),
  c = require("../../../commonLibs/enum/index"),
  u = e(require("../../../commonLibs/utils/newTrack")),
  l = new i.default,
  h = (0, s.pulldownRefreshThrottle)(),
  p = "";
Component({
  options: {
    multipleSlots: !0,
    pureDataPattern: /^_/
  },
  properties: {
    showBanner: {
      type: Boolean,
      value: !1
    },
    customEnd: {
      type: Boolean,
      value: !1
    },
    customEmpty: {
      type: Boolean,
      value: !1
    },
    showOperatonLand: {
      type: Boolean,
      value: !0
    },
    showRecommendAd: {
      type: Boolean,
      value: !0
    },
    orderFilter: {
      type: Number,
      value: 0
    },
    pathSourceType: {
      type: String,
      value: ""
    },
    productId: {
      type: String,
      value: "0"
    },
    productIds: {
      type: Array,
      value: []
    },
    queryString: {
      type: String,
      value: ""
    },
    filterParams: {
      type: Object,
      value: {
        startDate: 0,
        endDate: 0,
        projects: []
      }
    },
    bannerPositon: {
      type: String,
      value: ""
    },
    selectedTab: {
      type: Number,
      value: 0
    },
    tabBarHeight: {
      type: Number,
      value: 0
    },
    showShareTrip: {
      type: Boolean,
      value: !1
    },
    showListTop: {
      type: Boolean,
      value: !1
    },
    isSingle: {
      type: Number,
      value: 0
    },
    refPlat: String,
    extendParam: {
      type: Object,
      value: {}
    },
    showBook: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    orderList: [],
    initLoading: !1,
    listLoading: !1,
    netError: !1,
    refresherTrigger: !1,
    reachEnd: !1,
    page: 1,
    orderSort: 0,
    operateToggle: !0,
    appSwitch: {
      aiChatRobotSwitch: !0,
      diySwitch: !0,
      thirdOrderSwitch: !1
    },
    scrollTop: 0,
    adShow: !1,
    overLimit: !1,
    orderTab: 0,
    bookOrderInfo: {
      ToAdvanceCounts: 0,
      ToAdvanceUrl: ""
    }
  },
  lifetimes: {
    attached: function() {
      p = c.PageEnum[this.data.pathSourceType], this.init(), this.data.showBook && this.getBookOrderInfo(), h = (0, s.pulldownRefreshThrottle)()
    },
    detached: function() {
      (0, s.clearObserver)(this.bottomHisBtnOb), (0, s.clearObserver)(this.bottomConsultBtnOb), (0, s.clearObserver)(this.emptyHistoryBtnOb), (0, s.clearObserver)(this.emptyConsultBtnOb)
    }
  },
  pageLifetimes: {
    show: function() {
      console.log("page show"), p = c.PageEnum[this.data.pathSourceType];
      var e = this.data.pathSourceType,
        t = !1;
      2 == e && wx.getStorageSync("tab_order_refresh") && ((0, d.default)("^删除操作^触发订单Tab刷新^", p), this.setData({
        scrollTop: 0,
        orderList: []
      }), this.init(), t = !0, wx.removeStorage({
        key: "tab_order_refresh"
      })), 1 != e && 2 != e || t || this.refreshSingleOrder()
    }
  },
  methods: {
    handleReload: function() {
      this.init(), this.selectComponent("#OperationLand") && this.selectComponent("#OperationLand").getOrderUnionConfig()
    },
    init: function() {
      var e = this;
      return o(n().mark((function t() {
        return n().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.prev = 0, e.setData({
                initLoading: !0,
                page: 1,
                reachEnd: !1
              }), t.next = 4, e.fetchAppSwitch();
            case 4:
              t.next = 9;
              break;
            case 6:
              t.prev = 6, t.t0 = t.catch(0), e.setData({
                appSwitch: {
                  aiChatRobotSwitch: !0,
                  diySwitch: !0,
                  thirdOrderSwitch: !1
                }
              });
            case 9:
              return t.prev = 9, t.next = 12, e.getOrderList();
            case 12:
              return e.setData({
                initLoading: !1
              }), 0 === e.data.orderList.length && (0, d.default)("^订单列表为空^", p, {
                category: "微信同程入口-订单-小程序",
                action: "订单空态页"
              }), e.emptyHistoryBtnOb = (0, s.obElementShow)(e, "#empty-history-btn", "^空态页^底部历史订单入口按钮曝光^"), e.emptyConsultBtnOb = (0, s.obElementShow)(e, "#empty-consult-btn", "^空态页^订单咨询曝光^"), t.finish(9);
            case 17:
            case "end":
              return t.stop()
          }
        }), t, null, [
          [0, 6, 9, 17]
        ])
      })))()
    },
    goBookOrderPage: function() {
      var e = this.data.bookOrderInfo.ToAdvanceUrl || "";
      e ? ((0, s.openUrl)(e), (0, d.default)("^预售单^跳转^".concat(e), p)) : (0, d.default)("^预售单^跳转失败url为空", p)
    },
    getBookOrderInfo: function() {
      var e = this;
      return o(n().mark((function t() {
        var r, a;
        return n().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.prev = 0, t.next = 3, l.getBookOrderInfo({});
            case 3:
              r = t.sent, a = r.Body, r.IsSucess && a && (e.setData({
                "bookOrderInfo.ToAdvanceCounts": a.ToAdvanceCounts || 0,
                "bookOrderInfo.ToAdvanceUrl": a.ToAdvanceUrl || ""
              }), e.data.showBook && a.ToAdvanceCounts > 0 && (0, d.default)("^预售单^入口曝光", p)), t.next = 12;
              break;
            case 9:
              t.prev = 9, t.t0 = t.catch(0), (0, d.default)("^预售单^请求异常^".concat(JSON.stringify(t.t0)), p);
            case 12:
            case "end":
              return t.stop()
          }
        }), t, null, [
          [0, 9]
        ])
      })))()
    },
    getOrderList: function(e) {
      var t = this;
      return o(n().mark((function o() {
        var i, c, u;
        return n().wrap((function(n) {
          for (;;) switch (n.prev = n.next) {
            case 0:
              return n.prev = 0, t.setData({
                listLoading: !0
              }), i = {
                sourceType: t.data.pathSourceType,
                count: 10,
                productId: t.data.productId,
                orderFilter: t.data.orderFilter,
                isSingle: t.data.isSingle || 0,
                refPlat: t.data.refPlat,
                orderSort: t.data.orderSort,
                extendParam: {
                  showThridOrder: t.data.appSwitch.thirdOrderSwitch
                },
                pagei: t.data.page,
                queryString: t.data.queryString,
                productIds: t.data.filterParams.projects,
                normalBeginDate: t.data.filterParams.startDate,
                normalEndDate: t.data.filterParams.endDate
              }, t.data.extendParam && (i.extendParam = a(a({}, i.extendParam), t.data.extendParam)), n.next = 6, l.getOrderList(i);
            case 6:
              c = n.sent, 1 === t.data.page ? t.setData({
                orderList: c.body
              }) : t.setData({
                orderList: [].concat(r(t.data.orderList), r(c.body))
              }), "0" === c.hasMore && t.setData({
                reachEnd: !0
              }, (function() {
                t.data.showOperatonLand && t.handleToggleOperateLand(), t.bottomHisBtnOb = (0, s.obElementShow)(t, "#bottom-history-btn", "^底部历史订单入口按钮曝光^"), t.bottomConsultBtnOb = (0, s.obElementShow)(t, "#bottom-consult-btn", "^订单咨询曝光^")
              })), (u = "1" === c.overLimit) && (t.setData({
                overLimit: u
              }), t.triggerEvent("handleOverLimit", {
                overLimit: t.data.overLimit,
                orderFilter: t.data.orderFilter
              }), (0, d.default)("^超额订单^分类".concat(t.data.orderFilter), p)), t.setData({
                netError: !1
              }), n.next = 15;
              break;
            case 12:
              n.prev = 12, n.t0 = n.catch(0), console.log("getOrderList error", n.t0), 0 === t.data.orderList.length ? t.setData({
                netError: !0
              }) : ("bottom" === e && t.data.page--, wx.showToast({
                title: "网络超时",
                icon: "none"
              })), (0, d.default)("^订单列表加载报错^".concat(JSON.stringify(n.t0)), p);
            case 15:
              return n.prev = 15, t.setData({
                listLoading: !1
              }), n.finish(15);
            case 18:
            case "end":
              return n.stop()
          }
        }), o, null, [
          [0, 12, 15, 18]
        ])
      })))()
    },
    pulldownRefresh: function() {
      var e = this;
      return o(n().mark((function t() {
        return n().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (console.log("----pulldownRefresh----"), !h()) {
                t.next = 17;
                break
              }
              return (0, d.default)("^下拉刷新^", p), t.prev = 3, e.setData({
                netError: !1,
                refresherTrigger: !0,
                page: 1,
                reachEnd: !1
              }), t.next = 7, e.getOrderList();
            case 7:
              t.next = 12;
              break;
            case 9:
              t.prev = 9, t.t0 = t.catch(3), e.setData({
                netError: !0
              });
            case 12:
              return t.prev = 12, e.setData({
                refresherTrigger: !1
              }), t.finish(12);
            case 15:
              t.next = 18;
              break;
            case 17:
              (0, d.default)("^触发下拉限流^", p), e.setData({
                refresherTrigger: !1
              }), wx.showToast({
                title: "请求太频繁，请稍后重试",
                icon: "none",
                duration: 1e3
              });
            case 18:
            case "end":
              return t.stop()
          }
        }), t, null, [
          [3, 9, 12, 15]
        ])
      })))()
    },
    handleReachBottom: (0, s.debounce)((function() {
      if (console.log("----handleReachBottom----", this.data.refresherTrigger, this.data.page), !this.data.refresherTrigger) return this.data.listLoading || this.data.netError ? (this.data.listLoading && (0, d.default)("^列表loadding中^禁止触底加载^".concat(this.data.page, "^"), p), void(this.data.netError && (0, d.default)("^网络异常页面^禁止触底加载^".concat(this.data.page, "^"), p))) : void(this.data.reachEnd || (console.log("----handleReachBottom----ok"), this.data.page++, this.getOrderList("bottom"), (0, d.default)("^触底加载下一页".concat(this.data.page, "^"), p)))
    }), 300, !0),
    fetchAppSwitch: function() {
      var e = this;
      return new Promise((function(t, r) {
        var a = setTimeout((function() {
          u.default.logError("^fetchAppSwitch超时^超时时长3s"), r(new Error("fetchAppSwitch timeout"))
        }), 3100);
        wx.tcUtil.privacySettingSwitch({
          callback: function(r) {
            e.setData({
              appSwitch: r
            }), t(r), clearTimeout(a)
          }
        })
      }))
    },
    search: function() {
      this.init()
    },
    handleDeleteOrder: function(e) {
      var t = this;
      console.log("handleDeleteOrder", e);
      var r = e.detail,
        a = this.data.orderList.findIndex((function(e) {
          return e.forKey === r
        }));
      this.data.orderList.splice(a, 1), this.setData({
        orderList: this.data.orderList
      }, (function() {
        wx.showToast({
          title: "删除成功",
          icon: "none",
          duration: 1e3,
          mask: !0,
          success: function() {
            t.checkNextPageLoading(), (0, d.default)("^删除订单成功^".concat(r, "^"), p)
          }
        })
      }))
    },
    checkNextPageLoading: function() {
      0 !== this.data.orderList.length || this.data.reachEnd || (console.log("checkNextPageLoading"), (0, d.default)("^删除完一整页订单^自动加载下一页^", p), this.handleReachBottom())
    },
    cancelOrder: function(e) {
      var r = this;
      return o(n().mark((function a() {
        var o, i, s;
        return n().wrap((function(a) {
          for (;;) switch (a.prev = a.next) {
            case 0:
              return o = e.detail, a.prev = 1, a.next = 4, l.getOrderInfoById({
                orderSerialId: o.SerialNo,
                orderId: o.OrderId,
                sourceType: r.data.pathSourceType
              });
            case 4:
              if (i = a.sent, console.log(i), !i) {
                a.next = 10;
                break
              }
              if (-1 !== (s = r.data.orderList.findIndex((function(e) {
                  return e.forKey === i.forKey
                })))) {
                a.next = 9;
                break
              }
              return a.abrupt("return");
            case 9:
              console.log("newOrder", s), r.setData(t({}, "orderList[".concat(s, "]"), i), (function() {
                wx.showToast({
                  title: "取消成功",
                  icon: "none",
                  duration: 1e3
                })
              }));
            case 10:
              a.next = 14;
              break;
            case 12:
              a.prev = 12, a.t0 = a.catch(1);
            case 14:
            case "end":
              return a.stop()
          }
        }), a, null, [
          [1, 12]
        ])
      })))()
    },
    refreshSingleOrder: function() {
      var e = this;
      return o(n().mark((function r() {
        var a, o, i;
        return n().wrap((function(r) {
          for (;;) switch (r.prev = r.next) {
            case 0:
              if (a = wx.getStorageSync("refreshOrder")) {
                r.next = 3;
                break
              }
              return r.abrupt("return");
            case 3:
              if (-1 !== e.data.orderList.findIndex((function(e) {
                  return e.forKey === "".concat(a.OrderId, "-").concat(a.SerialNo)
                }))) {
                r.next = 5;
                break
              }
              return r.abrupt("return");
            case 5:
              if (0 != a.ActionType && a.ActionType) {
                r.next = 7;
                break
              }
              return r.abrupt("return", void wx.removeStorageSync("refreshOrder"));
            case 7:
              if (1 !== a.ActionType) {
                r.next = 9;
                break
              }
              return r.abrupt("return", (e.setData({
                scrollTop: 0
              }), e.init(), void wx.removeStorageSync("refreshOrder")));
            case 9:
              return r.next = 11, l.getOrderInfoById({
                orderSerialId: a.SerialNo,
                orderId: a.OrderId,
                sourceType: e.data.pathSourceType
              });
            case 11:
              (o = r.sent) && (i = e.data.orderList.findIndex((function(e) {
                return e.forKey === o.forKey
              }))) > -1 && e.setData(t({}, "orderList[".concat(i, "]"), o), (function() {
                wx.removeStorageSync("refreshOrder")
              }));
            case 13:
            case "end":
              return r.stop()
          }
        }), r)
      })))()
    },
    shareTrip: function(e) {
      var t = e.detail;
      this.triggerEvent("shareTrip", t)
    },
    goConsult: function() {
      var e = getCurrentPages(),
        t = e[e.length - 1];
      t && t.data && t.data.pageSetting ? ((0, s.goConsultFunc)(t.data.pageSetting), (0, d.default)("^订单问题咨询^", p)) : (0, d.default)("^订单问题咨询^参数丢失^", p)
    },
    gohistory: function() {
      var e = getCurrentPages(),
        t = e[e.length - 1],
        r = "https://open.weixin.qq.com/connect/oauth2/authorize?appid=wx3827070276e49e30&redirect_uri=https://wx.17u.cn/flight/getopenid.html?url=".concat(encodeURIComponent("https://wx.17u.cn/ordercenterfront/#/history"), "&showwxpaytitle=1&response_type=code&scope=snsapi_base&state=123&connect_redirect=1#wechat_redirect");
      t && t.data && t.data.pageSetting && t.data.pageSetting.ExtendData && (r = t.data.pageSetting.ExtendData.HistoryOrderUrl), (0, s.openUrl)(r), (0, d.default)("^跳转历史订单^", p)
    },
    handleChangeSort: function(e) {
      console.log(e);
      var t = e.detail;
      this.setData({
        orderSort: t.value,
        scrollTop: 0
      }), this.init()
    },
    handleToggleOperateLand: function() {
      var e = this;
      this.createIntersectionObserver({
        thresholds: [.1],
        nativeMode: !0
      }).relativeToViewport().observe("#RecommendAD", (function(t) {
        var r = t.intersectionRatio;
        e.setData({
          adShow: !(r < .1)
        })
      }))
    },
    closeOperationLand: function() {
      this.selectComponent("#OperationLand").closeAll()
    },
    handleChangeOrderTab: function(e) {
      this.setData({
        orderTab: e
      })
    }
  },
  observers: {
    selectedTab: function(e) {
      this.data.showBanner && this.setData({
        operateToggle: 0 === e
      })
    }
  }
});