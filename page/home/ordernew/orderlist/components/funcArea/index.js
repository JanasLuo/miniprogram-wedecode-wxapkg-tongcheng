var e = require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default,
  t = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  r = require("../../../../../../@babel/runtime/helpers/asyncToGenerator"),
  o = e(require("../../../indents/util/productIds.js")),
  a = e(require("./funcData.js")),
  n = require("../../util/util.js"),
  s = require("../../util/mineIndentApi.js"),
  i = require("../../../../../../util/common.js");
Component({
  properties: {
    caller: String,
    bottom: {
      type: Number,
      value: 0
    },
    bottomEnter: Number,
    bottomSort: Number,
    bottomMore: Number
  },
  data: {
    sortText: "预订",
    sortDirect: "(近-远)",
    sortType: "order",
    isShowEnter: !0,
    isShowSort: !1,
    isShowMore: !1,
    productIds: o.default,
    advanceFeatures: a.default,
    viewTips: !1,
    tipstep: 0,
    isShowPgCon: !1,
    overlayStyle: "background: rgba(0, 0, 0, 0.4);",
    showRedPoint: !1,
    desktopShow: !1,
    iconFirstUrl: "",
    iconSecondUrl: "",
    desktopUrl: ""
  },
  methods: {
    getAdvanceFeature: function() {
      var e = this;
      return r(t().mark((function r() {
        var o, a;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.prev = 0, t.next = 3, (0, n.requireInterface)(s.mineIndentApi.advancedfeature, {
                miniAppVer: s.mineIndentVer
              }, "POST");
            case 3:
              (o = t.sent) && o.data && o.data.IsSucess && o.data.Body && o.data.Body.features && o.data.Body.features.length && e.setData({
                advanceFeatures: o.data.Body.features
              }), o && o.data && o.data.IsSucess && o.data.Body && o.data.Body.addDesktop && o.data.Body.addDesktop.iconFirstUrl && o.data.Body.addDesktop.iconSecondUrl && (a = wx.tcDate().format(), wx.getStorageSync("ordercenter-addDesktop") !== a && 1023 !== getApp().globalData.scene ? (e.setData({
                showRedPoint: !0
              }), e.evenTrack("order_toolbar_v2_more", "^订单加桌提醒^小红点^显示^")) : (e.setData({
                showRedPoint: !1
              }), e.evenTrack("order_toolbar_v2_more", "^订单加桌提醒^小红点^隐藏^")), e.setData({
                desktopShow: !0,
                iconFirstUrl: o.data.Body.addDesktop.iconFirstUrl,
                iconSecondUrl: o.data.Body.addDesktop.iconSecondUrl,
                desktopUrl: o.data.Body.addDesktop.actionUrl
              }), e.evenTrack("order_toolbar_v2_more", "^订单加桌提醒^横幅^显示^")), t.next = 9;
              break;
            case 7:
              t.prev = 7, t.t0 = t.catch(0);
            case 9:
            case "end":
              return t.stop()
          }
        }), r, null, [
          [0, 7]
        ])
      })))()
    },
    getFilterData: function() {
      var e = this;
      return r(t().mark((function r() {
        var o;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.prev = 0, t.next = 3, (0, n.requireInterface)(s.mineIndentApi.filter, {
                miniAppVer: s.mineIndentVer
              }, "GET");
            case 3:
              (o = t.sent) && o.data && o.data.IsSucess && e.setData({
                productIds: o.data.Body && o.data.Body.Products
              }), t.next = 9;
              break;
            case 7:
              t.prev = 7, t.t0 = t.catch(0);
            case 9:
            case "end":
              return t.stop()
          }
        }), r, null, [
          [0, 7]
        ])
      })))()
    },
    orderSort: function(e) {
      "order" != this.data.sortType && this.triggerEvent("sortOrderTime"), this.setClose("order"), this.setData({
        sortText: "预订",
        sortDirect: "(近-远)"
      }), this.evenTrack("order_toolbar_v2_sort", "^点击^排序^创单时间^")
    },
    travelSort: function(e) {
      "travel" != this.data.sortType && this.triggerEvent("sortTravelTime"), this.setClose("travel"), this.setData({
        sortText: "出发",
        sortDirect: "(晚-早)"
      }), this.evenTrack("order_toolbar_v2_sort", "^点击^排序^出行时间^")
    },
    setClose: function(e) {
      this.setData({
        isShowEnter: !0,
        isShowSort: !1,
        isShowMore: !1,
        sortType: e
      })
    },
    closeSortBox: function() {
      this.setClose(this.data.sortType)
    },
    openSortBox: function() {
      this.setData({
        isShowEnter: !1,
        isShowSort: !0
      }), this.evenTrack("order_toolbar_v2_sort", "^点击^排序^曝光^")
    },
    openMore: function() {
      this.setData({
        isShowEnter: !1,
        isShowMore: !0
      }), this.evenTrack("order_toolbar_v2_more", "^点击^更多^")
    },
    closeMoreCatch: function() {
      this.evenTrack("order_toolbar_v2_more", "^收起^更多^滑动^"), this.closeSortBox()
    },
    closeMoreBtn: function() {
      this.evenTrack("order_toolbar_v2_more", "^收起^更多^点击^"), this.closeSortBox()
    },
    featureFn: function(e) {
      var t = e.currentTarget.dataset.feature;
      null != t && (1 == t.isInvoice ? wx.navigateTo({
        url: "/page/home/ordernew/airlines/invoice/invoice?invoiceUrl=" + t.actionUrl
      }) : (0, n.openUrl)(t.actionUrl), this.evenTrack("order_toolbar_v2_more", "^点击^运营位^".concat(t.title, "^")))
    },
    filtrateFn: function(e) {
      var t = e.currentTarget.dataset.classify;
      wx.navigateTo({
        url: "/page/home/ordernew/indents/projects/projects?isSingle=0&productId=".concat(t.ID, "&productName=").concat(encodeURIComponent(encodeURIComponent(t.Name)))
      }), this.evenTrack("order_toolbar_v2_more", "^点击^分类订单^".concat(t.Name, "^"))
    },
    evenTrack: function(e, t) {
      var r = "/page/pubBusiness/views/mineindent/mineindent";
      "allIndent" == this.data.caller && (r = "/page/home/order/order"), (0, n.trackObj)({
        pagename: r,
        category: "my_orders",
        action: e,
        value: t
      })
    },
    conLeave: function() {
      if (!0 !== this.data.isShowSort) return !0 === this.data.isShowMore ? (this.evenTrack("order_toolbar_v2_more", "^收起^更多^后退^"), void this.closeSortBox()) : void 0;
      this.closeSortBox()
    },
    ckSdkVersion: function() {
      try {
        var e = wx.tcUtil.getSystemInfoSync().SDKVersion,
          t = i.compareVersion(e, "2.18.1") >= 0;
        this.setData({
          isShowPgCon: t
        })
      } catch (e) {
        console.log(e)
      }
    },
    stopScroll: function() {},
    addDesktop: function() {
      try {
        wx.setStorageSync("ordercenter-addDesktop", wx.tcDate().format())
      } catch (e) {
        this.evenTrack(e, "^订单加桌提醒缓存失败^")
      }
      this.setData({
        showRedPoint: !1
      }), this.evenTrack("order_toolbar_v2_more", "^订单加桌提醒^横幅^点击^"), this.data.desktopUrl && wx.navigateTo({
        url: this.data.desktopUrl
      })
    }
  },
  ready: function() {
    this.getAdvanceFeature(), this.getFilterData(), this.evenTrack("order_toolbar_v2", "^曝光^工具栏^"), this.ckSdkVersion()
  }
});