var e = require("../../../../../../../../@babel/runtime/helpers/regeneratorRuntime");
var t = require("../../../../../../util/tool"),
  i = require("../../../../../../util/wrapConfig"),
  r = require("../../../../../../config");
Component((0, i.wrapComponentConfig)({
  properties: {
    line: {
      type: Object,
      value: {}
    },
    isTailorCase: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    hasDiscount: !1,
    lastPrice: 0,
    hasCheckedDiscount: !1,
    isObserverReady: !1
  },
  lifetimes: {
    attached: function() {
      var e = this;
      this.data.isTailorCase && (this.timeoutId = setTimeout((function() {
        e.initIntersectionObserver()
      }), 100))
    },
    detached: function() {
      this.timeoutId && (clearTimeout(this.timeoutId), this.timeoutId = null), this.intersectionObserver && (this.intersectionObserver.disconnect(), this.intersectionObserver = null)
    }
  },
  methods: {
    initIntersectionObserver: function() {
      var e = this;
      if (!this.data.isObserverReady) {
        this.intersectionObserver && (this.intersectionObserver.disconnect(), this.intersectionObserver = null);
        try {
          this.intersectionObserver = wx.createIntersectionObserver(this, {
            thresholds: [.1]
          }), this.intersectionObserver.relativeToViewport().observe(".charter-item", (function(t) {
            t.intersectionRatio > 0 && !e.data.hasCheckedDiscount && (e.setData({
              hasCheckedDiscount: !0
            }), e.getDiscount())
          })), this.setData({
            isObserverReady: !0
          })
        } catch (e) {
          console.error("创建IntersectionObserver失败:", e)
        }
      }
    },
    goDetail: function() {
      var e = this.data.line,
        i = e.IsStandard,
        r = e.CaseNo;
      return this.triggerEvent("detail", {
        caseid: r
      }), this.data.isTailorCase ? void(0, t.openUrl)("/jolly/tailor/case?caseNo=" + r) : void(i ? (0, t.openUrl)("/tourism/charterCar/detail?caseNo=" + r + "&refid=2000363317&outid=oIphpuGqz") : (0, t.openUrl)("/jolly/chartered/carcase?caseNo=" + r + "&refid=2000363317&outid=oIphpuGqz"))
    },
    getDiscount: function() {
      var i = this;
      return function(e) {
        return function() {
          var t = e.apply(this, arguments);
          return new Promise((function(e, i) {
            return function r(n, s) {
              try {
                var a = t[n](s),
                  o = a.value
              } catch (e) {
                return void i(e)
              }
              return a.done ? void e(o) : Promise.resolve(o).then((function(e) {
                r("next", e)
              }), (function(e) {
                r("throw", e)
              }))
            }("next")
          }))
        }
      }(e().mark((function n() {
        var s, a, o, c, u, l, d;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return s = i.data.line, a = wx.tcUtil.get(s, "DestinationCityIds", ""), o = {
                belong: 0,
                pageSource: 6,
                destinationId: a.split(",")[0] || "",
                amount: Number(s.EstimateFeePer || 0),
                supplierId: s.SupplierId || ""
              }, e.next = 5, (0, t.djRequest)({
                method: "POST",
                url: r.baseURL + "/vacation/webapp/tailor/discountList",
                data: o
              });
            case 5:
              c = e.sent, u = wx.tcUtil.get(c, "data[0]", {}), l = wx.tcUtil.get(u, "maxPreferentialDetail.preferentialAmount", 0) > 0, d = l ? wx.tcUtil.get(u, "maxPreferentialDetail.afterPreferentialPrice", 0) : 0, i.setData({
                hasDiscount: l,
                lastPrice: d
              });
            case 10:
            case "end":
              return e.stop()
          }
        }), n, i)
      })))()
    }
  }
}));