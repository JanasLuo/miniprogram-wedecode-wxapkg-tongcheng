var e = require("../../../../../../../@babel/runtime/helpers/regeneratorRuntime");
var r, t = require("../../../../../utils/api"),
  n = (r = t) && r.__esModule ? r : {
    default: r
  },
  i = require("../../../../../track/eventTrack");
module.exports = {
  getFreeInfo: function() {
    var r = this;
    return function(e) {
      return function() {
        var r = e.apply(this, arguments);
        return new Promise((function(e, t) {
          return function n(i, o) {
            try {
              var a = r[i](o),
                s = a.value
            } catch (e) {
              return void t(e)
            }
            return a.done ? void e(s) : Promise.resolve(s).then((function(e) {
              n("next", e)
            }), (function(e) {
              n("throw", e)
            }))
          }("next")
        }))
      }
    }(e().mark((function t() {
      var i;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, n.default.getFreeInfo({
              params: {
                unionId: r.unionId,
                resourceId: r.sceneryId,
                productId: r.productId,
                ticketId: r.policyId,
                travelDate: r.data.selectDate,
                useChannel: "220303",
                specialSaleScene: r.data.isSession ? "book3.5" : "",
                navBarId: r.navigationBarId
              }
            });
          case 2:
            (i = e.sent) && i.Body && i.Body.ifDispaly && 1 == i.Body.ifDispaly ? (r.setData({
              winFreeOrderInfo: i.Body
            }), !r.hasShowWinFreeOrder && r.intersectionFreeInfoFn()) : r.setData({
              winFreeOrderInfo: null,
              chooseWinFreeOrder: !1
            });
          case 4:
          case "end":
            return e.stop()
        }
      }), t, r)
    })))()
  },
  intersectionFreeInfoFn: function() {
    var e = this,
      r = 100,
      t = wx.createIntersectionObserver(),
      n = this.createSelectorQuery();
    n.select(".submit-info").boundingClientRect(), n.exec((function(e) {
      e[0] && (r = e[0].height)
    })), t.relativeToViewport({
      bottom: -r
    }).observe(".win-freeorder", (function(r) {
      r.intersectionRatio > 0 ? e.hasShowWinFreeOrder = !0 : t.disconnect()
    }))
  },
  chooseWinFreeOrder: function() {
    return this.data.selectDate ? (this.setData({
      chooseWinFreeOrder: !this.data.chooseWinFreeOrder
    }), this.calTotalPrice(), void i.EventTrack.track(100915, this.data.chooseWinFreeOrder ? "勾选" : "取消勾选")) : (this.showToast("请选择使用日期"), !1)
  },
  resolveWinFreeOrderPop: function() {
    var e = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
      r = this.winFreeOrderPopResolve;
    this.winFreeOrderPopResolve = null, r && r(e)
  },
  winFreeOrderPopAfterleave: function() {
    this.hasClickWinFreeOrderBtn || (this.setData({
      showWinFreeOrderPop: !1
    }), this.resolveWinFreeOrderPop(!0), i.EventTrack.track(100919, "侧滑返回"))
  },
  noBuyAndSubmitOrder: function() {
    this.hasClickWinFreeOrderBtn = !0, this.setData({
      showWinFreeOrderPop: !1
    }), this.resolveWinFreeOrderPop(!0), i.EventTrack.track(100919, "暂不需要")
  },
  buyAndSubmitOrder: function() {
    this.hasClickWinFreeOrderBtn = !0, this.setData({
      chooseWinFreeOrder: !0,
      showWinFreeOrderPop: !1
    }), this.calTotalPrice(), this.resolveWinFreeOrderPop(!0), i.EventTrack.track(100919, "继续支付")
  },
  openTiedSaleExplainPop: function() {
    var e = this.data.chooseWinFreeOrder || this.data.showWinFreeOrderPop ? "知道了" : "去加购";
    this.setData({
      tiedSaleExplainPopVisible: !0,
      footerBtnText: e
    }), i.EventTrack.track(this.data.showWinFreeOrderPop ? 100919 : 100915, "活动规则"), i.EventTrack.track(100916, {
      type: e
    })
  },
  onClose: function() {
    this.setData({
      tiedSaleExplainPopVisible: !1
    })
  },
  onGoBuy: function() {
    this.setData({
      tiedSaleExplainPopVisible: !1,
      chooseWinFreeOrder: !0
    }), this.calTotalPrice()
  }
};