var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, i) {
      return function a(n, r) {
        try {
          var o = t[n](r),
            s = o.value
        } catch (e) {
          return void i(e)
        }
        return o.done ? void e(s) : Promise.resolve(s).then((function(e) {
          a("next", e)
        }), (function(e) {
          a("throw", e)
        }))
      }("next")
    }))
  }
}
var i, a = require("../../utils/index"),
  n = require("../../../../mergeTraincommon/new/script/api.js"),
  r = require("../../../../mergeTraincommon/new/script/reqService.js"),
  o = (i = r) && i.__esModule ? i : {
    default: i
  },
  s = require("../../../../mergeTraincommon/new/model/passenger/enums.js"),
  u = require("../../../../mergeTraincommon/new/script/base"),
  c = require("../../utils/enums.js"),
  l = require("../../../../mergeTraincommon/script/tUtil.js");
(0, a.createComponent)({
  properties: {
    totalPriceInfo: {
      type: Object,
      observer: function() {
        this.getMinAvailable()
      }
    }
  },
  data: {
    isHaveAdult: !1,
    isShowMileage: !1,
    isLess: c.MileageDeductSubBook.UI_MILEAGE_AVAILABLE,
    showMileText: "",
    amount: 0,
    choiceMile: 0,
    balance: 0,
    trainRule: {},
    isChecked: !1
  },
  methods: {
    _syncIsHaveAdultFromPassengers: function(e) {
      var t = this,
        i = e.some((function(e) {
          var t = e.buyType || e.pType;
          return t == s.PassTypes.adult || t == s.PassTypes.student && e.buyType == s.PassTypes.adult
        }));
      this.setData({
        isHaveAdult: i
      }, (function() {
        i || t.cancelMileage(), t._emitRowVisibility()
      }))
    },
    _emitRowVisibility: function() {
      var e = !0 === this.data.isHaveAdult && !0 === this.data.isShowMileage;
      this.triggerEvent("visibilityChange", {
        visible: e
      })
    },
    init: function(e) {
      e && (this.ticketPrice = e.trainPrice, this._passengers = e.passengers || [], this._channelInfo = e.channelInfo || {}, this._syncIsHaveAdultFromPassengers(this._passengers), this.milesQuery({
        depStationCode: e.depStationCode,
        arrStationCode: e.arrStationCode,
        startStationCode: e.startStationCode || e.depStationCode,
        endStationCode: e.endStationCode || e.arrStationCode
      }))
    },
    cancelMileage: function() {
      var e = this.data.trainRule;
      this.setData({
        isChecked: !1,
        choiceMile: 0
      }), this.triggerEvent("setMileagePrice", {
        amount: 0,
        type: (e || {}).deductType
      })
    },
    milesQuery: function(i) {
      var a = this;
      return t(e().mark((function r() {
        var s, u, l, d, p, h;
        return e().wrap((function(r) {
          for (;;) switch (r.prev = r.next) {
            case 0:
              return a._milesQueryTask && a._milesQueryTask._abort(), s = a._channelInfo, u = s.extendInfo || {}, a._milesQueryTask = o.default.cancelablePromise(function() {
                var r = t(e().mark((function t(r) {
                  var l;
                  return e().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                      case 0:
                        return e.next = 2, o.default.apiPost(n.apiList.milesQueryPost, {
                          orderType: c.MileageDeductSubBook.MILES_QUERY_ORDER_TYPE_TRAIN,
                          entranceType: u.attach12306 ? c.MileageDeductSubBook.MILES_QUERY_ENTRANCE_12306 : c.MileageDeductSubBook.MILES_QUERY_ENTRANCE_CONVENIENT,
                          channelType: s.channelType || c.MileageDeductSubBook.MILES_QUERY_CHANNEL_TYPE_DEFAULT,
                          segmentInfo: [{
                            segmentIndex: c.MileageDeductSubBook.MILES_QUERY_SEGMENT_INDEX_FIRST,
                            departureCode: i.depStationCode,
                            arrivalCode: i.arrStationCode,
                            startStationCode: i.startStationCode || i.depStationCode,
                            endStationCode: i.endStationCode || i.arrStationCode
                          }]
                        });
                      case 2:
                        l = e.sent, r(l);
                      case 4:
                      case "end":
                        return e.stop()
                    }
                  }), t, a)
                })));
                return function(e) {
                  return r.apply(this, arguments)
                }
              }()), r.next = 6, a._milesQueryTask;
            case 6:
              (l = r.sent) && l.trainRule && l.trainRule.mileageSteps ? (d = l.trainRule, p = l.balance, h = void 0 === p ? 0 : p, a.setData({
                balance: h,
                trainRule: d,
                isShowMileage: !0
              }, (function() {
                a._emitRowVisibility(), a.getMinAvailable()
              }))) : a._emitRowVisibility();
            case 8:
            case "end":
              return r.stop()
          }
        }), r, a)
      })))()
    },
    deductionMileage: function() {
      if (this.data.isLess != c.MileageDeductSubBook.UI_MILEAGE_UNAVAILABLE) {
        var e = !this.data.isChecked;
        this.triggerEvent("deductionToggleRequest", {
          becomingChecked: e
        })
      }
    },
    applyDeductionToggleAfterValidation: function(e) {
      var t = this,
        i = this.data,
        a = i.trainRule,
        n = i.amount,
        r = i.isChecked;
      a && null != a.deductType && e !== r && (this.setData({
        isChecked: e
      }, (function() {
        e ? t.triggerEvent("setMileagePrice", {
          amount: n,
          type: a.deductType
        }) : t.triggerEvent("setMileagePrice", {
          amount: 0,
          type: a.deductType
        })
      })), l.pushEvent("B15ydtk-putonglicheng-click"))
    },
    getMinAvailable: function() {
      var e = this,
        t = this.data,
        i = t.isShowMileage,
        a = t.totalPriceInfo,
        n = t.trainRule,
        r = t.balance,
        o = t.isChecked;
      if (i && a) {
        var s = a.adultTotalDiscountFare,
          u = void 0 === s ? 0 : s,
          l = a.adultSleepUpTotalDiscountFare,
          d = void 0 === l ? 0 : l,
          p = d > 0 ? d : u,
          h = n || {},
          g = h.proportion,
          E = h.minUseMileage,
          _ = h.deductType,
          T = h.mileageSteps;
        if (g && null != E) {
          var m = c.MileageDeductSubBook,
            f = o,
            M = r >= 0 && E > r,
            v = o,
            S = E / g,
            y = p > S && S > 0 && !M ? S : 0,
            C = "",
            I = 0,
            R = m.PROPORTION_DEDUCT_RESERVE_FARE,
            P = m.RICH_TEXT_AMOUNT_COLOR,
            A = m.STEP_FILTER_PRICE_EPSILON,
            b = function(e, t) {
              return "使用" + e + "里程，可抵<span style='color: " + P + "'>" + t + "元</span>"
            };
          if (y > 0)
            if (C = b(E, y), _ == m.DEDUCT_TYPE_PROPORTION) {
              C = b(I = parseInt((p - R) * g) > r ? parseInt(r / g) * g : parseInt(Math.floor(p - R) * g), I / g), this.triggerEvent("setMileagePrice", {
                amount: v ? I / g : 0,
                type: m.DEDUCT_TYPE_PROPORTION
              })
            } else {
              C = m.COPY.NO_PROMO_STEP;
              var D = this.ticketPrice - A,
                L = (T || []).filter((function(e) {
                  return Math.floor(e / g) < D
                }));
              L.length && (y = Math.floor(L[L.length - 1] / g), I = parseInt(y * g), y > 0 && (C = b(I, y)))
            }
          else C = m.COPY.NO_MILEAGE_AVAILABLE, M = !0, v = !1;
          this.setData({
            isLess: M ? m.UI_MILEAGE_UNAVAILABLE : m.UI_MILEAGE_AVAILABLE,
            amount: I > 0 ? I / g : y,
            isChecked: v,
            choiceMile: I > 0 ? I : E,
            showMileText: C
          }, (function() {
            f && !v && e.cancelMileage()
          }))
        }
      }
    },
    setCreateOrder: function(e) {
      var t = this.data,
        i = t.choiceMile,
        a = t.amount,
        n = t.trainRule;
      if (t.isChecked && i && n) {
        var r = n.deductType == c.MileageDeductSubBook.DEDUCT_TYPE_PROPORTION ? u.tEnum.OrderTag.buyMile : u.tEnum.OrderTag.normalMile;
        e.mileage = {
          amount: -a,
          mileage: i,
          ruleCode: n.code,
          spu: c.MileageDeductSubBook.ORDER_MILEAGE_SPU,
          deductType: n.deductType
        }, e.orderTags.push(r)
      }
    }
  }
});