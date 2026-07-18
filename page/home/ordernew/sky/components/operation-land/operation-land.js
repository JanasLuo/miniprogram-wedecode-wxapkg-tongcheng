var e = require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default,
  t = require("../../../../../../@babel/runtime/helpers/objectSpread2"),
  a = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  o = require("../../../../../../@babel/runtime/helpers/asyncToGenerator"),
  r = e(require("../../../commonLibs/model/order")),
  n = require("../../../commonLibs/utils/utils"),
  i = e(require("../../../commonLibs/utils/track")),
  s = e(require("../../../commonLibs/utils/newTrack")),
  c = new r.default;
Component({
  externalClasses: ["custom-class"],
  properties: {
    tabBarHeight: {
      type: Number,
      value: 0
    },
    overLimit: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    orderSortTypeList: [{
      label: "预订",
      subLabel: "(近-远)",
      value: 0,
      icon: "https://file.40017.cn/saiooc/wx-sky/icon/last_order.png",
      activeIcon: "https://file.40017.cn/saiooc/wx-sky/icon/last_order_active.png"
    }, {
      label: "出发",
      subLabel: "(晚-早)",
      value: 3,
      icon: "https://file.40017.cn/saiooc/wx-sky/icon/last_trip.png",
      activeIcon: "https://file.40017.cn/saiooc/wx-sky/icon/last_trip_active.png"
    }],
    selectSort: {
      label: "预订",
      subLabel: "(近-远)",
      value: 0,
      icon: "https://file.40017.cn/saiooc/wx-sky/icon/last_order.png",
      activeIcon: "https://file.40017.cn/saiooc/wx-sky/icon/last_order_active.png"
    },
    sortDialogToggle: !1,
    moreDialogToggle: !1,
    filterProjectList: [],
    advanceBtns: [],
    showRedPoint: !1,
    desktopShow: !1,
    iconFirstUrl: "",
    iconSecondUrl: "",
    desktopUrl: ""
  },
  lifetimes: {
    attached: function() {
      var e = this;
      return o(a().mark((function t() {
        return a().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.next = 2, (0, n.getAB)("20260325_order_union_api");
            case 2:
              if (t.t0 = t.sent, "A" != t.t0) {
                t.next = 7;
                break
              }
              e.getOrderUnionConfig(), t.next = 8;
              break;
            case 7:
              e.getAdvancedfeature(), e.getFilterParams();
            case 8:
            case "end":
              return t.stop()
          }
        }), t)
      })))()
    }
  },
  methods: {
    getOrderUnionConfig: function() {
      var e = this;
      return o(a().mark((function t() {
        var o, r, n;
        return a().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return o = "advancedFeature", r = "filterPageProducts", t.next = 4, c.getOrderUnionConfig({
                configTypes: [o, r]
              });
            case 4:
              n = t.sent, e.setData({
                advanceBtns: n[o] && n[o].features || [],
                filterProjectList: n[r] && n[r].Products || []
              });
            case 6:
            case "end":
              return t.stop()
          }
        }), t)
      })))()
    },
    closeAll: function() {
      this.setData({
        sortDialogToggle: !1,
        moreDialogToggle: !1
      })
    },
    addDesktop: function() {
      wx.setStorageSync("ordercenter-addDesktop", wx.tcDate().format()), this.setData({
        showRedPoint: !1
      }), (0, n.openUrl)(this.data.desktopUrl), (0, i.default)("^点击订单加桌^", "newMy")
    },
    onSelectProject: function(e) {
      var t = e.currentTarget.dataset.value,
        a = "/page/home/ordernew/sky/pages/project-order/project-order?productId=".concat(t.ID, "&productName=").concat(encodeURIComponent(t.Name));
      (0, n.openUrl)(a, !1), (0, i.default)("^点击项目^".concat(t.Name, "^").concat(t.ID, "^"), "newMy"), s.default.click("^筛选分类点击^".concat(t.Name))
    },
    onAdvanceBtn: function(e) {
      var t = e.currentTarget.dataset.btn;
      null != t && (1 == t.isInvoice ? (0, n.openUrl)("/page/home/ordernew/airlines/invoice/invoice?invoiceUrl=" + t.actionUrl) : (0, n.openUrl)(t.actionUrl), (0, i.default)("^点击高级功能^".concat(t.title, "^"), "newMy"), s.default.click("^筛选分类点击^".concat(t.title)))
    },
    getFilterParams: function() {
      var e = this;
      return o(a().mark((function t() {
        var o;
        return a().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.next = 2, r.default.getFilterParams();
            case 2:
              o = t.sent, e.setData({
                filterProjectList: o.Products
              });
            case 4:
            case "end":
              return t.stop()
          }
        }), t)
      })))()
    },
    getAdvancedfeature: function() {
      var e = this;
      return o(a().mark((function t() {
        var o, r;
        return a().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.next = 2, c.getAdvancedfeature({});
            case 2:
              o = t.sent, e.setData({
                advanceBtns: o.Body.features
              }), o.Body.addDesktop && (r = wx.tcDate().format(), wx.getStorageSync("ordercenter-addDesktop") !== r && 1023 !== getApp().globalData.scene ? e.setData({
                showRedPoint: !0
              }) : e.setData({
                showRedPoint: !1
              }), e.setData({
                desktopShow: !0,
                iconFirstUrl: o.Body.addDesktop.iconFirstUrl,
                iconSecondUrl: o.Body.addDesktop.iconSecondUrl,
                desktopUrl: o.Body.addDesktop.actionUrl
              }));
            case 4:
            case "end":
              return t.stop()
          }
        }), t)
      })))()
    },
    toggleMoreBtn: function() {
      this.setData({
        moreDialogToggle: !this.data.moreDialogToggle
      }), (0, i.default)("^".concat(this.data.moreDialogToggle ? "打开" : "关闭", "更多功能"), "newMy"), this.data.moreDialogToggle && (this.data.filterProjectList && this.data.filterProjectList.length > 0 && this.data.filterProjectList.forEach((function(e) {
        s.default.show("^筛选分类曝光^".concat(e.Name, "^"))
      })), this.data.advanceBtns && this.data.advanceBtns.length > 0 && this.data.advanceBtns.forEach((function(e) {
        s.default.show("^筛选分类曝光^".concat(e.title, "^"))
      })))
    },
    handleChangeSort: function(e) {
      var t = this,
        a = e.currentTarget.dataset.value;
      this.setData({
        selectSort: a
      }, (function() {
        t.toggleSortBtn(), t.triggerEvent("changeSort", a)
      })), (0, i.default)("^切换订单排序方式".concat(this.data.selectSort), "newMy")
    },
    toggleSortBtn: function() {
      this.setData({
        sortDialogToggle: !this.data.sortDialogToggle
      })
    },
    noop: function() {}
  },
  observers: {
    overLimit: function(e) {
      e && (this.setData({
        orderSortTypeList: [t({}, this.data.orderSortTypeList[0])]
      }), (0, i.default)("^超额订单^已屏蔽按出行时间排序", "newMy"))
    }
  }
});