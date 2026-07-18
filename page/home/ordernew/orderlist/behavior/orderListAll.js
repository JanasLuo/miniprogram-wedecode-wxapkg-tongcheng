Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.OrderListAll = void 0;
var e, t, a = require("../../../../../@babel/runtime/helpers/defineProperty"),
  n = require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  r = require("../../../../../@babel/runtime/helpers/asyncToGenerator"),
  i = require("../../../../../@babel/runtime/helpers/createClass"),
  s = require("../../../../../@babel/runtime/helpers/classCallCheck"),
  o = require("../util/util.js"),
  c = require("../util/mineIndentApi.js"),
  d = (require("../../../../../util/userInfo.js"), require("../../../../../util/common.js")),
  l = i((function e() {
    s(this, e)
  }));
exports.OrderListAll = l, l.data = {
  invoiceUrl: "",
  pageSetting: {
    count: 3,
    time: 6e4,
    normalMonths: 12,
    normalBeginDate: 0,
    inForce: !1
  },
  pageSettingMap: {
    0: {
      count: 3,
      time: 6e4,
      normalMonths: 3,
      normalBeginDate: 0,
      inForce: !0,
      cancelReasonProjects: []
    },
    3: {
      count: 3,
      time: 6e4,
      normalMonths: 12,
      normalBeginDate: 0,
      inForce: !1,
      cancelReasonProjects: []
    }
  },
  pageSettingReady: !1,
  sortStyle: "",
  sortType: 0,
  tipsInfo: {
    showTips: !1,
    tipsText: "",
    tipsType: 0,
    tipsHeight: 0
  },
  viewInvoice: !1,
  viewSort: !1,
  viewEntery: !1,
  newEntery: !0,
  headerBanner: null,
  commentHeaderBanner: null,
  historyUrl: "https://wx.17u.cn/ordercenterfront/#/history"
}, l.methods = {
  getTips: (t = r(n().mark((function e() {
    var t, a, r, i;
    return n().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          return t = !1, e.prev = 1, a = 1, (r = c.mineIndentApi).extendParam && r.extendParam.sourceType && (a = r.extendParam.sourceType), e.next = 7, (0, o.requireInterface)(r.tips, {
            miniAppVer: c.mineIndentVer,
            sourceType: a
          }, "GET");
        case 7:
          (i = e.sent) && i.data && i.data.isSucess && i.data.body && i.data.body.notices && i.data.body.notices.length && (t = !0, i.data.body.showTips = !0, this.setData({
            "tipsInfo.showTips": !0,
            "tipsInfo.tipData": i.data.body
          }), this.setListpaddingtop()), e.next = 13;
          break;
        case 11:
          e.prev = 11, e.t0 = e.catch(1);
        case 13:
          return e.prev = 13, !t && this.data.newEntery && this.getHeaderBanner(), e.finish(13);
        case 16:
        case "end":
          return e.stop()
      }
    }), e, this, [
      [1, 11, 13, 16]
    ])
  }))), function() {
    return t.apply(this, arguments)
  }),
  getpageSetting: (e = r(n().mark((function e(t) {
    var a;
    return n().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          return e.prev = 0, e.next = 3, (0, o.requireInterface)(c.mineIndentApi.pageSetting, {
            miniAppVer: t
          }, "GET");
        case 3:
          if ((a = e.sent) && a.data && a.data.IsSucess && a.data.Body) {
            e.next = 6;
            break
          }
          throw new Error("接口异常");
        case 6:
          this.setPageSettingMap(a.data.Body), this.setData({
            pageSetting: this.data.pageSettingMap[0]
          }), a.data.Body.ViewInVoice && this.setData({
            viewInvoice: a.data.Body.ViewInVoice
          }), a.data.Body.InVoiceUrl && this.setData({
            invoiceUrl: a.data.Body.InVoiceUrl
          }), a.data.Body.ExtendData && (a.data.Body.ExtendData.thridOrderTip && (0, o.setThridOrderTip)(a.data.Body.ExtendData.thridOrderTip), this.setData({
            closeFilter: a.data.Body.ExtendData.closeFilter || 0
          }), this.data.closeFilter || (0, o.appendTrack)("^订单搜索^条件搜索^曝光^", this.data.caller), this.setData({
            historyUrl: a.data.Body.ExtendData.HistoryOrderUrl
          })), e.next = 11;
          break;
        case 9:
          e.prev = 9, e.t0 = e.catch(0);
        case 11:
          this.setData({
            pageSettingReady: !0
          });
        case 12:
        case "end":
          return e.stop()
      }
    }), e, this, [
      [0, 9]
    ])
  }))), function(t) {
    return e.apply(this, arguments)
  }),
  getHeaderBanner: function() {
    var e = this;
    return r(n().mark((function t() {
      var a, r, i;
      return n().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return t.prev = 0, t.next = 3, e.syncPrivacySettingSwitch();
          case 3:
            if (a = !t.sent.diySwitch, r = wx.getStorageSync("home-banner-close"), !0 !== a && !0 !== r) {
              t.next = 7;
              break
            }
            return t.abrupt("return", void(0, o.trackObj)({
              pagename: "allIndent" == e.data.caller ? "/page/home/order/order" : "/page/pubBusiness/views/mineindent/mineindent",
              category: "my_orders",
              action: "order_banner_close",
              value: "^首页广告:".concat(r, "^隐私个性化:").concat(a, "^")
            }));
          case 7:
            return t.next = 9, (0, o.requireInterface)(c.mineIndentApi.headerbanner, {
              miniAppVer: c.mineIndentVer,
              extendVer: o.extendVer
            }, "POST");
          case 9:
            (i = t.sent) && i.data && i.data.IsSucess && i.data.Body && i.data.Body.allOrder && e.setHeaderBanner(i.data.Body.allOrder, "headerBanner"), i && i.data && i.data.IsSucess && i.data.Body && i.data.Body.comment && e.setHeaderBanner(i.data.Body.comment, "commentHeaderBanner"), t.next = 15;
            break;
          case 13:
            t.prev = 13, t.t0 = t.catch(0);
          case 15:
          case "end":
            return t.stop()
        }
      }), t, null, [
        [0, 13]
      ])
    })))()
  },
  setHeaderBanner: function(e, t) {
    if (e.iconUrl) {
      var n = e.maxHeight;
      n && "number" == typeof n ? (n = (n = n > 200 ? 200 : n) < 40 ? 40 : n, e.maxHeight = n) : e.maxHeight = 40, e.conStyle = "max-height:".concat(n, "px;"), e.imgStyle = e.conStyle, this.setData(a({}, t, e))
    }
    e.tag && (0, o.trackObj)({
      pagename: "allIndent" == this.data.caller ? "/page/home/order/order" : "/page/pubBusiness/views/mineindent/mineindent",
      category: "my_orders",
      action: "order_toolbar_v2_banner",
      value: "^".concat(e.tag, "^")
    })
  },
  doOnPullDownRefresh: function(e) {
    var t = this.selectComponent(".listnode");
    null != t && t.onPullDownRefresh(e)
  },
  doOnReachBottom: function(e) {
    var t = this.selectComponent(".listnode");
    null != t && t.onReachBottom()
  },
  doOnPageScroll: function(e) {
    var t = this.selectComponent(".listnode");
    null != t && t.onPageScroll()
  },
  setPageSettingMap: function(e) {
    if (e.PageSettingMap) {
      var t = this.data.pageSettingMap;
      e.PageSettingMap[0] && this.setPageSettingData(t, e, 0), e.PageSettingMap[3] && this.setPageSettingData(t, e, 3)
    }
  },
  setPageSettingData: function(e, t, a) {
    var n = e[a],
      r = t.PageSettingMap[a];
    n.count = r.Count || n.count, n.time = r.Time || n.time, n.normalMonths = r.NormalMonths || n.normalMonths, n.normalBeginDate = r.NormalBeginDate || n.normalBeginDate, n.cancelReasonProjects = t.CancelReasonProjects || n.cancelReasonProjects || [], n.inForce = 12 != n.normalMonths
  },
  marquee: function(e) {
    var t = e.detail;
    "INFO" === t.type ? this.setData({
      "tipsInfo.tipsHeight": t.height
    }) : "CLOSE" === t.type && this.setData({
      "tipsInfo.showTips": !1
    }), this.setCardListTop(), (0, o.appendTrack)("^关闭公告^", this.data.caller)
  },
  setCardListTop: function() {
    console.log("setCardListTop not implemented")
  },
  sortOrderTime: function() {
    var e = this.data.pageSettingMap[0];
    this.setData({
      sortType: 0,
      pageSetting: e
    }), this.selectComponent("#allIndentList") && this.selectComponent("#allIndentList").onSortRefresh(0), (0, o.appendTrack)("^点击按预定时间^", this.data.caller)
  },
  sortTravelTime: function() {
    var e = this.data.pageSettingMap[3];
    this.setData({
      sortType: 3,
      pageSetting: e
    }), this.selectComponent("#allIndentList") && this.selectComponent("#allIndentList").onSortRefresh(3), (0, o.appendTrack)("^点击按出行时间^", this.data.caller)
  },
  setViewSort: function(e) {
    if (e && (!0 === e.detail || !1 === e.detail)) {
      var t = e.detail !== this.data.viewSort;
      this.data.newEntery ? this.setData({
        viewSort: !1,
        viewEntery: e.detail
      }) : this.setData({
        viewSort: e.detail,
        viewEntery: !1
      }), t && this.data.tipsInfo.showTips && (this.setData({
        "tipsInfo.showTips": !1
      }), this.setData({
        "tipsInfo.showTips": !0
      }))
    }
  },
  refreshCard: function(e, t) {
    if (t) {
      var a = t.selectComponent(".listnode");
      a && a.refreshCard && a.refreshCard(e)
    }
  },
  entryStyleAB: function() {
    try {
      var e = "2.18.1",
        t = wx.tcUtil.getSystemInfoSync().SDKVersion;
      d.compareVersion(t, "2.18.1") >= 0 ? this.setViewSort({
        detail: !1
      }) : this.setData({
        newEntery: !1
      })
    } catch (e) {
      console.log(e)
    }
  },
  syncPrivacySettingSwitch: function() {
    return new Promise((function(e, t) {
      wx.tcUtil.privacySettingSwitch({
        callback: function(t) {
          e(t)
        }
      })
    }))
  }
}, l.prototype.data = l.data, l.prototype.methods = l.methods;