var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");
var t = require("../../common/js/api/index"),
  n = require("../../common/js/util"),
  r = require("../../common/js/date"),
  o = require("../../common/js/shelf");
require("../../../../../util/regenerator-runtime.js");
Component({
  properties: {
    visible: {
      type: Boolean,
      value: !1,
      observer: function(e) {
        e && (this.showVoucher(), this.handleChoosedCoupon())
      }
    },
    coupon: {
      type: Object | String
    },
    defaultCheckTrainVoucher: {
      type: Object,
      value: null
    }
  },
  data: {
    voucherList: [],
    chooseId: -1
  },
  methods: {
    addExec: function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      this.setData({
        execMapForVercherList: e
      })
    },
    handlePriceShow: function(e) {
      return e.indexOf(".") > 0 && (e = e.replace(/0+?$/, "").replace(/[.]$/, "")), Number(e)
    },
    getTrainCoupon: function(i) {
      var a = this;
      return function(e) {
        return function() {
          var t = e.apply(this, arguments);
          return new Promise((function(e, n) {
            return function r(o, i) {
              try {
                var a = t[o](i),
                  u = a.value
              } catch (e) {
                return void n(e)
              }
              return a.done ? void e(u) : Promise.resolve(u).then((function(e) {
                r("next", e)
              }), (function(e) {
                r("throw", e)
              }))
            }("next")
          }))
        }
      }(e().mark((function u() {
        var c, s, d, h, p, f, l, T, m, v, y, g, C, b, N, I, P, x, D, w;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return c = i.passengers, s = i.loginInfo, d = i.bookType, h = i.transferType, p = i.allAddValue, f = i.isT_TG, l = a.getTrainInfoByCoupon(i), T = Number(l.seating.price || 0), m = Number(l.seating.chdPrice || T / 2 || 0), v = Number(l.seating.stuPrice || T / 2 || 0), y = 0, c.forEach((function(e) {
                y += 3 == e.buyType ? v : 2 == e.buyType ? m : T
              })), g = [{
                segmentIndex: "TT" === h || "TTT" === h ? 1 : l.stageNo,
                trainType: l.routeType,
                seatType: l.seating.seatCode,
                trainNo: l.trafficNo,
                trainCode: l.trainCode,
                departureCode: l.fromStationCode,
                arrivalCode: l.toStationCode,
                departureTime: l.fromDateTime,
                arrivalTime: l.toDateTime
              }], C = {
                tripType: 0,
                recType: 14,
                userPayTotal: y,
                contactInfo: {
                  name: s.username,
                  phone: s.ownerPhone,
                  accountType: 2,
                  accountName: s.accountName
                },
                passengerInfo: c.map((function(e) {
                  return {
                    fullName: e.name,
                    gender: e.sex,
                    creditType: e.cardType,
                    creditNo: e.certNo,
                    passengerType: e.buyType || e.pType,
                    birthday: e.birthday,
                    userPay: 3 == e.buyType ? v : 2 == e.buyType ? m : T
                  }
                })),
                segmentInfo: g,
                growBusiness: [0],
                channelType: "TT" === h || "TTT" === h ? (0, o.getChannelType)(p) : void 0
              }, e.next = 11, (0, t.getTrainCoupon)({
                trainOrderInfo: C,
                projectNo: "prebook" === d || f ? "TRAINGRAB" : "TRAIN"
              });
            case 11:
              b = e.sent, N = [], (0, n.checkIsSuccess)(b) && b.data.success && (I = b.data, P = I.couponList, x = void 0 === P ? [] : P, D = I.disabledCouponList, w = void 0 === D ? [] : D, N = x.map((function(e) {
                return e.segmentIndex = l.stageNo, e.validityPeriod = (0, r.formatDate)(e.endTime), e.validityDay = (0, r.dateMinus)(e.endTime, new Date).day, e.price = a.handlePriceShow(e.price), e.minTicketPrice = a.handlePriceShow(e.minTicketPrice), e
              })), w.forEach((function(e) {
                e.segmentIndex = l.stageNo, e.validityPeriod = (0, r.formatDate)(e.endTime), e.validityDay = (0, r.dateMinus)(e.endTime, new Date).day, e.price = a.handlePriceShow(e.price), e.minTicketPrice = a.handlePriceShow(e.minTicketPrice), e.isDisabled = !0, N.push(e)
              }))), a.setData({
                voucherList: N
              }), ("TI" === h || "IT" === h) && setTimeout((function() {
                var e = (N || []).filter((function(e) {
                  return !e.isDisabled
                }));
                if (0 != e.length) {
                  var t = (e || []).sort((function(e, t) {
                    return t.price - e.price
                  }))[0];
                  t && t.voucherCode && a.setChooseCoupon(t.voucherCode)
                }
              }), 500), a.triggerEvent("inited");
            case 17:
            case "end":
              return e.stop()
          }
        }), u, a)
      })))()
    },
    getTrainInfoByCoupon: function(e) {
      var t = e.is12306Split,
        n = e.routeIndex,
        r = e.isTTAndAllSameTrain,
        o = [].concat(function(e) {
          if (Array.isArray(e)) {
            for (var t = 0, n = Array(e.length); t < e.length; t++) n[t] = e[t];
            return n
          }
          return Array.from(e)
        }(e.routes));
      if (t) {
        if (!r) return o.find((function(e) {
          return e.stageNo == n
        }));
        o = o.filter((function(e) {
          return e.stageNo == n || e.stageNo == Number(n) + 1
        }))
      }
      return o.sort((function(e, t) {
        return Number(t.seating.price) - Number(e.seating.price)
      })), o[0]
    },
    showVoucher: function() {
      var e = this,
        t = this.selectComponent("#trainVoucher");
      t && t.setConfig({
        zIndex: 100,
        exeCloseFn: !0,
        closeFn: function() {
          return e.setData({
            visible: !1
          }), !0
        }
      }).show()
    },
    hideVoucher: function() {
      var e = this,
        t = this.selectComponent("#trainVoucher");
      t && t.hide((function() {
        e.setData({
          visible: !1
        })
      }))
    },
    handleChoosedCoupon: function() {
      var e = this.data.defaultCheckTrainVoucher || this.data.coupon,
        t = -1;
      e && e.voucherCode && (t = e.voucherCode), this.setData({
        chooseId: t
      })
    },
    handleVoucherChoose: function(e) {
      var t = (e.detail || {}).value;
      this.setData({
        chooseId: t
      })
    },
    handleSubmit: function() {
      var e = this.data,
        t = e.chooseId,
        n = e.voucherList,
        r = "";
      t && -1 != t && (r = n.find((function(e) {
        return e.voucherCode == t
      }))), this.hideVoucher(), this.triggerEvent("chooseCoupon", r)
    },
    setChooseCoupon: function(e) {
      var t = this.data.voucherList,
        n = "";
      e && -1 != e && (n = t.find((function(t) {
        return t.voucherCode == e
      })), this.setData({
        chooseId: e
      })), this.triggerEvent("chooseCoupon", n)
    },
    toExec: function(e) {
      var t = ((e.currentTarget || {}).dataset || {}).coupon;
      t && this.triggerEvent("exec", t)
    }
  }
});