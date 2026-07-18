var e = require("../../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, i) {
      return function n(r, a) {
        try {
          var o = t[r](a),
            s = o.value
        } catch (e) {
          return void i(e)
        }
        return o.done ? void e(s) : Promise.resolve(s).then((function(e) {
          n("next", e)
        }), (function(e) {
          n("throw", e)
        }))
      }("next")
    }))
  }
}
var i = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var i = arguments[t];
      for (var n in i) Object.prototype.hasOwnProperty.call(i, n) && (e[n] = i[n])
    }
    return e
  },
  n = require("../../../../../utils/proxy");
wx.tn.regeneratorRuntime;
(0, n.$Component)({
  properties: {
    item: {
      type: Object,
      value: null,
      observer: function(e) {
        this.handelItemObj()
      }
    },
    selectPriceInfo: {
      type: Object,
      value: null,
      observer: function(e) {
        e && this.handelItemObj()
      }
    },
    index: {
      type: Number,
      value: 0
    },
    inputNum: {
      type: Number,
      value: 0
    },
    selectDate: {
      type: String,
      value: ""
    },
    serverTime: {
      type: String,
      value: ""
    },
    buyLimitTime: {
      type: String,
      value: ""
    },
    isMain: {
      type: Boolean,
      value: !1
    },
    allHideTime: {
      type: String,
      value: ""
    }
  },
  data: {
    policy: null,
    timeMinutes: 0,
    needTimeStart: !1,
    timeShow: !1,
    timer: null,
    showTxtAfter: !1,
    detailPriceStyle: {
      beAmtSize: 38,
      afAmtSize: 28,
      preSize: 25,
      tailSize: 20,
      amtColor: "#FF3300",
      beAmtStyle: "transform:translateY(1rpx);",
      tailStyle: "transform:translateY(-2rpx);",
      preStyle: "position: relative;top: -2rpx;"
    }
  },
  lifetimes: {
    attached: function() {
      this.allms = 0
    },
    detached: function() {
      this.data.timer && clearInterval(this.data.timer), this.setData({
        timer: null
      })
    }
  },
  observers: {
    "serverTime,buyLimitTime": function(e, t) {
      var i = this;
      if (this.resetCountDown(), e && t) {
        this.updateCountDown();
        var n = setInterval((function() {
          i.updateCountDown()
        }), 1e3);
        this.setData({
          timer: n
        })
      }
    }
  },
  methods: {
    handelItemObj: function() {
      var e = this.data,
        t = e.item,
        i = e.selectPriceInfo,
        n = null;
      if (e.isMain) {
        var r = t.resourceId,
          a = t.policyId,
          o = t.productExtendName,
          s = t.policyShowLabelList,
          u = t.btnText,
          c = t.minNum,
          l = t.maxNum,
          m = t.priceStockDescShow,
          d = t.leftStock,
          p = t.orderLimitInfo,
          h = t.needShowAllStock,
          f = 0;
        i && (f = i.extendInfo && 1 === i.extendInfo.isProfit ? i.amount : i.amountAdvance), n = {
          productExtendName: o,
          isFree: i ? i.isFree : 0,
          price: f || 0,
          btnText: u,
          minNum: c,
          maxNum: l,
          policyShowLabelList: s,
          priceStockDescShow: m,
          leftStock: d,
          orderLimitInfo: p,
          resourceId: r,
          policyId: a,
          salePrice: i ? i.singleSalePrice : "",
          needShowAllStock: h
        }
      } else {
        var v = t.productName,
          S = t.priceInfo,
          w = void 0 === S ? {} : S,
          x = t.frontDeskPolicyInfo,
          y = void 0 === x ? {} : x,
          b = t.policyShowLabelList,
          I = t.btnText,
          T = t.minNum,
          g = t.maxNum,
          N = t.singleSalePrice,
          D = y || {},
          k = w.extendInfo,
          L = w.amount,
          M = w.amountAdvance;
        n = {
          productExtendName: v,
          isFree: w.isFree,
          price: 1 === k.isProfit ? L : M,
          btnText: I,
          minNum: T,
          maxNum: g,
          policyShowLabelList: D && D.policyShowLabelList || b,
          priceStockDescShow: D && D.priceStockDescShow,
          leftStock: D && D.leftStock,
          orderLimitInfo: D && D.orderLimitInfo,
          minTickets: w.minTickets,
          resourceId: D && D.resourceId,
          policyId: D && D.resourceId,
          salePrice: N
        }
      }
      this.setData({
        policy: n
      })
    },
    updateCountDown: function() {
      var e = this.data,
        t = e.isMain,
        i = e.index,
        n = e.buyLimitTime,
        r = e.serverTime,
        a = e.allHideTime,
        o = Date.parse(n.replace(/-/g, "/")),
        s = Date.parse(r.replace(/-/g, "/")),
        u = Math.floor((o - s - this.allms - a) / 1e3);
      if (this.allms = this.allms + 1e3, 0 > u || u > 3600) this.resetCountDown();
      else {
        var c = Math.ceil(u / 60);
        0 >= u ? (this.triggerEvent("countdown", {
          needTimeStart: !0,
          timeMinutes: 0,
          isMain: t,
          index: i
        }), clearInterval(this.data.timer), this.setData({
          timeShow: !1,
          timeMinutes: 0,
          needTimeStart: !0,
          timer: null
        })) : this.setData({
          timeMinutes: c,
          needTimeStart: !0,
          timeShow: !0
        })
      }
    },
    resetCountDown: function() {
      var e = this.data,
        t = e.isMain,
        i = e.index,
        n = e.timer;
      n && clearInterval(n), this.setData({
        needTimeStart: !1,
        timeShow: !1,
        timeMinutes: 0,
        timer: null
      }), this.allms = 0, this.triggerEvent("countdown", {
        needTimeStart: !1,
        timeMinutes: 0,
        isMain: t,
        index: i
      })
    },
    changeTicketNumFn: wx.tcUtil.debounce((function(e) {
      this.changeTicketNum(e)
    }), 200),
    changeTicketNum: function(n) {
      var r = this;
      return t(e().mark((function t() {
        var a, o, s, u, c, l, m;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (a = r.data, o = a.isMain, s = a.index, u = a.policy, c = a.inputNum, a.selectDate) {
                e.next = 4;
                break
              }
              return r.showCustomToast({
                title: "请选择使用日期",
                duration: 1e3
              }), e.abrupt("return", !1);
            case 4:
              l = Number(n.currentTarget.dataset.delta), o || 0 != c || (l *= u.minTickets), m = c + l, r.triggerEvent(l > 0 ? "add" : "sub", {
                curNum: c,
                isMain: o,
                index: s,
                newNum: m,
                policy: i({}, u, {
                  inputNum: c
                })
              });
            case 8:
            case "end":
              return e.stop()
          }
        }), t, r)
      })))()
    },
    numBlurFn: function(n) {
      var r = this;
      return t(e().mark((function t() {
        var a, o, s, u, c, l;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (a = r.data, o = a.isMain, s = a.index, u = a.policy, c = a.inputNum, a.selectDate) {
                e.next = 4;
                break
              }
              return r.showCustomToast({
                title: "请选择使用日期",
                duration: 1e3
              }), e.abrupt("return", !1);
            case 4:
              l = parseInt(n.detail.value), r.triggerEvent(l > c ? "add" : "sub", {
                curNum: l,
                isMain: o,
                index: s,
                newNum: l,
                policy: i({}, u, {
                  inputNum: c
                }),
                type: "input"
              });
            case 6:
            case "end":
              return e.stop()
          }
        }), t, r)
      })))()
    },
    showBookInfoPop: function(e) {
      var t = this.data,
        i = t.isMain,
        n = t.index,
        r = t.policy;
      if (!t.selectDate) return this.showCustomToast({
        title: "请选择使用日期",
        duration: 1e3
      }), !1;
      var a = e.currentTarget.dataset.id,
        o = void 0 === a ? "" : a;
      (!o || r.orderLimitInfo.limitDesc && 1 == r.orderLimitInfo.ifMultiGroupLimit || !r.orderLimitInfo.limitDesc && r.orderLimitInfo.limitDescList.length > 1) && this.triggerEvent("bookinfo", {
        isMain: i,
        index: n,
        id: o,
        name: r.productExtendName
      })
    }
  }
});