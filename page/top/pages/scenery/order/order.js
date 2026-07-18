var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var a = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var a = arguments[t];
      for (var i in a) Object.prototype.hasOwnProperty.call(a, i) && (e[i] = a[i])
    }
    return e
  },
  i = require("../../../utils/proxy"),
  o = t(require("../../../utils/navigation")),
  n = require("../../../track/eventTrack"),
  r = t(require("./template/antiTheftBrush/index.js")),
  s = t(require("./common/dataconfig")),
  u = t(require("./common/pageParams")),
  l = t(require("./common/detainmentPop")),
  d = t(require("./template/titleInfo/index.js")),
  c = t(require("./template/ticketInfo/index.js")),
  h = t(require("./template/policyInfo/index.js")),
  p = t(require("./template/touristsInfo/index.js")),
  f = t(require("./template/promotions/index.js")),
  g = t(require("./common/checkLimit")),
  m = t(require("./template/submitBar/index.js")),
  w = t(require("./template/invoiceDes/index.js")),
  y = t(require("./template/orderAttached/index.js")),
  x = t(require("./template/daytripExplain/index.js")),
  v = t(require("./template/daytripExplainPop/index.js")),
  D = t(require("./template/payMethodPop/index.js")),
  k = t(require("./template/earlyBookTip/index.js")),
  P = t(require("./template/winFreeOrder/index.js")),
  T = t(require("./template/OutOfStockDaytripPop/index.js")),
  q = getApp();
wx.tn.regeneratorRuntime;
(0, i.$Page)(a({}, s.default, u.default, l.default, r.default, d.default, c.default, h.default, p.default, f.default, g.default, m.default, w.default, x.default, v.default, y.default, D.default, k.default, P.default, T.default, {
  onLoad: function(e) {
    var t = this;
    this.enterTimes = Date.now(), this.initFn(e), n.EventTrack.initConfig().finally((function() {
      t.setData({
        trackConfigLoaded: !0
      }), n.EventTrack.track(100661)
    }))
  },
  onReady: function() {
    if (!this.statusBarHeight || !this.windowHeight) try {
      var e = wx.getSystemInfoSync();
      wx.setStorageSync("wl_statusBarHeight", e.statusBarHeight), wx.setStorageSync("wl_windowHeight", e.windowHeight), wx.setStorageSync("wl_navBarHeight", q.globalData.totalNavHeightNew - q.globalData.statusBarHeightNew), this.setData({
        windowHeight: e.windowHeight,
        statusBarHeight: e.statusBarHeight,
        navBarHeight: q.globalData.totalNavHeightNew - q.globalData.statusBarHeightNew
      })
    } catch (e) {}
  },
  onShow: function() {
    var t = this;
    return function(e) {
      return function() {
        var t = e.apply(this, arguments);
        return new Promise((function(e, a) {
          return function i(o, n) {
            try {
              var r = t[o](n),
                s = r.value
            } catch (e) {
              return void a(e)
            }
            return r.done ? void e(s) : Promise.resolve(s).then((function(e) {
              i("next", e)
            }), (function(e) {
              i("throw", e)
            }))
          }("next")
        }))
      }
    }(e().mark((function a() {
      var i, o;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            t.studentCertificationBack(), t.getAttachMsgH5(), t.hideTimeStamp && (i = Date.now() - t.hideTimeStamp, o = t.data.allHideTime + i, t.setData({
              allHideTime: o
            }));
          case 3:
          case "end":
            return e.stop()
        }
      }), a, t)
    })))()
  },
  onHide: function() {
    this.hideTimeStamp = Date.now()
  },
  onUnload: function() {
    wx.getStorageSync("additionalInfo") && wx.setStorageSync("additionalInfo", ""), q.wlGlobalData.frontPromotionData = null;
    var e = Date.now() - this.enterTimes;
    n.EventTrack.track(100396, e)
  },
  pageShowTrack: function() {
    var e = this.data,
      t = e.titleName,
      a = e.basicInfo;
    n.EventTrack.track(100395, {
      ticketType: this.handleTicketType(),
      titleName: t,
      needAllInfo: a.needAllInfo,
      isFree: this.selectPriceInfo.isFree,
      productExtendName: a.productExtendName,
      policyId: a.policyId,
      planResource: a.planResource,
      hasDaytripPackage: this.options.hasDaytrip
    }), this.pageShow = !0
  },
  goDetail: function() {
    return this.data.fromAgent ? void wx.modelContext.getContext(this).sendFollowUpMessage({
      content: [{
        type: "text",
        text: "你所选择的票当前不可售卖，可尝试查看其他票"
      }, {
        type: "api/call",
        data: {
          name: "getSceneryDetail",
          arguments: {
            sid: this.sceneryId
          }
        }
      }]
    }) : void o.default.redirectTo({
      url: "../detail/detail?sid=" + this.sceneryId + "&orgpagename=/page/top/pages/scenery/order/order&wxrefid=" + this.refId + "&fromtype=" + (o.default.getOptions().fromtype || "") + "&from=" + this.from + "&traceToken=" + this.traceToken
    })
  },
  goBackAgain: function() {
    this.isShowDetainmentPop() || (this.data.firstPage ? o.default.go({
      url: "/page/home/shadow/index?tab=24"
    }) : o.default.back({
      delta: 1
    }))
  },
  showNoResourceDialog: function() {
    var e = this;
    wx.hideLoading(), this.setData({
      pageDataLoading: !1
    }), this.showCustomModal({
      title: "提示",
      content: "当前景点暂无可售卖的门票，看看其他景点吧",
      confirmText: "知道了",
      showCancel: !1,
      success: function(t) {
        o.default.back({
          fail: function() {
            e.goDetail()
          }
        })
      }
    })
  },
  choiceCoupon: function(e) {
    var t = e.detail;
    this.setData({
      isCouponsDataObs: !1
    }), this.handleUserChoice(t)
  },
  closeCouponPop: function(e) {
    this.setData({
      showCouponPop: !1
    })
  },
  closeCashBackPop: function(e) {
    this.setData({
      showCashBackPop: !1
    })
  },
  showToast: function(e) {
    var t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
      a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1500;
    this.showCustomToast({
      title: e,
      duration: a
    }), t && n.EventTrack.track(100507, e)
  },
  closeTextPop: function() {
    this.setData({
      textPopVisible: !1,
      textPopObj: null
    })
  },
  closeTipsPop: function() {
    this.setData({
      tipsPop: {
        show: !1
      }
    })
  },
  showDaytripInfoPop: function(e) {
    var t = e.detail,
      a = t.productCode,
      i = t.productName,
      o = t.packageCode,
      n = t.showSupplierInfo;
    this.setData({
      showBookInfoPlayPop: !0,
      showDayTripProductCode: a,
      showDayTripProductName: i,
      showDayTripPackageCode: o,
      showDayTripSupplier: n
    })
  },
  closeBookInfoPlayPop: function() {
    this.setData({
      showBookInfoPlayPop: !1
    })
  }
}));