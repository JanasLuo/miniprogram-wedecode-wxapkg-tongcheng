require("../../../../../../@babel/runtime/helpers/Objectvalues"), require("../../../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, a) {
      return function n(i, r) {
        try {
          var o = t[i](r),
            s = o.value
        } catch (e) {
          return void a(e)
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

function a(e) {
  if (Array.isArray(e)) {
    for (var t = 0, a = Array(e.length); t < e.length; t++) a[t] = e[t];
    return a
  }
  return Array.from(e)
}
var n, i = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var a = arguments[t];
      for (var n in a) Object.prototype.hasOwnProperty.call(a, n) && (e[n] = a[n])
    }
    return e
  },
  r = require("../../../common/js/common"),
  o = ((n = r) && n.__esModule, require("../../../common/js/api/common")),
  s = require("../../../common/js/util"),
  f = require("../../../../../mergeTraincommon/new/store/store"),
  c = require("../../book1_5Store.js"),
  u = require("../../../common/js/math"),
  d = (require("../../../../../../util/regenerator-runtime.js"), require("../../../../../mergeTraincommon/script/user.js")),
  l = require("../../../../../mergeTraincommon/script/tUtil"),
  T = {
    0: "普通",
    2: "向后多买",
    3: "向前多买",
    4: "同车换座",
    6: "临近车次有票"
  };
Component({
  properties: {
    hxB15TTGrab: Boolean,
    book15NewStyle: Boolean,
    boo15SameTrainDuomaiConfig: Object,
    BackLoginConfig: Number,
    transferType: String,
    isWorkTime: Boolean,
    restTime: String,
    combinationSeats: {
      type: Array,
      value: [],
      observer: function(e) {
        e && e.length && this.init()
      }
    },
    trafficInfos: Array,
    spanTime: Number,
    refId: String,
    planCode: String,
    HkTrain12306Switch: Boolean,
    outRefid: {
      type: String,
      value: ""
    },
    isLaosTrain: {
      type: Boolean,
      value: !1
    },
    threeTrain12306: Boolean,
    showTicktGuidePop: Boolean,
    showGuidePopAfter: Boolean,
    hhpbtcAB: {
      type: String,
      value: "Z"
    },
    isTtTrafficLoaded: Boolean,
    fourthTrainAB: String,
    hxGrabDeskAB: Boolean,
    supportNearLine: Boolean,
    directTrain: {
      type: Number,
      value: 0
    },
    tcDuomaiInfo: {
      type: Object,
      value: {}
    },
    noBianjieEntranceAB: {
      type: Boolean,
      value: !1
    },
    hxccxqtestAB: {
      type: Boolean,
      value: !1
    },
    noBianjieEntranceYejianAB: {
      type: Boolean,
      value: !1
    },
    workTimeMsg: {
      type: Object,
      value: {}
    },
    hxMixDiscountTags: {
      type: Array,
      value: []
    },
    youhuiPriceComplianceAB: {
      type: Boolean,
      value: !1
    },
    youhuiPriceLayerAB: {
      type: Boolean,
      value: !1
    },
    youhuiPriceUIAB: {
      type: Boolean,
      value: !1
    },
    discountTagsLoaded: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    products: [],
    seatingTTIndexShow: 0,
    combineSeatAndShelf: [],
    failTimes: 0,
    selectFailTimes: 0,
    yuyueCount: 0,
    ttSeatEventData: {},
    addValPopShelf: {},
    isSingleChannel: !0,
    grabSegmentIndex: 0
  },
  methods: {
    showNoSeatGuide: function() {
      this.triggerEvent("showNoSeatGuide")
    },
    init: function() {
      var e = this.data.trafficInfos,
        t = 0;
      (void 0 === e ? [] : e).forEach((function(e) {
        e.isYuYue && (t += 1)
      })), t && this.setData({
        yuyueCount: t
      }), ("TT" == this.data.transferType || "TTT" == this.data.transferType) && this.pushSeatTrackEvent(), ("TT" == this.data.transferType || "TTT" == this.data.transferType || "FT" === this.data.transferType || "TF" === this.data.transferType) && l.pushEvent("wx-zuoxixuanzenew-zx-show")
    },
    showDetail: function(e) {
      var t = e.detail.type;
      this.triggerEvent("showDetail", {
        type: t
      })
    },
    showTrainTTSeatsPop: function(e) {
      this.selectComponent("#selectTTseat").showTrainSeatsPop()
    },
    changeTbBooking: function(e) {
      var t = e.currentTarget.dataset.item,
        a = this.data,
        n = a.planCode,
        i = a.refId;
      this.triggerEvent("next", {
        seating: t
      }, {
        bubbles: !0,
        composed: !0
      }), l.pushEvent("wx-zuoxixuanzenew-zuoxi1-click", {
        trafficType: this.data.transferType,
        seats: ["B" === t.firstSeat.ownerType ? t.firstSeat.coachType : t.firstSeat.seatName, "B" === t.secondSeat.ownerType ? t.secondSeat.coachType : t.secondSeat.seatName],
        price: t.totalTicketPrice,
        plancode: n,
        refid: i,
        outrefId: this.data.outRefid,
        internationalTraffic: this.data.isLaosTrain,
        ruleCode: [t.firstSeat.fareRule && t.firstSeat.fareRule.ruleCode || "00000", t.secondSeat.fareRule && t.secondSeat.fareRule.ruleCode || "00000"]
      })
    },
    getRouteInfo: function(e) {
      var t = this.data,
        n = t.trafficInfos,
        i = t.threeTrain12306,
        r = t.transferType,
        o = t.isTTAndAllSameTrain,
        f = (n || []).map((function(t, a) {
          return {
            segmentIndex: a + 1,
            segmentType: 1,
            tripIndex: a + 1,
            tripType: "T" == t.routeType ? 4 : 1,
            depStationCode: t.fromStationCode,
            depStationName: t.fromStation,
            depTime: t.fromDateTime,
            arrStationCode: t.toStationCode,
            arrStationName: t.toStation,
            arrTime: t.toDateTime,
            carryNo: t.trafficNo,
            runtime: t.runTimeSpan,
            segmentExt: {
              trainNo: t.trafficNo || "",
              trainType: t.trainClass || ""
            },
            cabins: [{
              cabinClass: 0 === a ? e.firstSeat.seatClassCode : 2 === a ? e.thirdSeat.seatClassCode : e.secondSeat.seatClassCode,
              cabinPrices: [{
                cabinCode: 0 === a ? e.firstSeat.seatCode : 2 === a ? e.thirdSeat.seatCode : e.secondSeat.seatCode,
                seats: 0 === a ? e.firstSeat.seats : 2 === a ? e.thirdSeat.seats : e.secondSeat.seats,
                price: 0 === a ? e.firstSeat.price : 2 === a ? e.thirdSeat.price : e.secondSeat.price
              }]
            }]
          }
        }));
      if (("TT" == r || "TTT" == r) && (i || o)) {
        var c = [],
          u = 0;
        if (4 == e.firstSeat.flag && e.firstSeat.sameTrainPlanInfo && 2 == e.firstSeat.sameTrainPlanInfo.length && 4 == e.secondSeat.flag && e.secondSeat.sameTrainPlanInfo && 2 == e.secondSeat.sameTrainPlanInfo.length ? u = 3 : 4 == e.firstSeat.flag && e.firstSeat.sameTrainPlanInfo && 2 == e.firstSeat.sameTrainPlanInfo.length ? u = 1 : 4 == e.secondSeat.flag && e.secondSeat.sameTrainPlanInfo && 2 == e.secondSeat.sameTrainPlanInfo.length && (u = 2), u > 0) {
          var d = 1 == u ? e.firstSeat.sameTrainPlanInfo : e.secondSeat.sameTrainPlanInfo;
          3 === u && (d = [].concat(a(e.firstSeat.sameTrainPlanInfo), a(e.secondSeat.sameTrainPlanInfo)));
          var l = d.map((function(e, t) {
            return {
              segmentIndex: 1 == u || 3 === u ? t + 1 : t + 1 + 1,
              segmentType: 1,
              tripIndex: 1 == u || 3 === u ? t + 1 : t + 1 + 1,
              tripType: 4,
              depStationCode: e.fromStationCode,
              depStationName: e.fromStation,
              depTime: e.fromDate + " " + e.fromTime + ":00",
              arrStationCode: e.toStationCode,
              arrStationName: e.toStation,
              arrTime: e.toDate + " " + e.toTime + ":00",
              carryNo: 3 === u ? 0 === t || 1 === t ? n[0].trafficNo : n[1].trafficNo : 1 == u ? n[0].trafficNo : n[1].trafficNo,
              runtime: e.runTime,
              segmentExt: {
                trainNo: 1 == u ? n[0].trafficNo : n[1].trafficNo || "",
                trainType: 1 == u ? n[0].trainClass : n[1].trainClass || ""
              },
              cabins: [{
                cabinClass: e.seatClassCode,
                cabinPrices: [{
                  cabinCode: e.seatCode,
                  seats: e.seats,
                  price: e.price
                }]
              }]
            }
          }));
          3 === u ? c = l : 1 == u ? ((c = l).push(f[1]), c[2].segmentIndex = 3, c[2].tripIndex = 3) : c = [f[0], l[0], l[1]], f = c
        }
      }
      if (f && f.length > 1)
        for (var T = 1; T < f.length; T++) {
          var S = f[T],
            C = f[T - 1],
            m = (0, s.timeDiff)(C.arrTime, S.depTime),
            h = C.arrStationCode === S.depStationCode,
            p = C.carryNo === S.carryNo;
          S.segmentExt = S.segmentExt || {}, S.segmentExt.transferTime = m, S.segmentExt.sameStation = h, S.segmentExt.sameTrain = p
        }
      return f
    },
    getSelectedShelfInfo: function(a, n) {
      var r = this;
      return t(e().mark((function s() {
        var l, T, S, C, m, h, p, g, y, X, H;
        return e().wrap((function(s) {
          for (;;) switch (s.prev = s.next) {
            case 0:
              return l = r.data, T = l.transferType, S = l.isTTAndAllSameTrain, C = l.yuyueCount, r.getDiscountTags(a), m = ["HX-WECHAT-CX-HX-CCXQ-P9"], h = ["HX-WECHAT-CX-HX-CCXQ-P21"], p = ["HX-WECHAT-CX-HX-CCXQ-P29"], g = a.firstSeat && 4 == a.firstSeat.flag || a.secondSeat && 4 == a.secondSeat.flag, y = ["HX-WECHAT-CX-HX-CCXQ-P25", "HX-WECHAT-CX-HX-CCXQ-P28", "HX-WECHAT-CX-HX-CCXQ-P29", "HX-WECHAT-CX-HX-CCXQ-W2", "HX-WECHAT-CX-HX-CCXQ-W3", "HX-WECHAT-CX-HX-CCXQ-W4", "HX-WECHAT-CX-HX-CCXQ-W14", "HX-WECHAT-CX-HX-CCXQ-W22", "TTT" === T || !S && g ? "HX-WECHAT-CX-HX-DDXQ1DZF-P13" : "HX-WECHAT-CX-HX-DDXQ1DZF-P1"], void 0, X = {
                businessScope: 70,
                reqSource: 2,
                shelfType: "1",
                sceneCodes: ["NORMAL"],
                saleState: "0",
                shelfCodes: C > 0 ? m : S ? h : n ? p : y,
                tripSegments: r.getRouteInfo(a),
                paramExt: {
                  login12306: d.getTrainLogged() && d.getTrainUser() ? "1" : "0"
                }
              }, H = {}, s.next = 15, (0, o.getShelfInfo)(X).then(function() {
                var n = t(e().mark((function t(n) {
                  var o, s, d, l, T, S, C, m, h, p;
                  return e().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                      case 0:
                        if (!(200 === n.code && n.data && n.data.shelfDetails && n.data.shelfDetails.length > 0)) {
                          e.next = 14;
                          break
                        }
                        o = n.data.shelfDetails || [], s = n.data.uuid || "", d = n.data.traceId || f.trainStore.getStore("tTraceId") || "", o.forEach((function(e) {
                          e && e.productCategories && e.productCategories.map((function(t) {
                            t.products.map((function(t) {
                              var a = (t || {}).extendInfo || {},
                                n = a.configTextList,
                                r = a.saleReduce,
                                o = a.identificationCode,
                                f = a.salePriceAndSaleReduce,
                                c = i({
                                  shelfCode: e.shelfCode,
                                  configTextList: n,
                                  saleReduce: r
                                }, t, {
                                  requestId: s,
                                  traceId: d,
                                  identificationCode: o,
                                  salePriceAndSaleReduce: f
                                });
                              H[e.shelfCode] = H[e.shelfCode] || [], H[e.shelfCode].push(c)
                            }))
                          }))
                        })), (l = Object.keys(H)).includes("HX-WECHAT-CX-HX-CCXQ-P25") || l.includes("HX-WECHAT-CX-HX-CCXQ-P21") || l.includes("HX-WECHAT-CX-HX-CCXQ-P9") || l.includes("HX-WECHAT-CX-HX-CCXQ-P29") || (H = i({}, H, r.setDefaultShelf())), T = null, r.data.hxccxqtestAB && n.data.rightsList && n.data.rightsList.length && ((S = n.data.rightsList.find((function(e) {
                          return "9520" === e.categoryType
                        }))) && S.products && S.products.length && (C = S.products[0], m = C.extendInfo && C.extendInfo.rights && C.extendInfo.rights[0] && C.extendInfo.rights[0].rightsDeduction, T = i({
                          _type: "monthCard"
                        }, C, {
                          categoryType: S.categoryType,
                          salePrice: 0,
                          shelfCodes: "",
                          products: S.products,
                          salePointSummaryArr: [],
                          configTextList: {},
                          useExtJson: m ? JSON.stringify({
                            discountDes: (0, u.multiply)(m, 10) + "折优惠"
                          }) : ""
                        }))), (0, c.setB15Data)("monthCard", T), r.data.yuyueCount || r.data.isTTAndAllSameTrain || l.includes("HX-WECHAT-CX-HX-CCXQ-P29") || (H = i({}, H, r.setDefaultShelf("HX-WECHAT-CX-HX-CCXQ-P29"))), r.setData({
                          selectShelf: H,
                          curSeating: a
                        }), e.next = 21;
                        break;
                      case 14:
                        if (h = r.data, p = h.selectFailTimes, h.yuyueCount, r.setData({
                            selectFailTimes: p + 1
                          }), !(2 > p)) {
                          e.next = 20;
                          break
                        }
                        return e.next = 19, r.getSelectedShelfInfo(a);
                      case 19:
                        return e.abrupt("return");
                      case 20:
                        r.setData({
                          selectShelf: r.setDefaultShelf()
                        });
                      case 21:
                      case "end":
                        return e.stop()
                    }
                  }), t, r)
                })));
                return function(e) {
                  return n.apply(this, arguments)
                }
              }());
            case 15:
            case "end":
              return s.stop()
          }
        }), s, r)
      })))()
    },
    setDefaultShelf: function(e) {
      var t = "0y12306fkyd";
      e || (e = "HX-WECHAT-CX-HX-CCXQ-P25", this.data.isTTAndAllSameTrain ? (e = "HX-WECHAT-CX-HX-CCXQ-P21", t = "separatelycombined") : this.data.yuyueCount && (e = "HX-WECHAT-CX-HX-CCXQ-P9", t = "12306ydyyq"));
      var a = {};
      return a[e] = [{
        shelfCode: e,
        configTextList: {
          sellingPoints: [{
            t: "需登录12306账号",
            i: ""
          }, {
            t: "凌晨" + (this.data.restTime || "") + "不可出票",
            i: ""
          }]
        },
        custom: !0,
        extendInfo: {
          huiXingMutexCode: t,
          identificationCode: t
        }
      }], a
    },
    getReqShelfInfos: function(e, t, a) {
      var n = this,
        r = [];
      return (e = e || []).map((function(e) {
        var s = {
          businessScope: 70,
          reqSource: 2,
          shelfType: "1",
          sceneCodes: ["NORMAL"],
          saleState: "0",
          shelfCodes: t,
          paramExt: {
            login12306: a
          },
          tripSegments: n.getRouteInfo(e)
        };
        if (!e.shelfInfo) {
          var f = (0, o.getShelfInfo)(s).then((function(t) {
            if (200 === t.code && t.data && t.data.shelfDetails && t.data.shelfDetails.length > 0) {
              var a = t.data.shelfDetails || [],
                n = t.data.uuid || [],
                r = t.data.traceId || [],
                o = {};
              a.forEach((function(e) {
                e && e.productCategories && e.productCategories.map((function(t) {
                  t.products.map((function(t) {
                    var a = (t || {}).extendInfo || {},
                      s = a.configTextList,
                      f = a.saleReduce,
                      c = a.identificationCode,
                      u = a.salePriceAndSaleReduce,
                      d = i({
                        shelfCode: e.shelfCode,
                        configTextList: s,
                        saleReduce: f,
                        requestId: n,
                        traceId: r,
                        identificationCode: c,
                        salePriceAndSaleReduce: u
                      }, t);
                    o[e.shelfCode] = o[e.shelfCode] || [], o[e.shelfCode].push(d)
                  }))
                }))
              })), e.shelfInfo = o
            }
          }));
          r.push(f)
        }
      })), {
        reqShelfInfos: r,
        combinationSeats: e
      }
    },
    setStaticShelf: function(e) {
      for (var t = this.data.yuyueCount, a = 0; a < e.length; a++) e[a].shelfInfo || (e[a].shelfInfo = t > 0 ? {
        "HX-WECHAT-CX-HX-CCXQ-P9": [{
          productName: "12306预订",
          shelfCode: "HX-WECHAT-CX-HX-CCXQ-P9",
          configTextList: {
            confirmRButton: "预订",
            packHeadImgUrl: "T12306",
            salePointSummary: "票价{ticketPrice}，需登录12306下单"
          },
          extendInfo: {
            huiXingMutexCode: "12306ydyyq"
          }
        }]
      } : {
        "HX-WECHAT-CX-HX-CCXQ-P1": [{
          productName: "12306分开预订",
          shelfCode: "HX-WECHAT-CX-HX-CCXQ-P1",
          configTextList: {
            confirmRButton: "预订",
            packHeadImgUrl: "T12306",
            salePointSummary: "票价{ticketPrice}，需购买第1程后再购买第2程"
          },
          extendInfo: {
            huiXingMutexCode: "0y12306fkyd"
          }
        }]
      })
    },
    getShelfInfo: function() {
      var a = this;
      return t(e().mark((function t() {
        var n, i, r, o, s, f, c, u, l;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (n = a.data.combinationSeats, i = "0", d.getTrainLogged() && d.getTrainUser() && (i = "1"), r = a.data.yuyueCount > 0 ? ["HX-WECHAT-CX-HX-CCXQ-P9"] : ["HX-WECHAT-CX-HX-CCXQ-P1", "HX-WECHAT-CX-HX-CCXQ-W2", "HX-WECHAT-CX-HX-CCXQ-W3", "HX-WECHAT-CX-HX-CCXQ-W4", "HX-WECHAT-CX-HX-CCXQ-W14"], o = a.getReqShelfInfos(n, r, i) || {}, s = o.reqShelfInfos, f = o.combinationSeats, !s || !s.length) {
                e.next = 8;
                break
              }
              return e.next = 8, Promise.all(s);
            case 8:
              if (c = a.getReqShelfInfos(f, r, i) || {}, u = c.reqShelfInfos, l = c.combinationSeats, !u.length) {
                e.next = 13;
                break
              }
              return e.next = 12, Promise.all(u);
            case 12:
              n = l;
            case 13:
              a.setStaticShelf(n), a.triggerEvent("loadTTSeat", {
                load: !0
              }, {
                bubbles: !0,
                composed: !0
              }), a.setData({
                combineSeatAndShelf: n
              });
            case 16:
            case "end":
              return e.stop()
          }
        }), t, a)
      })))()
    },
    syncTTSeatNew: function(a) {
      var n = this;
      return t(e().mark((function t() {
        var i, r, o, s, f, c, u, d, T, S, C, m, h;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (i = a.detail, r = void 0 === i ? {} : i, o = n.data.transferType, s = r.seats || {}, f = r.isInit, c = !!r.isTTAndAllSameTrain, u = s.firstSeat, d = s.secondSeat, T = s.thirdSeat, S = u && d, "TTT" == o && (S = S && T), !S) {
                e.next = 25;
                break
              }
              if (n.setData({
                  hideChannel: 6 === u.flag || 6 === d.flag
                }), 6 !== u.flag && 6 !== d.flag) {
                e.next = 12;
                break
              }
              return e.abrupt("return");
            case 12:
              return f || l.showLoading(), C = Number(u.price) + Number(d.price), "TTT" == o && (C += Number(T.price)), m = 0, n.data.trafficInfos.forEach((function(e) {
                e.isYuYue && (m += 1)
              })), m && (n.data.yuyueCount = m), n._syncTTSeatNewInit = !0, n.data.isTTAndAllSameTrain = c, e.next = 22, n.getSelectedShelfInfo(s, r.isGrab);
            case 22:
              n.setData({
                ttSeatDataNew: Object.assign({}, s, {
                  totalPrice: C,
                  isSingleChannel: !r.isGrab,
                  shelfInfo: n.data.selectShelf
                }),
                grabSegmentIndex: r.segIndex,
                yuyueCount: m,
                isTTAndAllSameTrain: c
              }), l.hideLoading(), n.trackTTSeatNew(f);
            case 25:
              h = u && d, "TTT" == o && (h = h && T), n.setData({
                ttSeatNew: h
              });
            case 28:
            case "end":
              return e.stop()
          }
        }), t, n)
      })))()
    },
    trackTTSeatNew: function(e) {
      var t = this.data,
        a = t.planCode,
        n = t.refId,
        r = t.outRefid,
        o = t.ttSeatDataNew,
        s = t.yuyueCount,
        f = t.trafficInfos,
        c = void 0 === f ? [] : f,
        u = [],
        d = [],
        S = this.data.isTTAndAllSameTrain && "A" === this.data.fourthTrainAB ? "HX-WECHAT-CX-HX-CCXQ-P21" : "HX-WECHAT-CX-HX-CCXQ-P12",
        C = "",
        m = "";
      o.shelfInfo && o.shelfInfo[S] && Object.values(o.shelfInfo[S]).forEach((function(e, t) {
        C = !C && e.requestId, m = !m && e.traceId, u.push({
          index: t,
          tdName: e.skuCode,
          tdprice: e.salePrice
        }), d.push({
          skucode: e.skuCode,
          spucode: e.spuCode,
          categoryType: e.categoryType,
          shelfCode: e.shelfCode,
          position: t + 1,
          skuCode: e.skuCode,
          spuCode: e.spuCode,
          salePrice: e.salePrice
        })
      }));
      var h = o && o.firstSeat || {},
        p = o && o.secondSeat || {},
        g = o && o.thirdSeat || {},
        y = !1;
      l.pushEvent("wx-zuoxixuanzenew-td-show", {
        trafficType: "TTT" === this.data.transferType ? "TTT" : "TT",
        seats: "TTT" === this.data.transferType ? [h.seatName, p.seatName, g.seatName] : [h.seatName, p.seatName],
        price: o.totalPrice || 0,
        tdlist: u,
        tdproduct: d
      }), s > 0 && (y = !0, 1 == s && (y = 2));
      var X = this.data.ttSeatEventData || {};
      X.defaultSeatList && delete X.defaultSeatList;
      var H = i({
        trafficType: "TTT" === this.data.transferType ? "TTT" : "TT",
        firstSeat: {
          seat: h.seatName,
          seatNum: h.seats,
          price: h.price,
          tag: T[h.flag] || "",
          SeatOne: h.seatOneName || "",
          SeatTwo: h.seatTwoName || ""
        },
        secondSeat: {
          seat: p.seatName,
          seatNum: p.seats,
          price: p.price,
          tag: T[p.flag] || "",
          SeatOne: p.seatOneName || "",
          SeatTwo: p.seatTwoName || ""
        },
        planCode: a,
        outRefid: r,
        refId: n,
        threeTrain: 4 === p.flag || 4 === h.flag,
        isSale: y,
        sameTraffic: h.sameTrain
      }, X);
      "TTT" === this.data.transferType && (H.thirdSeat = {
        seat: g.seatName,
        seatNum: g.seats,
        price: g.price,
        tag: T[g.flag] || ""
      });
      var v = [h, p, g].map((function(e, t) {
        if (!e || !c[t]) return null;
        var a = c[t].fromStation,
          n = c[t].toStation,
          i = Number(e.oldPrice);
        return {
          originSeatFromStation: a,
          originSeatToStation: n,
          combineSeatFromStation: 3 === e.flag ? e.maxToStation : a,
          combineSeatMidStation: 4 === e.flag ? e.midToStation : void 0,
          combineSeatToStation: 2 === e.flag ? e.maxToStation : n,
          originSeatPrice: !i || Number.isNaN(i) ? e.price : i / 100
        }
      })).filter((function(e) {
        return !!e
      }));
      this.setData({
        originSeatData: v
      }), H.originSeatData = v, this.data.tcDuomaiInfo && this.data.tcDuomaiInfo.buyMoreCity && (H.buyMoreCity = this.data.tcDuomaiInfo.buyMoreCity, H.sameTraffic = !0, H.trafficType = 1 == this.data.tcDuomaiInfo.buyMoreSegment ? "T+_T" : "T_T+"), o.isSingleChannel || (H.trafficType = "TG", 0 == H.firstSeat.seatNum ? H.firstSeat.tag = "抢票" : H.secondSeat.tag = "抢票"), l.pushEvent("wx-zuoxixuanzenew-zuoxi-click", H)
    },
    pushSeatTrackEvent: function() {
      var e = this.data,
        t = e.planCode,
        a = e.refId,
        n = e.outRefid,
        r = e.trafficInfos,
        o = void 0 === r ? [] : r,
        s = e.yuyueCount,
        f = e.combinationSeats,
        c = e.transferType,
        u = !1,
        d = !1;
      if (s > 0 && (u = !0, 1 == s && (u = 2)), !o || 2 == o.length || "TTT" == c) {
        var S = o.map((function(e) {
          return e.seatList && Array.isArray(e.seatList) ? e.seatList.map((function(e) {
            return 4 != e.flag || d || (d = !0), {
              seat: e.seatName,
              seatNum: e.seats,
              price: e.price,
              tag: T[e.flag] || "",
              discount: e.discountTag || "",
              SeatOne: (e.sameTrainPlanInfo || []).length > 1 ? e.sameTrainPlanInfo[0].seatName : "",
              SeatTwo: (e.sameTrainPlanInfo || []).length > 1 ? e.sameTrainPlanInfo[1].seatName : ""
            }
          })) : e.seatList
        })) || [];
        if (2 === S.length || "TTT" == c && 3 === S.length) {
          if (!f && f.length) return;
          var C = (o.length > 1 ? o[1] : o[0]) || {},
            m = "TTT" == c && 3 == o.length ? o[2] : {},
            h = [];
          if (f[0]) {
            var p = f[0].firstSeat,
              g = f[0].secondSeat,
              y = f[0].thirdSeat,
              X = function(e, t) {
                var a = o[(t = t || 0) - 1].fromStation,
                  n = o[t - 1].toStation,
                  i = Number(e.oldPrice);
                return {
                  seat: e.seatName,
                  seatNum: e.seats,
                  price: e.price,
                  tag: T[e.flag],
                  SeatOne: g.seatOneName || "",
                  SeatTwo: g.seatTwoName || "",
                  originSeatFromStation: a,
                  originSeatToStation: n,
                  combineSeatFromStation: 3 === e.flag ? e.maxToStation : a,
                  combineSeatMidStation: 4 === e.flag ? e.midToStation : void 0,
                  combineSeatToStation: 2 === e.flag ? e.maxToStation : n,
                  originSeatPrice: !i || Number.isNaN(i) ? e.price : i / 100
                }
              };
            h = [X(p, 1), X(g, 2)], y && h.push(X(y, 3))
          }
          var H = {
            trafficType: "TTT" === this.data.transferType ? "TTT" : "TT",
            planCode: t,
            outRefid: n,
            refId: a,
            defaultSeatList: h,
            firstTrainNo: o[0].trafficNo,
            secondTrainNo: (o[1] || {}).trafficNo,
            fromCity: o[0].fromCity,
            toCity: C.toCity,
            fromDate: o[0].trainDate,
            toDate: C.trainDate,
            fromStation: o[0].fromStation,
            toStation: C.toStation,
            firstTime: o[0].fromDateTime,
            sameTraffic: o.length > 1 && o[0].sameTrain
          };
          this.data.tcDuomaiInfo && this.data.tcDuomaiInfo.buyMoreCity && (H.buyMoreCity = this.data.tcDuomaiInfo.buyMoreCity, H.sameTraffic = !0, H.trafficType = 1 == this.data.tcDuomaiInfo.buyMoreSegment ? "T+_T" : "T_T+");
          var v = {};
          "TTT" == H.trafficType && (H.thirdTrainNo = (o[2] || {}).trafficNo, H.toCity = m.toCity, H.toDate = m.trainDate, H.toStation = m.toStation, v.thirdSeat = S[2] || null), v = i({
            firstSeat: S[0],
            secondSeat: S[1],
            threeTrain: d,
            isSale: u
          }, H, v);
          var x = [f && f[0] ? f[0].firstSeat : null, f && f[0] ? f[0].secondSeat : null, f && f[0] ? f[0].thirdSeat : null].map((function(e, t) {
            if (!e || !o[t]) return null;
            var a = o[t].fromStation,
              n = o[t].toStation,
              i = Number(e.oldPrice);
            return {
              originSeatFromStation: a,
              originSeatToStation: n,
              combineSeatFromStation: 3 === e.flag ? e.maxToStation : a,
              combineSeatMidStation: 4 === e.flag ? e.midToStation : void 0,
              combineSeatToStation: 2 === e.flag ? e.maxToStation : n,
              originSeatPrice: !i || Number.isNaN(i) ? e.price : i / 100
            }
          })).filter((function(e) {
            return !!e
          }));
          v.originSeatData = x, l.pushEvent("wx-zuoxixuanzenew-zuoxi-show", v), this.setData({
            ttSeatEventData: H
          })
        }
      }
    },
    onClickAddValueChangePop: function() {
      this.getAddValPopShelf()
    },
    getAddValPopShelf: function() {
      var a = this;
      return t(e().mark((function n() {
        var r, s, c, u, l, T, S;
        return e().wrap((function(n) {
          for (;;) switch (n.prev = n.next) {
            case 0:
              if (r = a.data.curSeating, s = "HX-WECHAT-CX-HX-CCXQ-P15", r) {
                n.next = 4;
                break
              }
              return n.abrupt("return");
            case 4:
              if ((c = (a.data.selectShelf || {})[s]) && c.length) {
                n.next = 7;
                break
              }
              return n.abrupt("return");
            case 7:
              return u = c[0], l = {
                businessScope: 70,
                reqSource: 2,
                shelfType: "1",
                saleState: "0",
                shelfCodes: [s],
                tripSegments: a.getRouteInfo(r),
                isSKU: !0
              }, T = d.getTrainLogged() && d.getTrainUser() ? "1" : 0, l.paramExt = {
                login12306: T,
                skuPrices: [(u.salePrice || "").toString()],
                mutex: u.mutexCode,
                topSkuCodes: [u.skuCode]
              }, S = {}, n.next = 14, (0, o.getShelfInfo)(l).then(function() {
                var n = t(e().mark((function t(n) {
                  var r, o, s;
                  return e().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                      case 0:
                        200 === n.code && n.data && n.data.shelfDetails && n.data.shelfDetails.length > 0 ? (r = n.data.shelfDetails || [], o = n.data.uuid || "", s = n.data.traceId || f.trainStore.getStore("tTraceId") || "", r.forEach((function(e) {
                          e && e.productCategories && e.productCategories.map((function(t) {
                            t.products.map((function(t) {
                              var a = (t || {}).extendInfo || {},
                                n = a.configTextList,
                                r = a.saleReduce,
                                f = a.identificationCode,
                                c = a.salePriceAndSaleReduce,
                                u = i({
                                  shelfCode: e.shelfCode,
                                  configTextList: n,
                                  saleReduce: r,
                                  identificationCode: f,
                                  salePriceAndSaleReduce: c
                                }, t, {
                                  requestId: o,
                                  traceId: s
                                });
                              S[e.shelfCode] = S[e.shelfCode] || [], S[e.shelfCode].push(u)
                            }))
                          }))
                        })), a.setData({
                          addValPopShelf: S
                        })) : a.setData({
                          addValPopShelf: {}
                        });
                      case 1:
                      case "end":
                        return e.stop()
                    }
                  }), t, a)
                })));
                return function(e) {
                  return n.apply(this, arguments)
                }
              }());
            case 14:
            case "end":
              return n.stop()
          }
        }), n, a)
      })))()
    },
    getDiscountTags: function(a) {
      var n = this;
      return t(e().mark((function t() {
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              n.triggerEvent("toQueryDiscountTags", {
                seating: a
              }, {
                bubbles: !0,
                composed: !0
              });
            case 1:
            case "end":
              return e.stop()
          }
        }), t, n)
      })))()
    }
  }
});