require("../../../../../@babel/runtime/helpers/Arrayincludes");
var t = require("../../../../../@babel/runtime/helpers/typeof");

function e(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}

function i(t, e, i) {
  return e in t ? Object.defineProperty(t, e, {
    value: i,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : t[e] = i, t
}
var r = "function" == typeof Symbol && "symbol" == t(Symbol.iterator) ? function(e) {
    return t(e)
  } : function(e) {
    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : t(e)
  },
  a = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var i = arguments[e];
      for (var r in i) Object.prototype.hasOwnProperty.call(i, r) && (t[r] = i[r])
    }
    return t
  },
  n = require("../../common/js/priceDetail/index"),
  o = e(n),
  c = require("../../common/js/book2Store"),
  s = require("../../common/js/trackEvent"),
  u = require("../../common/js/util"),
  l = e(require("../../common/js/config")),
  f = require("../../../../mergeTraincommon/script/tUtil");
Component({
  properties: {
    packageProductType: String,
    trueUnionFlightFlag: Boolean,
    showAgreement: {
      type: Boolean,
      value: !1
    },
    airRules: Array,
    transferType: {
      type: String,
      observer: function(t) {
        this.setData({
          isSameType: t && t[0] === t[1]
        })
      }
    },
    btnServiceData: {
      type: Object,
      value: {},
      observer: function(t) {
        this.setData({
          doubleButton: t && t.productName
        })
      }
    },
    trafficType: String,
    bookType: String,
    routeData: {
      type: Array,
      value: []
    },
    ffDiscount: Number,
    reduceAmount: Number,
    packageOrderForm: String,
    page: String,
    passengers: {
      type: Array,
      value: [],
      observer: function(t) {
        var e = 0,
          i = 0,
          r = 0;
        t && t.length && (e = 0, i = 0, (r = t.length) && (i = t.filter((function(t) {
          return 1 == t.linkerType || 1 == t.buyType || 1 == t.pType
        })).length), e = (this.data.ffDiscount + this.data.reduceAmount) * i, this.data.smartFlightReducePrice && (e += this.data.smartFlightReducePrice), i = i), this.setData({
          passengersLength: r,
          ffTotalDiscount: e,
          ffDiscountNum: i
        })
      }
    },
    restMin: {
      type: Number,
      value: 0
    },
    ffbook2OrderAB: {
      type: String,
      value: "A"
    },
    numberOfTickets: {
      type: String,
      value: ""
    },
    priceTips: {
      type: String,
      value: ""
    },
    tfCashBackInfo: {
      type: Object
    },
    allAddValue: {
      type: Array,
      value: []
    },
    showIncreaseData: {
      type: Array,
      value: []
    },
    combinationSeats: {
      type: Array,
      value: []
    },
    tempSerialId: {
      type: String,
      value: ""
    },
    childBabyCount: {
      type: Object,
      value: {}
    },
    avgTicketPrice: {
      type: Number,
      value: 0
    },
    isMultiSameTrain: {
      type: Boolean,
      value: !1
    },
    tempInfos: {
      type: Array,
      value: []
    },
    showFFTotalPrice: {
      type: Boolean,
      value: !1
    },
    airlineCodeConfig: {
      type: Object,
      value: {}
    },
    caMustread: {
      type: Boolean,
      value: !1
    },
    ffDeductInfo: {
      type: Object,
      value: {}
    },
    tfDeductInfo: {
      type: Object,
      value: {}
    },
    flightMilesData: {
      type: Object,
      value: {},
      observer: function(t) {
        t && t.price && this.setData({
          flightMilesPrice: t.checked ? 0 : t.price
        })
      }
    },
    flightVoucherData: {
      type: Object,
      value: {},
      observer: function(t) {
        t && t.price && this.setData({
          flightVoucherPrice: t.checked ? 0 : t.price
        })
      }
    },
    flightHeaderConfig: {
      type: Object,
      value: {}
    },
    smartFlightReducePrice: {
      type: Number,
      value: 0
    },
    multiFlag: Boolean,
    hasDBMonthCardFlag: {
      type: Boolean,
      value: !1
    },
    isPriceNormalization: {
      type: Boolean,
      value: !1
    },
    guideDiscoutPlan: {
      type: Object,
      value: {}
    },
    priceNormalizeConf: {
      type: Object,
      value: {}
    },
    isT_TG: Boolean,
    isHxYuYue: Boolean,
    b2jiageAB: {
      type: String,
      value: "Z"
    },
    routes: {
      type: Array,
      value: []
    },
    channelCode: {
      type: String,
      value: ""
    },
    isTikcetPirceEqual1: {
      type: Boolean,
      value: !1
    },
    wXxieyi: Boolean,
    wXxieyiAB: String,
    activityAdHeadUrl: {
      type: String,
      value: ""
    },
    ffB2priceStyle: {
      type: String,
      value: "",
      observer: function(t) {
        var e = {
            oilAndOtherPriceAB: !1,
            ffNewPriceDetailAB: !1
          },
          i = {
            A: [1, 1],
            B: [0, 1],
            C: [1, 0]
          };
        t && i[t] && (e.oilAndOtherPriceAB = !!i[t][0], e.ffNewPriceDetailAB = !!i[t][1]), this.setData(e)
      }
    }
  },
  data: {
    isShowDetail: !1,
    isSameType: !1,
    totalPrice: 0,
    displayTotalPrice: 0,
    discountPrice: 0,
    priceData: [],
    newTicketPirce: {
      baseTitcketPrice: 0,
      baseOriginalPrice: 0,
      otherPrice: 0
    },
    doubleButton: !1,
    discounts: [],
    flightDiscounts: [],
    routePriceData: [],
    monthCard: null,
    passengersLength: 0,
    ffTotalDiscount: 0,
    ffDiscountNum: 0,
    ffReducePrice: 0,
    ttbookPirceAbTestBoolean: !1,
    hasSeniorPredictTip: !1,
    isShowDiscountTips: !1,
    flightVoucherPrice: 0,
    flightMilesPrice: 0,
    oilAndOtherPriceAB: !1,
    ffNewPriceDetailAB: !1
  },
  methods: {
    getPriceTip: function(t) {
      if (t && t.length) {
        var e = "";
        t.some((function(t) {
          return t.data && t.data.length && t.data.some((function(t) {
            return t.showSleeperTip && "T" === t.routeType
          }))
        })) && (e = "卧铺暂收下铺价格");
        var i = t.some((function(t) {
            return t.data && t.data.length && t.data.some((function(t) {
              return 2 == t.pType && "T" === t.routeType && !t.isPredictChdPrice
            }))
          })),
          r = t.some((function(t) {
            return t.data && t.data.length && t.data.some((function(t) {
              return 3 == t.pType && "T" === t.routeType
            }))
          })),
          a = t.some((function(t) {
            return t.data && t.data.length && t.data.some((function(t) {
              return 4 == t.pType && "T" === t.routeType && !t.displayDeduct
            }))
          })),
          n = [];
        i && n.push("儿童票"), r && n.push("学生票"), a && n.push("残军票"), n.length && (e = e + (e ? "，" : "") + n.join("、") + "暂收成人票价格"), e && (e += "，如有差价出票成功后退还");
        var o = t.some((function(t) {
            return t.data && t.data.length && t.data.some((function(t) {
              return 2 == t.pType && "T" === t.routeType && t.isPredictChdPrice
            }))
          })),
          c = t.some((function(t) {
            return t.data && t.data.length && t.data.some((function(t) {
              return "T" === t.routeType && !!t.displayDeduct
            }))
          }));
        o && (e = e + (e ? "；" : "") + "儿童票暂收预估优惠价，实际以占座成功后价格为准"), c && (e = e + (e ? "；" : "") + "长者票暂收预估优惠价，实际以占座成功后价格为准"), this.setData({
          newPriceTip: e,
          hasPredictChdTip: o,
          hasSeniorPredictTip: c
        })
      }
    },
    setPriceDetail: function() {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        e = arguments[1],
        i = (0, o.default)(t) || {};
      if (this.getPriceTip(i.priceData), this.setData({
          ttbookPirceAbTestBoolean: !0
        }), this.data.ffTotalDiscount > 0) {
        var r = this.data.ffTotalDiscount,
          c = this.data.ffDiscountNum,
          s = this.data.ffDiscount + this.data.reduceAmount;
        s += this.data.smartFlightReducePrice ? this.data.smartFlightReducePrice : 0, i.discountPrice = i.discountPrice + r, i.totalPrice = i.totalPrice - r, i.totalPrice < 0 && (i.totalPrice = 0), i.flightDiscounts = i.flightDiscounts || [], i.flightDiscounts.unshift({
          title: "下单立减",
          price: s,
          total: r,
          num: c,
          type: "ffOrderDiscount",
          showNum: !this.data.smartFlightReducePrice
        })
      }
      var u = this.data.ffDeductInfo || {},
        l = u.deduction,
        f = this.data.tfDeductInfo || {},
        h = f.deduction;
      if (l && (i.discountPrice += l * (this.data.ffDiscountNum || 0)), h && (i.discountPrice += h * (this.data.ffDiscountNum || 0)), i.hasFlightVoucher = !1, i.hasFlightMiles = !1, i.flightDiscounts && i.flightDiscounts.length && (i.hasFlightVoucher = i.flightDiscounts.some((function(t) {
          return "flightVoucher" === t.type
        }))), i.discounts && i.discounts.length && (i.hasFlightMiles = i.discounts.some((function(t) {
          return "flightMiles" === t.type
        }))), i.discountPrice) {
        var d = Number(i.discountPrice) || 0,
          p = d % 1;
        0 !== p && (i.discountPrice = d.toFixed(2))
      }
      if ("FF" === this.data.transferType && (i = this.handleTicketPrice(i)), this.data.showFFTotalPrice && "FF" === this.data.transferType && this.getFFConnectDetail(i), this.data.isT_TG && (i.priceData = i.priceData.map((function(t) {
          return a({}, t, {
            data: t.data.filter((function(t) {
              return t.price > 0
            }))
          })
        }))), this.setData(i), "FF" === this.data.transferType && this.pushFFPriceRefreshEvent("b2底部价格加载/刷新"), e && e(i), this.data.isPriceNormalization) {
        var g = (0, n.computeNormalizePrice)(i);
        this.setData({
          normaliedPriceDetail: g
        })
      }
      this.handleSavePriceSnapShot(i)
    },
    handleTicketPrice: function() {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        e = t.priceData || [],
        i = t.discountPrice || 0,
        r = t.routePriceData || [];
      if (e.length) {
        var a = 0,
          n = 0,
          o = 0;
        t.priceData.forEach((function(t) {
          t.data && t.data.length && t.data.forEach((function(t) {
            1 === t.type ? (t.detail || []).forEach((function(t) {
              var e = t.price * t.count;
              t.title.indexOf("价格") > -1 || t.title.indexOf("票价") > -1 ? (n += e, t.FFdeductInfo && t.FFdeductInfo.deduction && (n += t.FFdeductInfo.deduction * t.count)) : o += e
            })) : o += t.price * t.count
          }))
        })), r.forEach((function(t) {
          o += t.price * t.count
        })), a = n - i, this.setData({
          newTicketPirce: {
            baseTitcketPrice: a,
            baseOriginalPrice: n,
            otherPrice: o,
            hasDiscount: i > 0
          }
        })
      }
      return t
    },
    handleShelfChoose: function(t) {
      var e = t.currentTarget.dataset,
        i = e.index,
        r = e.item;
      this.triggerEvent("cancelChoose", {
        index: i,
        item: r
      })
    },
    hidePriceDetail: function() {
      var t = this,
        e = this.data,
        i = e.isShowDetail,
        r = e.page,
        a = this.selectComponent("#priceDetail");
      return i ? (a.hide((function() {
        t.setData({
          isShowDetail: !1
        })
      })), void this.trackNewEvent("book2_5" === r ? "hxwx-productpage-transactiondetails-cancel" : "hxwx-txy-transactiondetails-cancel")) : void 0
    },
    showPriceDetail: function() {
      var t = this,
        e = this.data,
        i = e.isShowDetail,
        r = e.totalPrice,
        a = (e.trafficType, e.tfCashBackInfo, e.discountPrice, e.page),
        n = e.routes;
      if (0 !== r) {
        var o = this.selectComponent("#priceDetail");
        if (i) return o.hide((function() {
          t.setData({
            isShowDetail: !1
          })
        })), void this.trackNewEvent("book2_5" === a ? "hxwx-productpage-transactiondetails-cancel" : "hxwx-txy-transactiondetails-cancel");
        this.trackNewEvent("book2_5" === a ? "hxwx-productpage-transactiondetails-click" : "hxwx-txy-transactiondetails-click"), this.setData({
          isShowDetail: !0
        }), this.pushFFPriceDetailShowEvent();
        var s = {
            boxStyle: "z-index: 90;max-height: 80vh !important;",
            title: "金额明细",
            zIndex: 90,
            exeCloseFn: !0,
            closeFn: function() {
              return t.setData({
                isShowDetail: !1
              }), !0
            }
          },
          h = this.data.transferType;
        if (("FF" == h || "FT" == h || "TF" == h) && (s = {
            zIndex: 90,
            boxStyle: "z-index: 90;background-color: transparent;max-height: calc(90vh - 64px); background: linear-gradient(to bottom, transparent 0, transparent 60rpx, #eff1f4 60rpx, #eff1f4 100%);",
            showTouchBar: !1,
            showCloseBtn: !0,
            exeCloseFn: !0,
            closeFn: function() {
              return t.setData({
                isShowDetail: !1
              }), !0
            }
          }, "FF" == h)) {
          var d = (0, c.getB2GlobalData)("book2Options");
          f.pushEvent("book2_空空B2填写页", {
            dcity: n[0].fromCity || "",
            acity: n[1].toCity || "",
            zzcity: n[0].toCity || "",
            flytime: Number((0, u.timeDiff)(n[0].fromDateTime, n[1].toDateTime)),
            zztime: (0, u.intMToHM)((0, u.timeDiff)(n[0].toDateTime, n[1].fromDateTime)),
            fnumber: n[0].trafficNo || "",
            snumber: n[1].trafficNo || "",
            ftime: n[0].fromDateTime || "",
            rtime: n[1].toDateTime || "",
            traceid: l.default.traceId,
            trumber: d && d.tempSerialId || "",
            trafficsource: d && "2" == d.isFromFlight,
            label: d && d.label || "",
            producttype: this.data.packageProductType || "",
            airtype: this.data.trueUnionFlightFlag ? "真联程" : "假联程"
          }, "金额明细点击", "xcx_1")
        }
        o && o.setConfig(s).show(), this.triggerEvent("priceDetailShow")
      }
    },
    checkAgreement: function() {
      var t = this.selectComponent("#agreement");
      return t && t.checkWhetherSelected()
    },
    nextStep: function(t) {
      this.hidePriceDetail(), this.triggerEvent("next")
    },
    submit: function(t) {
      var e = this.data,
        i = e.ffbook2OrderAB,
        r = e.transferType,
        a = e.isPriceNormalization,
        n = (e.b2jiageAB, e.wXxieyi),
        o = t.currentTarget && t.currentTarget.dataset && t.currentTarget.dataset.type;
      "FF" === r ? (this.pushFFPriceRefreshEvent("点击提交订单"), this.hidePriceDetail(), "C" === i ? this.triggerEvent("next", o || t.type) : "D" === i || "E" === i || "F" === i ? this.triggerEvent("recommand", o || t.type) : this.triggerEvent("submit", o || t.type)) : a && n && "book2_5" !== this.data.page ? this.triggerEvent("next", o || t.type) : this.triggerEvent("submit", o || t.type)
    },
    checkDescription: function(t) {
      var e = t.currentTarget.dataset.item;
      this.triggerEvent("checkDesc", e)
    },
    checkTFdeductInfo: function(t) {
      var e = t.currentTarget.dataset.item;
      this.triggerEvent("checkTFdeductInfo", e)
    },
    getFFConnectDetail: function() {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        e = t.priceData || [],
        i = e.length,
        r = t.routePriceData || [],
        n = t.discounts || [],
        o = t.flightDiscounts || [],
        c = this.data,
        s = (c.ffDeductInfo, c.routes),
        u = s && s.length || 0,
        l = [],
        f = [],
        h = [],
        d = n.map((function(t) {
          return {
            title: t.title,
            price: t.total || t.price * t.count,
            type: t.type
          }
        })),
        p = o.map((function(t) {
          return {
            title: t.title,
            price: t.total || t.price * t.count,
            type: t.type
          }
        })),
        g = function() {
          for (var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [], e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [], i = function(i) {
              var r = t[i],
                a = e.find((function(t) {
                  return t.title === r.title
                }));
              return a ? void(r.price = (r.price || 0) + (a.price || 0)) : (t.push({
                title: a.title,
                count: a.count,
                price: a.price || 0
              }), "continue")
            }, r = 0; r < t.length; r++) i(r)
        },
        m = function(t, e, r, n) {
          t.forEach((function(t) {
            var o = e.find((function(e) {
                return e.item.skuCode === t.item.skuCode
              })),
              c = !n && t.item,
              s = c && t.item.routeIndex || 1,
              u = s && "(第" + s + "程)" + (t.item.productName || t.item.categoryName);
            return o ? (o.price = (o.price || 0) + (t.price || 0), !n && o.useRouteIndex.indexOf(r) < 0 && o.useRouteIndex.push(r), o.isAllRoute = n || i && o.useRouteIndex.length === i, void(c && o.isAllRoute && (o.title = t.item.productName || t.item.categoryName))) : void e.push(a({}, t, {
              item: a({}, t.item || {}, {
                checked: !0
              }),
              title: c && u ? u : t.title,
              useRouteIndex: n ? [] : [r],
              isAllRoute: n,
              isMultiRoute: n
            }))
          }))
        },
        y = r.filter((function(t) {
          return t.item && "9011" === t.item.categoryType
        })),
        v = r.filter((function(t) {
          return t.item && "9011" !== t.item.categoryType
        }));
      m(y, h, null, !0), m(v, f, null, !0), e.forEach((function(t, e) {
        var i = t.data || [],
          r = i.filter((function(t) {
            return 1 === t.type
          })),
          n = i.filter((function(t) {
            return 1 !== t.type && t.item && "9011" === t.item.categoryType
          })),
          o = i.filter((function(t) {
            return 1 !== t.type && t.item && "9011" !== t.item.categoryType
          }));
        m(n, h, e + 1, !1), m(o, f, e + 1, !1), r.forEach((function(t) {
          var e = l.find((function(e) {
            return e.pType === t.pType
          }));
          return e ? (e.price = (e.price || 0) + (t.price || 0), void g(e.detail, t.detail)) : void l.push(a({}, t))
        }))
      }));
      var T = {
        priceItems: l,
        addValues: f,
        allIns: h,
        discounts: d,
        flightDiscounts: p,
        rLength: u
      };
      this.setData({
        ffConnectPriceDetail: T
      })
    },
    handleFlightAgreement: function(t) {
      try {
        var e = this.selectComponent("#refundChangeRules");
        e && e.init()
      } catch (t) {}
    },
    handleRulsLoaded: function(t) {
      try {
        var e = t.detail || {},
          i = e.refundRules,
          r = e.agreementData;
        this.setData({
          refundRules: i,
          agreementData: r
        })
      } catch (t) {}
    },
    handleCheckContent: function(t) {
      var e = (t.detail || {}).item,
        i = this.selectComponent("#agreement"),
        r = {
          currentTarget: {
            dataset: {
              item: e
            }
          }
        };
      i && i.handleCheckContent(r)
    },
    handleNewFlightAgreeNext: function() {
      this.setData({
        caAgreement: !0
      }), this.submit({})
    },
    showDiscountTips: function() {
      var t = this;
      this.setData({
        isShowDiscountTips: !0
      }), this.timeInternal && clearTimeout(this.timeInternal), this.timeInternal = setTimeout((function() {
        t.setData({
          isShowDiscountTips: !1
        })
      }), 2e3)
    },
    showflightCouponPop: function(t) {
      var e = t.currentTarget.dataset.type;
      ["flightVoucher", "flightMiles"].includes(e) && (this.hidePriceDetail(), "flightVoucher" === e && this.triggerEvent("flightVoucherShow"), "flightMiles" === e && this.triggerEvent("flightMilesShow"))
    },
    toggleChecked: function(t) {
      var e = (t.currentTarget.dataset || {}).data;
      this.triggerEvent("toggleChecked", {
        data: e
      })
    },
    scrollToCoupon: function() {
      "FF" === this.data.transferType && f.pushEvent("book2_空空B2填写页", {}, "超惠省标签点击", "book2"), this.triggerEvent("scrollToCoupon")
    },
    guideToDiscout: function() {
      var t = this.data.page;
      this.triggerEvent("guideToDiscout", {
        page: t
      })
    },
    trackNewEvent: function(t) {
      try {
        var e = this.data.transferType;
        if ("TT" !== e && "TTT" !== e) return;
        var i = this.data.routes || [],
          r = {
            firstSeat: i[0] && i[0].seating || null,
            secondSeat: i[1] && i[1].seating || null,
            thirdSeat: i[2] && i[2].seating || null
          },
          a = (0, s.getSegmentType)(i, r),
          n = {
            tripSegments: i.map((function(t, e) {
              return {
                arrStationCode: t.toStationCode,
                arrStationName: t.toStation,
                arrTime: t.toDateTime,
                trainNo: t.trafficNo,
                depStationCode: t.fromStationCode,
                depStationName: t.fromStation,
                depTime: t.fromDateTime,
                seatinfo: t.seating.seatName + "-" + t.seating.price + "-" + t.seating.seats,
                trainType: t.trainClass,
                segmentIndex: e + 1
              }
            })),
            segmentType: a,
            channelCode: this.data.channelCode
          };
        f.pushEvent(t, n)
      } catch (t) {}
    },
    getCabinEventData: function() {
      var t = this.data.tempInfos,
        e = {};
      return (t || []).forEach((function(t, r) {
        var n, o = t.cabin,
          c = o.clientManPrice,
          s = o.clientChildPrice,
          u = o.clientBabyPrice,
          l = o.airPortTax,
          f = o.childAirPortTax,
          h = o.infantAirPortTax,
          d = o.airOilTax,
          p = o.childAirOilTax,
          g = o.infantAirOilTax,
          m = 0 === r ? "f" : "s",
          y = (i(n = {}, m + "tprice", {
            clientManPrice: c,
            clientChildPrice: s,
            clientBabyPrice: u
          }), i(n, m + "price", {
            airPortTax: l,
            childAirPortTax: f,
            infantAirPortTax: h
          }), i(n, m + "sprice", {
            airOilTax: d,
            childAirOilTax: p,
            infantAirOilTax: g
          }), n);
        e = a({}, e, y)
      })), e
    },
    pushFFPriceRefreshEvent: function(t) {
      var e = this.data,
        i = e.transferType,
        r = e.passengers,
        n = e.totalPrice,
        o = e.routes,
        s = e.tempInfos,
        h = (0, c.getB2GlobalData)("book2Options");
      if ("FF" === i && r && 0 !== r.length) {
        var d = this.getCabinEventData(),
          p = {},
          g = [],
          m = s.map((function(t, e) {
            return wx.tcUtil.get(t, "extend.flightInfo")
          }));
        if (p = a({
            allprice: n
          }, p, d, {
            passenger: function() {
              var t = [0, 0, 0];
              return r.forEach((function(e, i) {
                var r = e.linkerType || e.pType || 1;
                t[Number(r) - 1] += 1, g.push(e.linkerName)
              })), "[" + t[0] + "成人," + t[1] + "儿童," + t[2] + "婴儿]"
            }(),
            pinfomationr: g
          }), o && 2 === o.length) {
          var y = function(t) {
            return [(t = t || {}).startPortName + t.startPortTerminal + "-" + t.endPortName + t.endPortTerminal, t.flyOffTime, t.arrivalTime, t.flightNo, t.startPortCode + "-" + t.endPortCode]
          };
          p = a({}, p, {
            dcity: o[0].fromCity || "",
            acity: o[1].toCity || "",
            zzcity: o[0].toCity || "",
            flytime: Number((0, u.timeDiff)(o[0].fromDateTime, o[1].toDateTime)),
            zztime: (0, u.intMToHM)((0, u.timeDiff)(o[0].toDateTime, o[1].fromDateTime)),
            firstflight: y(m[0]),
            secondflight: y(m[1]),
            traceid: l.default.traceId,
            trumber: h && h.tempSerialId || ""
          })
        }
        "点击提交订单" == t && s && s.length > 1 && (p = a({}, p, {
          producttype: this.data.packageProductType || "",
          airtype: this.data.trueUnionFlightFlag ? "真联程" : "假联程",
          label: h && h.label || "",
          traceid: l.default.traceId,
          trumber: h && h.tempSerialId || "",
          trafficsource: h && "2" == h.isFromFlight
        }), (0, c.setB2GlobalData)("book2Options-submitOrder-trackEvent", p)), f.pushEvent("book2_空空B2填写页", p, t, "xcx_1")
      }
    },
    pushFFPriceDetailShowEvent: function() {
      var t = this.data,
        e = t.transferType,
        i = t.routePriceData,
        r = (0, c.getB2GlobalData)("book2Options");
      if ("FF" === e) {
        var n = {
            traceid: l.default.traceId,
            trumber: r && r.tempSerialId || "",
            trafficsource: r && "2" == r.isFromFlight,
            label: r && r.label || "",
            producttype: this.data.packageProductType || "",
            airtype: this.data.trueUnionFlightFlag ? "真联程" : "假联程"
          },
          o = this.getCabinEventData();
        n = a({}, n, o), (i || []).forEach((function(t, e) {
          var i = t.title,
            r = t.count,
            a = t.price;
          0 === e && (n.giftpack = []), n.giftpack.push(i + ":" + a + "^" + r)
        })), f.pushEvent("book2_空空B2填写页", n, "金额明细浮层曝光", "xcx_1")
      }
    },
    handleSavePriceSnapShot: function(t) {
      try {
        if ("FF" !== this.data.transferType) return;
        if (!t) return;
        var e = function(t) {
            return t && "object" === (void 0 === t ? "undefined" : r(t)) ? {
              labelPrefix: t.labelPrefix,
              deduction: t.deduction
            } : void 0
          },
          i = function() {
            var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            return {
              title: t.title,
              price: t.price,
              count: t.count,
              FFdeductInfo: e(t.FFdeductInfo)
            }
          },
          a = function() {
            var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            return {
              title: t.title,
              price: t.price,
              count: t.count
            }
          },
          n = function() {
            var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            return {
              outName: t.outName
            }
          },
          o = function(t) {
            if (t && "object" === (void 0 === t ? "undefined" : r(t))) {
              var e = function t(e) {
                  if (!e || "object" !== (void 0 === e ? "undefined" : r(e))) return e;
                  if (Array.isArray(e)) return e.map((function(e) {
                    return t(e)
                  }));
                  var i = {};
                  return Object.keys(e).forEach((function(r) {
                    "TFdeductInfo" !== r && (i[r] = t(e[r]))
                  })), i
                }(t),
                i = {
                  title: e.title,
                  subTitle: e.subTitle,
                  content: e.content,
                  desc: e.desc,
                  tips: e.tips,
                  type: e.type,
                  price: e.price,
                  count: e.count
                },
                a = {};
              return Object.keys(i).forEach((function(t) {
                var e = i[t];
                null != e && "" !== e && (a[t] = e)
              })), a
            }
          },
          s = function() {
            var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            return {
              type: t.type,
              pType: t.pType,
              routeType: t.routeType,
              price: t.price,
              count: t.count,
              title: t.title,
              seats: t.seats,
              isPredictChdPrice: t.isPredictChdPrice,
              tips: t.tips,
              detail: Array.isArray(t.detail) ? t.detail.map((function(t) {
                return i(t)
              })) : [],
              otherDetail: Array.isArray(t.otherDetail) ? t.otherDetail.map((function(t) {
                return a(t)
              })) : [],
              shortTit: t.shortTit,
              fAdult: t.fAdult,
              isCanChoose: t.isCanChoose,
              selected: t.selected,
              reduce: t.reduce,
              isShowTip: t.isShowTip,
              item: o(t.item),
              displayDeduct: t.displayDeduct,
              realPrice: t.realPrice,
              subSkuInfos: Array.isArray(t.subSkuInfos) ? t.subSkuInfos.map((function(t) {
                return n(t)
              })) : []
            }
          },
          u = function() {
            var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            return {
              type: t.type,
              typeName: t.typeName,
              price: t.price,
              subTitleA: t.subTitleA
            }
          },
          l = {
            priceData: Array.isArray(t.priceData) ? t.priceData.map((function(t) {
              return function() {
                var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                return {
                  title: t.title,
                  hasChild: t.hasChild,
                  isSingleProduct: t.isSingleProduct,
                  routeText: t.routeText,
                  routeShortText: t.routeShortText,
                  routeIndex: t.routeIndex,
                  data: Array.isArray(t.data) ? t.data.map((function(t) {
                    return s(t)
                  })) : []
                }
              }(t)
            })) : [],
            routePriceData: Array.isArray(t.routePriceData) ? t.routePriceData.map((function(t) {
              return function() {
                var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                return {
                  isCanChoose: t.isCanChoose,
                  selected: t.selected,
                  reduce: t.reduce,
                  title: t.title,
                  isShowTip: t.isShowTip,
                  displayDeduct: t.displayDeduct,
                  realPrice: t.realPrice,
                  price: t.price,
                  count: t.count
                }
              }(t)
            })) : [],
            flightDiscounts: Array.isArray(t.flightDiscounts) ? t.flightDiscounts.map((function(t) {
              return function() {
                var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                return {
                  title: t.title,
                  price: t.price,
                  type: t.type,
                  total: t.total,
                  showNum: t.showNum,
                  num: t.num,
                  count: t.count
                }
              }(t)
            })) : [],
            flightVoucherData: u(this.data.flightVoucherData || {}),
            flightMilesData: u(this.data.flightMilesData || {}),
            showFFTotalPrice: this.data.showFFTotalPrice,
            ffDiscountNum: this.data.ffDiscountNum,
            totalPrice: t.totalPrice,
            displayTotalPrice: t.displayTotalPrice,
            ffDeductInfo: t.ffDeductInfo,
            discountPrice: t.discountPrice
          },
          f = (this.data || {}).routes,
          h = void 0 === f ? [] : f,
          d = h[0] || {},
          p = h.length ? h[h.length - 1] : {},
          g = d.fromCity || "",
          m = p.toCity || "",
          y = wx.tcDate().format("YYYY-MM-DD HH:mm:ss");
        (0, c.setB2GlobalData)("hx-ff-snapshot-data-price", {
          dcity: g,
          acity: m,
          timestamp: y,
          price: JSON.parse(JSON.stringify(l))
        })
      } catch (t) {}
    },
    handleSaveTggTrackSnapshot: function() {
      try {
        if ("FF" !== this.data.transferType) return;
        var t = (this.data || {}).routes,
          e = void 0 === t ? [] : t,
          i = this.data.refundRules;
        if (!i) return;
        var r = e[0] || {},
          n = e.length ? e[e.length - 1] : {},
          o = r.fromCity || "",
          s = n.toCity || "",
          u = wx.tcDate().format("YYYY-MM-DD HH:mm:ss"),
          l = function(t) {
            var e = t || {},
              i = e.products || {},
              r = e.cls || {},
              n = function(t) {
                var e = t || {};
                return {
                  line: e.line || "",
                  merchantLogoFromIATA: e.merchantLogoFromIATA || "",
                  merchantNameFromIATA: e.merchantNameFromIATA || "",
                  iata: e.iata || ""
                }
              },
              o = a({}, i);
            if (i.supplierInfo) {
              var c = i.supplierInfo || {};
              o.supplierInfo = {
                firstTrip: n(c.firstTrip),
                secondTrip: n(c.secondTrip)
              }
            }
            var s = function(t) {
                var e = t || {};
                return {
                  pt: e.pt,
                  tsps: Array.isArray(e.tsps) ? e.tsps.map((function(t) {
                    return {
                      btpt: (t || {}).btpt
                    }
                  })) : []
                }
              },
              u = function(t) {
                var e = t || {};
                return {
                  long: e.long,
                  width: e.width,
                  height: e.height
                }
              },
              l = function(t) {
                var e = t || {};
                return {
                  pt: e.pt,
                  b: e.b,
                  cin: e.cin,
                  cis: e.cis,
                  checkInSizeInfo: u(e.checkInSizeInfo),
                  hb: e.hb,
                  hn: e.hn,
                  hs: e.hs,
                  handSizeInfo: u(e.handSizeInfo),
                  itw: e.itw,
                  bfr: e.bfr
                }
              },
              f = function(t) {
                var e = t || {},
                  i = e.selfDefinedTGQRule || {};
                return {
                  startCity: e.startCity,
                  endCity: e.endCity,
                  passengerType: e.passengerType,
                  segmentType: e.segmentType,
                  suitableForPassengers: e.suitableForPassengers,
                  selfDefinedTGQRule: e.selfDefinedTGQRule ? {
                    changeDateRule: i.changeDateRule,
                    ticketRefundRule: i.ticketRefundRule
                  } : void 0,
                  mergedType: e.mergedType,
                  combs: Array.isArray(e.combs) ? e.combs.map((function(t) {
                    return function(t) {
                      var e = t || {};
                      return {
                        itemCode: e.itemCode,
                        itemName: e.itemName,
                        periods: Array.isArray(e.periods) ? e.periods.map((function(t) {
                          return function(t) {
                            var e = t || {};
                            return {
                              timeRange: e.timeRange,
                              expired: e.expired,
                              inInterval: e.inInterval,
                              feeDesc: e.feeDesc,
                              refundDesc: e.refundDesc,
                              endorseDesc: e.endorseDesc
                            }
                          }(t)
                        })) : []
                      }
                    }(t)
                  })) : []
                }
              };
            return {
              products: o,
              baggageRules: e.baggageRules && Array.isArray(e.baggageRules) ? e.baggageRules.map((function(t) {
                return function(t) {
                  var e = t || {};
                  return {
                    isn: e.isn,
                    tsn: e.tsn,
                    bis: Array.isArray(e.bis) ? e.bis.map((function(t) {
                      return l(t)
                    })) : []
                  }
                }(t)
              })) : [],
              combRules: Array.isArray(e.combRules) ? e.combRules.map((function(t) {
                return function(t) {
                  var e = t || {};
                  return {
                    index: e.index,
                    DataList: Array.isArray(e.DataList) ? e.DataList.map((function(t) {
                      return f(t)
                    })) : []
                  }
                }(t)
              })) : [],
              cityLines: e.cityLines || [],
              segmentType: e.segmentType || 0,
              cls: e.cls ? function(t) {
                var e = t || {};
                return {
                  bps: Array.isArray(e.bps) ? e.bps.map((function(t) {
                    return s(t)
                  })) : [],
                  ehps: Array.isArray(e.ehps) ? e.ehps.map((function(t) {
                    return s(t)
                  })) : [],
                  eps: Array.isArray(e.eps) ? e.eps.map((function(t) {
                    return s(t)
                  })) : []
                }
              }(r) : {},
              SpecNotices: e.SpecNotices || [],
              ProsRecContents: e.ProsRecContents || []
            }
          }(a({}, i));
        (0, c.setB2GlobalData)("hx-ff-snapshot-data-tgg", {
          dcity: o,
          acity: s,
          timestamp: u,
          snapshotData: JSON.parse(JSON.stringify(l))
        })
      } catch (t) {}
    }
  }
});