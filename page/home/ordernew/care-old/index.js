var e = require("../../../../@babel/runtime/helpers/interopRequireDefault").default,
  r = require("../../../../@babel/runtime/helpers/defineProperty"),
  t = require("../../../../@babel/runtime/helpers/toConsumableArray"),
  a = require("../../../../@babel/runtime/helpers/regeneratorRuntime"),
  n = require("../../../../@babel/runtime/helpers/asyncToGenerator"),
  i = e(require("../commonLibs/model/order")),
  o = require("../commonLibs/utils/utils"),
  s = e(require("../commonLibs/utils/track")),
  u = new i.default;
Page({
  options: {
    pureDataPattern: /^_/
  },
  data: {
    renderer: "webview",
    sourceType: 5,
    orderList: [],
    pagei: 1,
    count: 10,
    isFinished: !1,
    loading: !1,
    refresherTriggered: !1,
    _pageSet: {},
    _refreshCount: 0,
    _freezeTimer: 0,
    scrollTop: 0,
    nextPageLoading: !0
  },
  onLoad: function() {
    this.setData({
      renderer: this.renderer
    }), (0, s.default)("^订单老年版^进入^", "old"), this.initOrder()
  },
  onShow: function() {
    this.refreshSingleOrder(), (0, s.default)("^订单老年版^页面呈现^", "old")
  },
  initOrder: function() {
    var e = this;
    return n(a().mark((function r() {
      return a().wrap((function(r) {
        for (;;) switch (r.prev = r.next) {
          case 0:
            return (0, s.default)("^订单老年版^开始请求订单数据^", "old"), r.prev = 1, e.setData({
              loading: !0
            }), r.next = 5, e.getPageSetting();
          case 5:
            return r.next = 7, e.getOrderList();
          case 7:
            r.next = 12;
            break;
          case 9:
            r.prev = 9, r.t0 = r.catch(1), console.log(r.t0);
          case 12:
            return r.prev = 12, e.setData({
              loading: !1
            }), r.finish(12);
          case 15:
          case "end":
            return r.stop()
        }
      }), r, null, [
        [1, 9, 12, 15]
      ])
    })))()
  },
  getOrderList: function() {
    var e = this;
    return n(a().mark((function r() {
      var n, i;
      return a().wrap((function(r) {
        for (;;) switch (r.prev = r.next) {
          case 0:
            if (!e.data.isFinished) {
              r.next = 2;
              break
            }
            return r.abrupt("return", void(0, s.default)("^订单老年版^到达最后一页了^", "old"));
          case 2:
            return n = {
              pagei: e.data.pagei,
              count: e.data.count,
              productId: 0,
              orderFilter: 0,
              isSingle: 0,
              refPlat: "",
              orderSort: 0,
              sourceType: e.data.sourceType,
              normalMonths: e.data._pageSet.NormalMonths,
              normalBeginDate: e.data._pageSet.NormalBeginDate
            }, r.prev = 3, e.setData({
              nextPageLoading: !0
            }), r.next = 7, u.getOrderList(n);
          case 7:
            i = r.sent, 1 === e.data.pagei ? e.setData({
              orderList: i.body
            }) : e.setData({
              orderList: [].concat(t(e.data.orderList), t(i.body))
            }), e.setData({
              pagei: e.data.pagei + 1
            }), "0" === i.hasMore && e.setData({
              isFinished: !0
            }), r.next = 13;
            break;
          case 11:
            r.prev = 11, r.t0 = r.catch(3);
          case 13:
            return r.prev = 13, e.setData({
              nextPageLoading: !1
            }), r.finish(13);
          case 16:
          case "end":
            return r.stop()
        }
      }), r, null, [
        [3, 11, 13, 16]
      ])
    })))()
  },
  handleReachBottom: function() {
    console.log("handleReachBottom"), this.data.nextPageLoading || (this.getOrderList(), (0, s.default)("^订单老年版^触底加载下一页^", "old"))
  },
  handleRefresh: function() {
    var e = this;
    return n(a().mark((function r() {
      return a().wrap((function(r) {
        for (;;) switch (r.prev = r.next) {
          case 0:
            if ((0, s.default)("^订单老年版^下拉刷新^", "old"), e.handlePageThrottle()) {
              r.next = 3;
              break
            }
            return r.abrupt("return", (wx.showToast({
              title: "请求太频繁了，请稍后再试~",
              icon: "none"
            }), void(0, s.default)("^订单老年版^请求频繁触发限流^", "old")));
          case 3:
            return e.setData({
              isFinished: !1,
              pagei: 1
            }), r.prev = 4, r.next = 7, e.getOrderList();
          case 7:
            wx.showToast({
              title: "更新成功",
              icon: "none"
            }), r.next = 12;
            break;
          case 10:
            r.prev = 10, r.t0 = r.catch(4);
          case 12:
            return r.prev = 12, e.setData({
              refresherTriggered: !1
            }), r.finish(12);
          case 15:
          case "end":
            return r.stop()
        }
      }), r, null, [
        [4, 10, 12, 15]
      ])
    })))()
  },
  handlePageThrottle: function() {
    var e = this,
      r = !0;
    this.data._refreshCount++;
    var t = this.data._pageSet.Timeout;
    return clearTimeout(this.data._freezeTimer), this.data._refreshCount > this.data._pageSet.LimitCount ? (this.setData({
      refresherTriggered: !1
    }), r = !1) : r = !0, this.data._freezeTimer = setTimeout((function() {
      e.data._refreshCount = 0
    }), t), r
  },
  refreshSingleOrder: function() {
    var e = this;
    return n(a().mark((function t() {
      var n, i, o;
      return a().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (n = wx.getStorageSync("refreshOrder")) {
              t.next = 3;
              break
            }
            return t.abrupt("return");
          case 3:
            if (0 != n.ActionType && n.ActionType) {
              t.next = 5;
              break
            }
            return t.abrupt("return", void wx.removeStorageSync("refreshOrder"));
          case 5:
            if (1 !== n.ActionType) {
              t.next = 7;
              break
            }
            return t.abrupt("return", (e.setData({
              scrollTop: 0
            }), e.handleRefresh(), void wx.removeStorageSync("refreshOrder")));
          case 7:
            return t.next = 9, u.getOrderInfoById({
              orderSerialId: n.SerialNo,
              orderId: n.OrderId,
              sourceType: e.data.sourceType
            });
          case 9:
            (i = t.sent) && (o = e.data.orderList.findIndex((function(e) {
              return e.forKey === i.forKey
            }))) > -1 && (i.axios = e.data.orderList[o].axios, e.setData(r({}, "orderList[".concat(o, "]"), i), (function() {
              wx.removeStorageSync("refreshOrder")
            })));
          case 11:
          case "end":
            return t.stop()
        }
      }), t)
    })))()
  },
  getPageSetting: function() {
    var e = this;
    return n(a().mark((function r() {
      var t, n, i;
      return a().wrap((function(r) {
        for (;;) switch (r.prev = r.next) {
          case 0:
            return r.next = 2, (0, o.getAB)("20260325_order_union_api");
          case 2:
            if (r.t0 = r.sent, "A" !== r.t0) {
              r.next = 11;
              break
            }
            return t = "throttleParams", r.next = 7, u.getOrderUnionConfig({
              configTypes: [t]
            });
          case 7:
            n = r.sent, e.setData({
              _pageSet: n[t]
            }), r.next = 15;
            break;
          case 11:
            return r.next = 13, u.getPageSetting();
          case 13:
            i = r.sent, console.log("getPageSetting", i), e.setData({
              _pageSet: i
            });
          case 15:
          case "end":
            return r.stop()
        }
      }), r)
    })))()
  },
  goConsult: function() {
    (0, o.goConsultFunc)(this.data._pageSet), (0, s.default)("^订单老年版^跳转订单咨询^", "old")
  },
  backHome: function() {
    1 == (getCurrentPages() || []).length ? wx.redirectTo({
      url: "/page/home/care/index"
    }) : wx.navigateBack()
  },
  onUnload: function() {
    wx.removeStorageSync("refreshOrder"), clearTimeout(this.data._refreshCount), (0, s.default)("^订单老年版^页面卸载^", "old")
  }
});