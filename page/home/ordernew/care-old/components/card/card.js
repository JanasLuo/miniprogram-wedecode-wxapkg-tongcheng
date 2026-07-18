var t = require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default,
  e = require("../../../commonLibs/utils/utils"),
  a = t(require("../../../commonLibs/utils/track"));
Component({
  options: {
    pureDataPattern: /^_/
  },
  properties: {
    order: {
      type: Object,
      observer: function(t) {
        clearInterval(this.data._interval), this.handleCountDown(t)
      }
    }
  },
  data: {
    btnShow: !1,
    countDownStr: "",
    _interval: 0
  },
  methods: {
    goPay: function(t) {
      var n = this.data.order,
        r = t.currentTarget.dataset.value.ActionUrl,
        o = t.currentTarget.dataset.value.Info.ActionType,
        i = "您预订的订单为多程组合机票，需要同时支付";
      1 == n.ProductId && n.ExtendData && n.ExtendData.IsUnionPay && 1 == n.ExtendData.IsUnionPay ? n.ExtendData.IsDHOrder ? (i = "该订单为优惠组合订单，包含优惠价需要同时支付~", wx.showModal({
        title: "去支付",
        content: i,
        cancelText: "点错了",
        confirmText: "去支付",
        complete: function(t) {
          t.cancel || t.confirm && (0, e.openUrl)(r)
        }
      })) : 6 == n.ExtendData.AirlineType ? (i = "您预订的订单为多程组合机票，需要同时支付", wx.showModal({
        title: "去支付",
        content: i,
        cancelText: "点错了",
        confirmText: "去支付",
        complete: function(t) {
          t.cancel || t.confirm && (0, e.openUrl)(r)
        }
      })) : 47 === n.ProductId ? (0, e.goHotelDetail)(r) : (0, e.openUrl)(r) : 13 == n.ProductId && n.ExtendData && n.ExtendData.IsUnitePay && 1 == n.ExtendData.IsUnitePay ? wx.showModal({
        title: "去支付",
        content: i,
        cancelText: "点错了",
        confirmText: "去支付",
        complete: function(t) {
          t.cancel || t.confirm && (0, e.openUrl)(r)
        }
      }) : (0, e.openUrl)(r), this.logOrder(o), (0, a.default)("^订单老年版^点击去支付^order-".concat(n.SerialNo, "^"), "old")
    },
    handleCountDown: function(t) {
      var n = this,
        r = this.data.order,
        o = t.PayCountDown,
        i = "";
      t.IsPayBtnShow && o && o > 0 ? (i = (0, e.parseTime)(o), this.setData({
        countDownStr: i
      }), this.data._interval = setInterval((function() {
        (o -= 1e3) <= 0 && (clearInterval(n.data._interval), n.setData({
          countDownStr: ""
        })), i = (0, e.parseTime)(o), n.setData({
          countDownStr: i
        })
      }), 1e3), (0, a.default)("^订单老年版^支付倒计时^order-".concat(r.SerialNo, "^时长:").concat(o, "^"), "old")) : this.setData({
        countDownStr: ""
      })
    },
    goDetail: function() {
      var t = this.data.order,
        n = t.DetailLink;
      47 === t.ProductId ? (0, e.goHotelDetail)(n) : (0, e.openUrl)(n), this.logOrder(t.ActionType), (0, a.default)("^订单老年版^去详情^order-".concat(t.SerialNo, "^"), "old")
    },
    logOrder: function(t) {
      var e = this.data.order,
        a = {
          ActionType: t,
          SerialNo: e.SerialNo,
          OrderId: e.OrderId,
          CreateDate: e.CreateDate
        };
      try {
        wx.setStorageSync("refreshOrder", a)
      } catch (t) {}
    }
  },
  lifetimes: {
    detached: function() {
      clearInterval(this.data._interval)
    }
  }
});