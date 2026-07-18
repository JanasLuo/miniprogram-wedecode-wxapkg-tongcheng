var e = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");
require("../../../../../../@babel/runtime/helpers/Arrayincludes");
var t, i = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var i = arguments[t];
      for (var a in i) Object.prototype.hasOwnProperty.call(i, a) && (e[a] = i[a])
    }
    return e
  },
  a = require("../../../common/js/math"),
  r = require("../../../common/js/date"),
  o = require("../../../common/js/config"),
  n = (t = o) && t.__esModule ? t : {
    default: t
  },
  l = require("../../../common/js/api/index"),
  s = require("../../../common/js/util"),
  c = (require("../../../../../../util/regenerator-runtime"), require("../../../../../mergeTraincommon/script/tUtil.js")),
  h = {
    0: "QT",
    5: "PP"
  };
Component({
  properties: {
    trainShowText: String,
    enableCouponCount: Number,
    trainCoupon: {
      type: Object | String,
      observer: function() {
        this.calculateTotalDiscount()
      }
    },
    flightShowText: String,
    flightCoupon: {
      type: Object | String,
      observer: function() {
        this.calculateTotalDiscount()
      }
    },
    flightCouponCount: Number,
    reduceAmount: Number,
    transferType: String,
    ffDiscount: Number,
    packageOrderForm: String,
    isCloseCoupon: Boolean,
    ifilightActiveList: {
      type: Array,
      value: [],
      observer: function(e) {
        this.setData({
          iflightActPrice: e && e.length > 0 ? e[0].discountPrice : 0,
          tiDiscountShow: e && e.length > 0 && ("TI" === this.data.transferType || "IT" == this.data.transferType)
        })
      }
    },
    passengers: {
      type: Array,
      value: [],
      observer: function(e) {
        var t = 0;
        if (e && e.length) {
          var i = this.data.tfCashBackInfo,
            a = 0,
            r = e.length,
            o = 0;
          t = 0, r && (o = e.filter((function(e) {
            return 1 == e.linkerType
          })).length, t = e.filter((function(e) {
            return 1 == e.linkerType || 1 == e.buyType || 1 == e.pType
          })).length), a = this.data.ffDiscount * o, this.data.smartFlightReducePrice && (a += this.data.smartFlightReducePrice), a % 1 != 0 && (a = Number(a.toFixed(2)));
          var n = !1,
            l = !1;
          if (i) {
            var s = i.blockTrainCoupon,
              c = i.blockMileage,
              h = i.blockCoupon;
            s && c && h && (n = !0), s && h && (l = !0)
          }
          this.setData({
            passengersLength: r,
            ffTotalDiscount: a,
            isShowCouponsModule: n || l
          }), this.getMilesBalance()
        }
        this.setData({
          ffDiscountNum: t
        })
      }
    },
    configTCMile: Object,
    tfCashBackInfo: {
      type: Object,
      value: {},
      observer: function(e) {
        var t = !1,
          i = !1;
        if (e) {
          var a = e.blockTrainCoupon,
            r = e.blockMileage,
            o = e.blockCoupon;
          a && r && o && (t = !0), a && o && (i = !0)
        }
        this.setData({
          blockByCashBack: t,
          blockCouponByCashBack: i
        })
      }
    },
    adultNum: Number,
    totalReduceAmount: Number,
    flightCouponStatus: {
      type: Boolean,
      value: !1
    },
    planInfo: Object,
    saleModel: Number,
    flightProductSystem: Number,
    packageProductType: Number,
    trueUnionFlightFlag: Boolean,
    ffDeductInfo: {
      type: Object,
      value: {},
      observer: function() {
        this.syncDeductInfo()
      }
    },
    tfDeductInfo: {
      type: Object,
      value: {},
      observer: function() {
        this.syncDeductInfo()
      }
    },
    ftButieganzhiAB: {
      type: Boolean,
      value: !1,
      observer: function() {
        this.syncDeductInfo()
      }
    },
    smartFlightReducePrice: {
      type: Number,
      value: 0
    }
  },
  data: {
    blockByCashBack: !1,
    blockCouponByCashBack: !1,
    choiceMile: 0,
    mileageSteps: [],
    choiceMilePirce: 0,
    activeType: 1,
    isShowCoupons: !0,
    totalDiscount: 0,
    passengersLength: 0,
    ffTotalDiscount: 0,
    showTCMile: !1,
    userMiles: {},
    mileageRules: {},
    milesRulesDetail: {},
    deduction: 0,
    maxUseMiles: 0,
    maxUseMilesPirce: 0,
    isNewStyle: !0,
    isShowCouponsModule: !1,
    isVoucherChecked: !1,
    isMilesChecked: !1,
    iflightActPrice: 0,
    currentDeductInfo: {}
  },
  lifetimes: {
    attached: function() {
      this.syncDeductInfo()
    }
  },
  methods: {
    syncDeductInfo: function() {
      var e = this.data,
        t = e.ffDeductInfo,
        i = e.tfDeductInfo,
        a = e.ftButieganzhiAB,
        r = {};
      t && t.deduction ? r = t : a && i && i.deduction && (r = i), this.setData({
        currentDeductInfo: r,
        type: "TF",
        deduction: r.deduction || 0
      })
    },
    trackShow: function() {
      var e = this.data,
        t = e.totalDiscount,
        i = e.ffTotalDiscount,
        a = e.choiceMilePirce,
        r = e.deduction,
        o = e.ffDiscountNum;
      c.pushEvent("book2_空空B2填写页", {
        exprice: !!(t + i + a + r * o),
        yhprice: t + i + a + r * o
      }, "超惠省模块有效曝光", "xcx_1")
    },
    openDeductableInfo: function(e) {
      var t = this.selectComponent("#deductableInfo"),
        i = this.data.milesRulesDetail,
        a = i.name,
        r = void 0 === a ? "" : a,
        o = i.desc;
      t && r && (void 0 === o ? "" : o) && t.setConfig({
        title: r,
        zIndex: 110
      }).show()
    },
    openDeductableSelect: function(e) {
      var t = this,
        i = this.selectComponent("#deductableSelect");
      i && i.setConfig({
        title: "选择要抵扣的里程数",
        zIndex: 110,
        closeTouch: !0,
        buttons: [{
          txt: "确定",
          fn: function() {
            t.milesConfirm()
          }
        }]
      }).show(), this.flightMilesData && e && "priceDetailShow" == e.from && this.getCommonEvent("hxwx-new-txy-jemx-tk-lc-click", !1, this.flightMilesData.price > 0)
    },
    milesConfirm: function() {
      var e = this.data.mileageRules,
        t = e.code,
        a = void 0 === t ? "" : t,
        r = e.proportion,
        o = void 0 === r ? 0 : r,
        n = e.proportionMileage,
        l = void 0 === n ? 0 : n,
        s = e.proportionPrice,
        c = void 0 === s ? 0 : s,
        h = {
          ruleId: a,
          milePrice: this.data.choiceMilePirce || 0,
          mileageAmount: this.data.choiceMilePirce || 0,
          mileage: this.data.choiceMile || 0,
          mileageScale: o,
          scaleMileage: l,
          scalePrice: c
        };
      this.triggerEvent("setMileData", {
        mileRules: h
      });
      var u = this.data.choiceMile;
      this.getCommonEvent("hxwx-new-txy-lc-hcpdjq-click", u > 0, u > 0), this.flightMilesData && (this.setData({
        isMilesChecked: u > 0
      }), this.triggerEvent("getFlightMaxMiles", i({}, this.flightMilesData, {
        checked: u > 0
      })))
    },
    milesChange: function(e) {
      if (!this.isNewReset) {
        var t = this.data.mileageRules,
          i = t.proportionMileage,
          a = t.proportionPrice,
          r = e && e.detail && e.detail.value && e.detail.value[0],
          o = this.data.mileageSteps,
          n = o.length && o[r || 0],
          l = Math.floor(n / i * a);
        this.setData({
          choiceMile: n,
          choiceMilePirce: l
        }), this.triggerEvent("setMilePrice", l)
      }
    },
    openVoucher: function(e) {
      var t = e.currentTarget.dataset.transporttype;
      this.triggerEvent("check", t)
    },
    couponChange: function(e) {
      this.setData({
        isShowCoupons: !this.data.isShowCoupons
      })
    },
    calculateTotalDiscount: function() {
      var e = this.data,
        t = e.flightCoupon,
        i = e.trainCoupon,
        r = e.reduceAmount,
        o = e.adultNum,
        n = 0,
        l = (0, a.multiply)(r, o);
      i && (n = (0, a.add)(n, i.price)), t && "CASH" !== t.goodsType && (n = (0, a.add)(n, t.price)), r > 0 && (n = (0, a.add)(n, l)), this.setData({
        totalDiscount: n,
        totalReduceAmount: l
      })
    },
    initFlightComPonent: function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
        t = arguments[1],
        a = arguments[2],
        r = arguments[3],
        o = arguments[4],
        n = arguments[5],
        l = this,
        u = arguments[6],
        d = arguments[7],
        g = t.filter((function(e) {
          return "F" == e.routeType || "I" == e.routeType
        })),
        f = g[0].routeType,
        p = null,
        m = this.data.transferType;
      "TI" === m ? p = u.find((function(e) {
        return 2 == e.routeNo
      })) : "IT" === m && (p = u.find((function(e) {
        return 1 == e.routeNo
      }))), p && (u = [p]);
      var C = e.map((function(e) {
          return i({}, e, {
            _ticketPrices: d(e, u, t)
          })
        })),
        y = this.getFlightQueryExtendInfo(g, C, a, r, n, u),
        v = C.map((function(e) {
          var t = e.name;
          return ["TI", "IT"].includes(l.data.transferType) && e.givenName && e.surname && (t = e.surname + "/" + e.givenName), {
            name: t,
            clientPrice: e._ticketPrices,
            birthday: e.birthday,
            certName: e.certName,
            certNo: e.certNo,
            certType: e.cardType,
            linkerType: e.buyType,
            sex: e.sex,
            age: e.age
          }
        })),
        D = {
          title: "机票优惠券",
          traceId: (0, s.uuid)(),
          source: "852",
          projectNo: "F" === f ? "FLIGHT" : "FLIGHTINT",
          flightType: 1 == g.length ? 1 : o ? 5 : 4,
          queryInfo: y,
          passengerList: v,
          serialId: a,
          flight: {}
        };
      if (2 == this.data.flightProductSystem && (D.flight = {
          products: [{
            orderSaleType: this.data.saleModel,
            productSystem: 2
          }]
        }), "I" === f) {
        var T = g[0].seating || {},
          M = T.product || {},
          b = T.adtPrice || {};
        D.flightIntOrderInfo = {
          airlineType: 1,
          depCityCode: g[0].fromCityCode,
          arrCityCode: g[g.length - 1].toCityCode,
          depDate: (g[0].depDateTimeGmt8 || "").split(" ")[0],
          returnDate: g.length > 1 ? (g[1].depDateTimeGmt8 || "").split(" ")[0] : void 0,
          routeInfo: {
            trips: g.map((function(e, t) {
              return {
                tripIndex: t,
                segments: [{
                  segId: e.flightId || "",
                  segIndex: 1,
                  flightNo: e.trafficNo,
                  opFlightNo: e.isCodeShareFlight && e.operateFlight ? e.operateFlight.flightNo : e.trafficNo,
                  carrier: e.airlineCode,
                  opCarrier: e.carrierAirlineCode,
                  shared: !!e.isCodeShareFlight,
                  depCityCode: e.fromCityCode,
                  arrCityCode: e.toCityCode,
                  depCode: e.fromStationCode,
                  arrCode: e.toStationCode,
                  depDate: e.depDateTimeGmt8,
                  arrDate: e.arrDateTimeGmt8
                }]
              }
            })),
            productInfo: {
              price: String(b.price || ""),
              totalPrice: String(b.totalPrice || ""),
              tax: String(b.tax || ""),
              productCode: M.code || "",
              suppliers: M.merchantId ? [M.merchantId] : [],
              cabinInfo: g.map((function(e) {
                return {
                  cabinClass: (e.seating || {}).cabinClass || "",
                  cabin: (e.seating || {}).cabinCode || ""
                }
              })),
              packed: !1,
              policy: M.id || ""
            }
          },
          passengerInfo: C.map((function(e) {
            var t = e.cardType,
              i = e.certNo;
            return e.flightCard && (t = e.flightCard.cardType, i = e.flightCard.cardNo), {
              type: 3 == e.buyType ? "2" : 2 == e.buyType ? 1 : 0,
              name: e.surname && e.givenName ? e.givenName + " " + e.surname : e.name,
              certType: h[t] || "QT",
              certNo: i,
              lastName: e.surname,
              firstName: e.givenName,
              age: e.age
            }
          }))
        }
      }
      this.setData({
        flightCouponParams: D
      }), "FF" === this.data.transferType && c.pushEvent("book2_空空B2填写页", {}, "B2优惠模块曝光", "book2")
    },
    getFlightQueryExtendInfo: function(e, t, a, r, o, n) {
      e.map((function(e, t) {
        e.flightAgreementType = c.shortObj(n, t + ".cabin.flightAgreementType", ""), e.fareRuleId = c.shortObj(n, t + ".cabin.fareRuleId", "");
        var i = c.shortObj(n, t + ".cabin.pin", []);
        e.pin = i.join(",") || ""
      }));
      var l = 0,
        s = ["TI", "IT"].includes(this.data.transferType);
      t.forEach((function(e) {
        return l += e._ticketPrices
      }));
      var h = function(e, t, a) {
          var r = c.shortObj(t, "seating.product", {}),
            o = {};
          if ("flights" === a) o.segmentIndex = 1;
          else if ("outer" === a) {
            var n = t.depCityCode + "-" + t.arrCityCode;
            s && t.isCodeShareFlight && e.companies.push(t.operateFlight.airlineCode), o.airLines = [n, n]
          }
          var l = i({}, e, {
            departureDate: t.depDateTimeGmt8,
            operateCarrier: [t.carrierAirlineCode],
            intlFlightType: 0,
            packageProduct: r.code,
            intlProductCode: r.code,
            policy: r.code
          });
          return i({}, e, l, o)
        },
        u = e.length,
        d = {
          userPayTotal: l,
          serialId: a,
          departureCity: e[0].fromCityCode,
          arrivalCity: 1 == u ? e[0].toCityCode : e[1].toCityCode,
          departureCode: e[0].fromStationCode,
          arrivalCode: 1 == u ? e[0].toStationCode : e[1].toStationCode,
          departureDate: e[0].fromDateTime,
          policy: e[0].flightAgreementType,
          isShare: e[0].isCodeShareFlight ? 1 : 0,
          companies: 1 == u ? [e[0].airlineCode] : [e[0].airlineCode, e[1].airlineCode],
          flightNos: 1 == u ? [e[0].trafficNo] : [e[0].trafficNo, e[1].trafficNo],
          packageProduct: e[0].pin,
          airLines: 1 == u ? [e[0].fromCityCode + "-" + e[0].toCityCode] : [e[0].fromCityCode + "-" + e[0].toCityCode, e[1].fromCityCode + "-" + e[1].toCityCode],
          flightType: 1 == u ? 0 : 1,
          cabins: 1 == u ? [e[0].seating.cabinCode] : [e[0].seating.cabinCode, e[1].seating.cabinCode],
          phoenixRuleId: e[0].fareRuleId,
          cabinType: [o.productGroupType],
          carrier: e[0].airlineCode ? [e[0].airlineCode] : null,
          operateCarrier: (e[0].operateFlight || {}).airlineCode ? [(e[0].operateFlight || {}).airlineCode] : null
        };
      return s && delete(d = h(d, e[0], "outer")).userPayTotal, (2 == u || s) && (d.flights = e.map((function(t, i) {
        var r = [t.airlineCode],
          o = [t.trafficNo];
        t.isCodeShareFlight && t.operateFlight && !s && (r.push(t.operateFlight.airlineCode), o.push(t.operateFlight.flightNo));
        var n = {
          segmentIndex: t.stageNo,
          serialId: a,
          departureCity: t.fromCityCode,
          arrivalCity: t.toCityCode,
          departureCode: t.fromStationCode,
          arrivalCode: t.toStationCode,
          departureDate: t.fromDateTime,
          policy: t.flightAgreementType,
          isShare: t.isCodeShareFlight ? 1 : 0,
          companies: r,
          flightNos: o,
          packageProduct: t.pin,
          phoenixRuleId: t.fareRuleId,
          airLines: [t.fromCityCode + "-" + t.toCityCode],
          cabins: [(t.seating || {}).cabinCode],
          cabinType: [(t.seating || {}).cabinClass],
          carrier: t.airlineCode ? [t.airlineCode] : null,
          operateCarrier: (t.operateFlight || {}).airlineCode ? [(t.operateFlight || {}).airlineCode] : null
        };
        return s && (n = h(n, e[0], "flights")), n
      }))), d
    },
    onMyEvent1: function(e) {
      ["TI", "IT"].includes(this.data.transferType) && e.detail.voucher && "VOUCHER" === e.detail.voucher.goodsType && (e.detail.voucher.goodsType = "IF_VOUCHER"), "FF" === this.data.transferType && c.pushEvent("book2_空空B2填写页", {}, "B2优惠金额变化", "book2"), this.triggerEvent("chooseCoupon", e.detail.voucher);
      var t = (e.detail.voucher || {}).price;
      this.flightVoucherData && (this.setData({
        isVoucherChecked: !!t
      }), this.triggerEvent("getFlightMaxVoucher", i({}, this.flightVoucherData, {
        checked: !!t
      })), this.getCommonEvent("hxwx-new-txy-yhmk-hcpdjq-click", t > 0, t > 0))
    },
    getMilesBalance: function() {
      var e = this,
        t = this.data,
        i = t.configTCMile;
      if ((void 0 === i ? {} : i)[t.transferType]) {
        var a = {
          requestTime: (0, r.formatDate)(new Date, "YYYY-MM-DD hh:mm:ss"),
          traceId: n.default.traceId,
          channel: "502",
          source: 0
        };
        (0, l.getMilesBalance)(a).then((function(t) {
          200 === t.code && t.data && t.data.data && (e.setData({
            userMiles: t.data.data
          }), e.getMileRules())
        }))
      } else this.setData({
        showTCMile: !1
      })
    },
    getMileRules: function() {
      var e = this;
      if (["TF", "FT", "FF"].includes(this.data.transferType)) {
        var t = this.data.planInfo.trafficInfos,
          i = this.data.userMiles.balance,
          a = void 0 === i ? 0 : i,
          o = this.data.trueUnionFlightFlag;
        if (!(0 >= a || t.length < 2)) {
          var s = t[0];
          "TF" === this.data.transferType ? (s = t[1]).airlineType = 1 : "FF" === this.data.transferType && (s.airlineType = o ? 5 : 4), s.isCodeShareFlight && (s.operateAirlineCode = s.operateFlight.airlineCode);
          var c = {
            requestTime: (0, r.formatDate)(new Date, "YYYY-MM-DD hh:mm:ss"),
            traceId: n.default.traceId,
            type: 0,
            channel: "502",
            source: 1,
            airCompany: s.airlineCode,
            operateAirCompany: s.operateAirlineCode || s.airlineCode,
            flightNo: s.trafficNo,
            departureDate: (0, r.formatDate)(s.fromDateTime || "", "YYYY-MM-DD hh:mm"),
            departure: s.fromStationCode,
            arrival: s.toStationCode,
            arrivalDate: (0, r.formatDate)(s.toDateTime || "", "YYYY-MM-DD hh:mm"),
            cabinClass: (s.seating || {}).cabinCode,
            airlineType: s.airlineType,
            flightPolicyType: "",
            productPin: this.data.packageProductType
          };
          2 == this.data.flightProductSystem && (c.specialTags = ["DYNAMIC_PACKAGE"], c.orderSaleType = this.data.saleModel), (0, l.getMilesRules)(c).then((function(t) {
            200 === t.code && t.data && t.data.mileageRules && t.data.mileageRules.length && (e.setData({
              mileageRules: t.data.mileageRules[0]
            }), e.handleMileageRules(a))
          }))
        }
      }
    },
    handleMileageRules: function(e) {
      var t = this,
        i = this.data.mileageRules,
        a = i.code,
        r = i.type,
        o = i.source,
        n = i.scope,
        l = i.minUseMileage,
        s = i.exchangeValue,
        h = i.exchangeUpperType,
        u = i.proportionMileage,
        d = i.proportionPrice,
        g = i.mileageSteps;
      if (2 === h)
        if (0 === r && 1 === o && e >= l && g.length > 0) {
          this.getMileRulesDetail(a);
          var f = s;
          if (s > e) {
            if (!(g = g.filter((function(t) {
                return e >= t
              }))).length) return;
            f = g[g.length - 1]
          }
          g = [].concat([0], g);
          var p = Math.floor(f / u * d);
          this.setData({
            mileageSteps: g,
            mileScope: n,
            showTCMile: !0,
            maxUseMiles: f,
            maxUseMilesPirce: p
          }, (function() {
            t.getFlightMaxMiles(), t.handleMilesRules()
          })), c.pushEvent("hxwx-new-txy-yhmk-tclcdx-show", {
            trafficType: this.data.transferType,
            maxDeduction: f
          })
        } else this.setData({
          showTCMile: !1
        })
    },
    getMileRulesDetail: function(e) {
      var t = this,
        i = {
          requestTime: (0, r.formatDate)(new Date, "YYYY-MM-DD hh:mm:ss"),
          traceId: n.default.traceId,
          code: e
        };
      return (0, l.getMilesRulesDetail)(i).then((function(e) {
        if (200 === e.code && e.data && e.data.mileageRule) {
          var i = e.data.mileageRule;
          t.setData({
            milesRulesDetail: i
          })
        }
      }))
    },
    canusenum: function(e) {
      var t = (e.detail || {}).canUseNum;
      this.setData({
        canUseNum: t
      }), this.flightVoucherData && (this.flightVoucherData.subTitleB = (t || 0) + "张可用", this.flightVoucherData.checked = this.data.isVoucherChecked, this.triggerEvent("getFlightMaxVoucher", this.flightVoucherData))
    },
    flightVoucherShow: function(e) {
      var t = this.selectComponent("#flightVoucher");
      t && t.toggleSheet && t.toggleSheet(null, !0), this.flightVoucherData && e && "priceDetailShow" == e.from && this.getCommonEvent("hxwx-new-txy-jemx-tk-djq-click", !1, this.flightVoucherData.price > 0)
    },
    getFlightMaxVoucher: function(e) {
      var t = e.detail.voucher || {},
        i = t.typeName,
        a = t.price,
        r = this.data || {},
        o = r.canUseNum,
        n = r.isVoucherChecked;
      if (i && a) {
        var l = "¥" + a + i;
        this.flightVoucherData = {
          typeName: i,
          price: a,
          type: "flightVoucher",
          title: l,
          subTitleA: "¥" + a + "代金券",
          subTitleB: (o || 0) + "张可用",
          subTitleC: "可再省¥" + a,
          checked: n
        }, this.getCommonEvent("hxwx-new-txy-yhmk-hcpdjq-show", !1, a > 0), this.triggerEvent("getFlightMaxVoucher", this.flightVoucherData), this.setData({
          flightVoucherTitle: l
        })
      }
    },
    getCommonEvent: function(e) {
      var t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        i = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      c.pushEvent(e, {
        trafficType: this.data.transferType,
        checked: t,
        hasReduceCoupon: i
      })
    },
    getFlightMaxMiles: function() {
      var e = this.data || {},
        t = e.maxUseMilesPirce,
        i = e.maxUseMiles,
        a = e.showTCMile,
        r = e.tfCashBackInfo,
        o = e.isShowCouponsModule,
        n = e.choiceMile;
      if (!(o || !a || r && r.blockMileage)) {
        var l = "使用" + i + "里程抵扣¥" + t;
        this.flightMilesData = {
          type: "flightMiles",
          typeName: "同程里程抵现",
          title: l,
          price: t,
          subTitleA: "可抵¥" + t,
          subTitleB: "可用" + i + "里程",
          subTitleC: "可再省¥" + t,
          checked: n > 0
        }, this.triggerEvent("getFlightMaxMiles", this.flightMilesData), this.setData({
          milesTitle: l
        }), this.getCommonEvent("hxwx-new-txy-yhmk-lc-show", !1, i > 0)
      }
    },
    handleMilesRules: function() {
      var e = this.data.mileageRules,
        t = e.code,
        i = void 0 === t ? "" : t,
        a = e.proportion,
        r = void 0 === a ? 0 : a,
        o = e.proportionMileage,
        n = void 0 === o ? 0 : o,
        l = e.proportionPrice,
        s = void 0 === l ? 0 : l,
        c = {
          ruleId: i,
          milePrice: this.data.choiceMilePirce || 0,
          mileageAmount: this.data.choiceMilePirce || 0,
          mileage: this.data.choiceMile || 0,
          mileageScale: r,
          scaleMileage: n,
          scalePrice: s
        };
      this.triggerEvent("setMileData", {
        mileRules: c
      })
    },
    toggleChecked: function(t) {
      var a = this;
      return function(e) {
        return function() {
          var t = e.apply(this, arguments);
          return new Promise((function(e, i) {
            return function a(r, o) {
              try {
                var n = t[r](o),
                  l = n.value
              } catch (e) {
                return void i(e)
              }
              return n.done ? void e(l) : Promise.resolve(l).then((function(e) {
                a("next", e)
              }), (function(e) {
                a("throw", e)
              }))
            }("next")
          }))
        }
      }(e().mark((function r() {
        var o, n, l, s, c, h, u, d, g, f, p;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (o = t.currentTarget.dataset, l = (n = o || {}).checked, s = n.type, c = n.from, h = a.data || {}, u = h.mileageSteps, d = void 0 === u ? [] : u, g = h.isVoucherChecked, f = h.isMilesChecked, a.flightVoucherData && "priceDetailShow" == c && "flightVoucher" === s && !g && a.getCommonEvent("hxwx-new-txy-jemx-tk-djq-qz-click", !1, a.flightVoucherData.price > 0), a.flightMilesData && "priceDetailShow" == c && "flightMiles" === s && !f && a.getCommonEvent("hxwx-new-txy-jemx-tk-lc-qz-click", !1, a.flightMilesData.price > 0), "flightMiles" !== s) {
                e.next = 12;
                break
              }
              return a.setData({
                isMilesChecked: !l
              }), e.next = 9, a.milesChange({
                detail: {
                  value: [l ? 0 : d.length - 1]
                }
              });
            case 9:
              return e.next = 11, a.milesConfirm();
            case 11:
              a.triggerEvent("getFlightMaxMiles", i({}, o, {
                checked: !l
              }));
            case 12:
              "flightVoucher" === s && ((p = a.selectComponent("#flightVoucher")) && p.handleMaximumCheck && (l ? p.toggleVoucherCheck({
                currentTarget: {
                  dataset: {
                    index: -1,
                    hxCheck: !0
                  }
                }
              }) : p.handleMaximumCheck(l)), a.triggerEvent("getFlightMaxVoucher", i({}, o, {
                checked: !l
              })), a.setData({
                isVoucherChecked: !l
              }));
            case 13:
            case "end":
              return e.stop()
          }
        }), r, a)
      })))()
    },
    priceDetailShow: function() {
      var e = (this.data || {}).isVoucherChecked;
      this.flightVoucherData && !e && this.getCommonEvent("hxwx-new-txy-jemx-tk-djq-qz-show", !1, this.flightVoucherData.price > 0), this.flightMilesData && !this.data.isMilesChecked && this.getCommonEvent("hxwx-new-txy-jemx-tk-lc-qz-show", !1, this.flightMilesData.price > 0)
    }
  },
  observers: {
    "reduceAmount, adultNum": function(e, t) {
      this.calculateTotalDiscount()
    }
  }
});