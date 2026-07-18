require("../../../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, i) {
      return function a(o, n) {
        try {
          var r = t[o](n),
            s = r.value
        } catch (e) {
          return void i(e)
        }
        return r.done ? void e(s) : Promise.resolve(s).then((function(e) {
          a("next", e)
        }), (function(e) {
          a("throw", e)
        }))
      }("next")
    }))
  }
}

function i(e, t, i) {
  return t in e ? Object.defineProperty(e, t, {
    value: i,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = i, e
}
var a, o, n = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var i = arguments[t];
      for (var a in i) Object.prototype.hasOwnProperty.call(i, a) && (e[a] = i[a])
    }
    return e
  },
  r = require("../../../common/js/api/common"),
  s = require("../../../common/js/config"),
  c = (o = s) && o.__esModule ? o : {
    default: o
  },
  l = require("../../../common/js/util"),
  u = require("../../../../../mergeTraincommon/new/store/store"),
  d = require("../../../common/js/trackEvent"),
  p = require("../../../../../mergeTraincommon/script/tUtil");
require("../../../../../../util/regenerator-runtime.js");
Component({
  properties: (a = {
    feedbackParams: Object,
    options: {
      type: Object,
      default: {}
    },
    book15NewStyle: Boolean,
    boo15SameTrainDuomaiConfig: Object,
    type: Number,
    BackLoginConfig: Number,
    transferType: String,
    isWorkTime: Boolean,
    restTime: String,
    transferFFfixed: String,
    kongkongB15service: Boolean,
    minPriceFlightProduct: Object,
    yhNewStyle: {
      type: String,
      value: "Z"
    },
    giftpackAb: {
      type: Boolean,
      value: !1
    },
    combinationSeats: {
      type: Array,
      value: [],
      observer: function(e) {
        e && e.length && (this.init(e), this.initFFDataTab(e))
      }
    },
    trafficInfos: {
      type: Array,
      value: [],
      observer: function(e) {
        this.filterTrainInfo(e)
      }
    },
    selfChooseCombinationSeats: {
      type: Array,
      value: []
    },
    spanTime: Number,
    refId: String,
    planCode: String,
    flightCabinRefreshTime: {
      type: Number,
      value: 0
    },
    visitPageTimeStamp: Number,
    flightProducts: {
      type: Array,
      value: []
    },
    productTypeConfigList: Array,
    isFromFlight: String,
    book1MinPrice: String,
    HkTrain12306Switch: Boolean,
    defaultCabin: String,
    fromPassengerType: {
      type: Number,
      value: 0
    },
    outRefid: {
      type: String,
      value: ""
    },
    isLaosTrain: {
      type: Boolean,
      value: !1
    },
    childBabyCount: {
      type: Object,
      value: {}
    },
    threeTrain12306: Boolean,
    showTicktGuidePop: Boolean,
    showGuidePopAfter: Boolean,
    huixingSceneChange: String,
    hhpbtcAB: {
      type: String,
      value: "Z"
    },
    isTtTrafficLoaded: Boolean,
    fourthTrainAB: String,
    hxGrabDeskAB: Boolean,
    isFlightTimeChange: Boolean,
    flightProductSystem: Number,
    supportNearLine: Boolean,
    transferServiceConfig: Object,
    ffInfoList: {
      type: Array,
      value: []
    },
    enjoyListByTI: {
      type: Object,
      value: {}
    },
    TIData: {
      type: Object,
      value: {}
    },
    directTrain: {
      type: Number,
      value: 0
    },
    tcDuomaiInfo: {
      type: Object,
      value: {}
    },
    wxb15baggagebold: Boolean,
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
      value: !1
    },
    inrefid: String,
    hxMixDiscountTags: {
      type: Array,
      value: []
    },
    youhuiPriceComplianceAB: {
      type: Boolean,
      value: !1
    },
    hxB15TTGrab: {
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
  }, i(a, "hxB15TTGrab", {
    type: Boolean,
    value: !1
  }), i(a, "gnmxyhjgc1AB", {
    type: Boolean,
    value: !1
  }), i(a, "ftButieganzhiAB", {
    type: Boolean,
    value: !1
  }), a),
  data: {
    detailImages: [],
    showDesc: !1,
    disCountDetailInfo: null,
    activeType: 1,
    seatingTTShow: 0,
    pst: [{
      n: "经济舱",
      p: "532",
      t: 1
    }, {
      n: "公务/头等舱",
      p: "2810",
      t: 2
    }],
    tt: 3,
    ct: "economic",
    giftBagTipsConfig: {
      zIndex: 110,
      showTouchBar: !1,
      showCloseBtn: !1,
      scrollToTop: !0
    },
    giftBagChangeConfig: {
      zIndex: 109,
      showTouchBar: !1,
      showCloseBtn: !1
    },
    ft: {
      trainInfo: {},
      combinationSeats: [],
      minPriceFlightProduct: {}
    },
    appointment: !1,
    trainSeatInfo: [],
    recommendCombinationSeats: [],
    tabList: [],
    tabIdx: 0,
    scrollIntoView: "giftBagTab0",
    activeIndex: 0,
    transferInfo: {
      origin: "",
      text: ""
    },
    changeProducts: {
      packageInfo: null,
      singleTicket: null
    },
    flightBtmPriceDescribe: {}
  },
  methods: {
    showNoSeatGuide: function() {
      this.noSeatGuide = this.selectComponent("#noSeatGuide"), this.noSeatGuide && this.noSeatGuide.setConfig({
        boxStyle: "z-index:110;",
        buttons: [{
          txt: "知道了"
        }]
      }), this.noSeatGuide && this.noSeatGuide.showPopMasker()
    },
    init: function(i) {
      var a = this;
      return t(e().mark((function t() {
        var o;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              ("FT" == (o = a.data.transferType) || "TF" == o) && a.pushCommonEvent("hx-new-zxxz-zhzx-hczx-show"), a.setData({
                recommendCombinationSeats: i
              }), a.initFFDataTab(i);
            case 4:
            case "end":
              return e.stop()
          }
        }), t, a)
      })))()
    },
    initFFDataTab: function(e) {
      var t = this,
        i = this.data.isFromFlight;
      if ("FF" == this.data.transferType) {
        var a, o = {},
          n = {
            1: "经济舱",
            2: "公务/头等舱"
          };
        e.map((function(e) {
          var t = e.avgTicketPrice ? e.avgTicketPrice : e.totalTicketPrice;
          "2" == i && e.totalPreferentialPrice && (t = e.avgTicketPriceAfterPreferential || e.ticketPriceAfterPreferential || t), o[e.productGroupType] ? t < o[e.productGroupType].price && (o[e.productGroupType] = {
            type: e.productGroupType,
            name: n[e.productGroupType],
            price: t
          }) : o[e.productGroupType] = {
            type: e.productGroupType,
            name: n[e.productGroupType],
            price: t
          }
        })), a = Object.keys(o).map((function(e) {
          return o[e]
        })).sort((function(e, t) {
          return e.type - t.type
        })), this.setData({
          tabList: a
        }, (function() {
          a.length > 1 ? (t.setScrollObserver(), "1" == t.data.defaultCabin && t.switchTabAtion({
            currentTarget: {
              dataset: {
                type: 2,
                position: "normal"
              }
            }
          })) : a && a[0] && a[0].type && t.setData({
            activeType: a[0].type
          })
        })), this.handleFFData(e)
      }
    },
    switchTabAtion: function(e) {
      var t = e.currentTarget.dataset,
        i = t.type,
        a = t.position;
      i != this.data.activeType && ("fixed" === a && wx.pageScrollTo({
        scrollTop: 0
      }), this.setData({
        activeType: i
      }))
    },
    showYxDetailEntry: function(e) {
      var t = e.detail,
        i = t.info,
        a = (t.scene, t.from),
        o = t.transformShelfDetail,
        n = "transformPop" == a ? o : i;
      if (this.setData({
          packageInfo: n
        }), i && i.packageSalePrice || "transformPop" == a) {
        if (this.data.giftpackAb && "FF" === this.data.transferType && "transformPop" != a) {
          var r = this.selectComponent("#skuDescHxV2");
          r && (r.init(n || {}), r.show())
        } else this.giftBagTips = this.selectComponent("#giftBagTips"), this.giftBagTips && this.giftBagTips.setConfig({
          boxStyle: "z-index:110;height: calc(90vh - 128px);"
        }), this.giftBagTips && this.giftBagTips.showPopMasker();
        p.pushEvent("book1.5_空空页面", {
          allprice: i.ticketPriceAfterPreferential || i.totalTicketPrice || "",
          traceid: u.trainStore.getStore("tTraceId"),
          name: i.productName || "",
          price: i.packageSalePrice || ""
        }, "礼包说明弹窗曝光", "xcx_1")
      }
    },
    popOrderBookV2: function() {
      var e = this.data.packageInfo || {};
      if (e.__fromFFNewPurchase) {
        var t = e.channelShelf && e.channelShelf[0] || {};
        return p.pushEvent("book1.5_空空页面", {
          shelves: t.shelfCode || "",
          traceid: u.trainStore.getStore("tTraceId"),
          sku: t.skuCode || "",
          price: t.salePrice || "",
          productType: e.productType || ""
        }, "选购商品说明点击订", "xcx_1"), void this.bookFF({
          currentTarget: {
            dataset: {
              item: e
            }
          }
        })
      }
      this.bookFF({
        currentTarget: {
          dataset: {
            item: e,
            _eventaction: "礼包说明去预订拦截曝光",
            clicklocation: 2
          }
        }
      })
    },
    showFFPackageDetail: function(e) {
      var t = e && e.detail || {},
        i = t.info || {},
        a = t.seat || {},
        o = t.layout || "horizontal",
        n = Object.assign({}, a, i, {
          __fromFFNewPurchase: !0
        });
      n.channelShelf = n.channelShelf && n.channelShelf.length ? n.channelShelf : [{
        skuCode: "mock-sku",
        spuCode: "mock-spu",
        salePrice: i.packageSalePrice || 0,
        categoryType: "9011",
        shelfCode: "mock-shelf"
      }], this.setData({
        packageInfo: n
      });
      var r = this.selectComponent("#skuDescHxV2");
      r && (r.init(i, {
        layout: o
      }), r.show())
    },
    bookFF: function(i) {
      var a = this;
      return t(e().mark((function t() {
        var o, n, r;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              o = i.currentTarget.dataset.item || i.detail || {}, n = i.currentTarget.dataset._eventaction || "", o._eventAction = n, "礼包说明去预订拦截曝光" === n && p.pushEvent("book1.5_空空页面", {
                allprice: o.ticketPriceAfterPreferential || o.totalTicketPrice || "",
                name: o.productName || "",
                price: o.packageSalePrice || "",
                traceid: u.trainStore.getStore("tTraceId")
              }, "礼包说明弹窗曝光点击去预订", "xcx_1"), a.bookFFTap(o, (function(e) {
                var t = {
                  scene: 1,
                  provisionalorder: p.shortObj(e, "serialId", ""),
                  clicklocation: void 0,
                  ticketPrice: p.shortObj(o, "totalTicketPrice", "")
                };
                a.clickYudingEvent(o, t)
              })), a.giftBagTips && a.giftBagTips.hide(), a.shelfPop && a.shelfPop.hide(), (r = a.selectComponent("#skuDescHxV2")) && r.closePop && r.closePop();
            case 9:
            case "end":
              return e.stop()
          }
        }), t, a)
      })))()
    },
    clickYudingEvent: function(e, t) {
      var i = e.channelShelf,
        a = e.trueUnionFlightFlag,
        o = e.productGroupType,
        r = e.showLCShelf,
        s = t.scene;
      if (r)
        if (i && i.length) {
          var c = n({
            trafficType: a ? 1 : 2,
            ShipType: o,
            scene: s,
            productType: e.productType
          }, t);
          i.map((function(e) {
            (0, d.setTrackPoint)("newhxkk-book15xuangoushangpin-click", "book1.5选购增值点击", e, c)
          }))
        } else(0, d.setTrackPoint)("newhxkk-book15xuangoushangpin-click", "book1.5选购增值点击", n({
          skuCode: "",
          spuCode: "",
          salePrice: "",
          categoryType: "",
          shelfCode: "",
          productType: e.productType,
          scene: s
        }, t));
      this.pushFFFlightEvent({
        action: "hxb15-flightservice-buy",
        value: t,
        item: e || {}
      })
    },
    bookFFTap: function(e, t) {
      var i = this,
        a = i.data,
        o = a.flightCabinRefreshTime,
        r = a.visitPageTimeStamp,
        s = a.planCode,
        c = a.refId,
        u = a.childBabyCount,
        d = a.trafficInfos,
        f = a.isFlightTimeChange,
        h = (d || []).map((function(e) {
          return e.trafficNo
        })).join(","),
        g = {
          trafficType: "FF",
          seats: [e.firstSeat.cabinDescription, e.secondSeat.cabinDescription],
          price: e.totalTicketPrice,
          reduceAmount: e.totalDiscount,
          studentPrice: e.totalTicketPrice - e.studentReduceAmount,
          plancode: s,
          refid: c,
          outrefId: this.data.outRefid,
          internationalTraffic: this.data.isLaosTrain,
          ruleCode: [e.firstSeat.fareRule && e.firstSeat.fareRule.ruleCode || "00000", e.secondSeat.fareRule && e.secondSeat.fareRule.ruleCode || "00000"],
          flightNo: h,
          qzTag: e.ffDeductInfo && e.ffDeductInfo.deduction ? 2 : 1,
          Tag: e.reduceAmountText,
          deductPrice: e.ffDeductInfo && e.ffDeductInfo.deduction ? e.ffDeductInfo.deduction : 0,
          inrefid: this.data.inrefid || ""
        };
      "2" === this.data.isFromFlight && (g.productType = e.productType, g.averagePrice = e.avgTicketPrice, Object.assign(g, n({}, u))), g.marketingTag = e.marketingActivitities && e.marketingActivitities.map((function(e) {
        return e.tag
      })), g.revenueTag = (e.ancillaryActivities || []).reduce((function(e, t) {
        return "9063" !== t.categoryType || e.some((function(e) {
          return e.activityCode === t.activityCode
        })) || e.push(t), e
      }), []).map((function(e) {
        return e.activityName
      })), p.pushEvent("wx-zuoxixuanzenew-zuoxi1-click", g);
      var m = (new Date).valueOf(),
        v = (0, l.intMToHM)((0, l.timeDiff)(d[0].toDateTime, d[1].fromDateTime), "ch");
      if (this.data.ffInfoList && this.data.ffInfoList.length) return this.triggerEvent("showFFHbPop", {
        e: e,
        seatEvtInfo: g,
        cb: t
      }), void this.pushFFFailEvent({
        errorCode: "",
        errorMessage: "航变弹窗-弹窗展示",
        productType: e.productType,
        airtype: e.trueUnionFlightFlag,
        action: e._eventAction
      });
      if (this.pushFFEventSeatClick(e), (m - r > 1e3 * o || f) && !e.isFromKKsqPop) {
        var T = f ? "当前航班时间已发生变化，中转停留时间变更为" + v + "，建议您返回列表下拉重新查询" : "您离开的这段时间航班信息可能发生了变动，建议您重新查询";
        return wx.showModal({
          title: "温馨提示",
          content: T,
          confirmText: "重新查询",
          cancelText: "继续预订",
          confirmColor: "#06C584",
          cancelColor: "#333333",
          success: function(a) {
            a.confirm ? f ? wx.navigateBack() : i.triggerEvent("refresh") : a.cancel && i.createBookFF(e, g, t)
          }
        }), void this.pushFFFailEvent({
          errorCode: "",
          errorMessage: T,
          productType: e.productType,
          airtype: e.trueUnionFlightFlag,
          action: e._eventAction
        })
      }
      i.createBookFF(e, g, t)
    },
    createBookFF: function(e, t, i) {
      var a = this,
        o = e.firstSeat.tag || "",
        n = e.secondSeat.tag || "",
        s = this.data,
        c = s.planCode,
        l = s.refId;
      (0, r.createTempOrderBook)({
        pid: "852",
        client: "train.smarttravel",
        channel: 852,
        airlineType: e.trueUnionFlightFlag ? 5 : 4,
        tag: o,
        secTag: n,
        _hxFChannel: "F",
        refId: l || ""
      }).then((function(o) {
        if (200 === o.code && o.data && o.data.data && o.data.data.serialId) {
          var n = o.data.data,
            r = p.shortObj(e, "shelfDetails.0.productCategories.0.products.0.productName", ""),
            s = Object.assign(t, {
              index: 1,
              mode: e.numberOfTickets,
              tdName: r,
              refId: l,
              planCode: c
            });
          p.pushEvent("wx-zuoxixuanzenew-zuizhongtd-click", s), i && i(n), a.triggerEvent("next", {
            tempSerialId: n.serialId,
            tempInfos: n.tempInfos,
            seating: e,
            studentAuthType: n.studentAuthType,
            isFromKKsqPop: e.isFromKKsqPop
          }, {
            bubbles: !0,
            composed: !0
          })
        } else {
          wx.showToast({
            title: "服务繁忙，请稍后预订",
            icon: "none"
          });
          var u = o.data || {};
          a.pushFFFailEvent({
            errorCode: u.errorCode || "",
            errorMessage: u.errorMessage || "",
            productType: e.productType,
            airtype: e.trueUnionFlightFlag,
            _eventAction: e._eventAction
          })
        }
      }))
    },
    showTrainTBSeatsPop: function(e) {
      this.selectComponent("#selectTBseat").showTrainSeatsPop(), ["TF", "FT"].includes(this.data.transferType) && p.pushEvent("wx_ktb15genghuanzuoxi", "click")
    },
    filterTrainInfo: function(e) {
      var t = e.filter((function(e) {
        return "T" === e.routeType
      }));
      this.setData({
        trainSeatInfo: t
      })
    },
    seatingSelected: function(e) {
      var t = e.detail.seatClassIndex,
        i = this.data,
        a = i.trainSeatInfo,
        o = i.selfChooseCombinationSeats,
        n = a[0].seatList[t].seatClassCode || "",
        r = a[0].seatList[t].seatName || "";
      if (["FT", "TF"].includes(this.data.transferType)) return this.triggerEvent("ftSeatingSelected", {
        seatClassIndex: t,
        seatClassCode: n,
        seatName: r
      }), void p.pushEvent("wx_ktb15genghuanzuoxi_queren", "click");
      var s = o.filter((function(e) {
        return e.firstSeat.seatClassCode && e.firstSeat.seatClassCode === n || e.secondSeat.seatClassCode && e.secondSeat.seatClassCode === n
      }));
      this.triggerEvent("seatingSelected", {
        seatClassIndex: t
      }), this.setData({
        recommendCombinationSeats: s
      })
    },
    getCommonEventParams: function() {
      var e = this.data,
        t = e.refId,
        i = e.planCode,
        a = e.transferType,
        o = e.trafficInfos;
      return {
        trafficType: a,
        fromCity: o[0].fromCity,
        toCity: o[1].toCity,
        fromDate: o[0].fromDateTime,
        refId: t,
        planCode: i
      }
    },
    pushCommonEvent: function(e, t) {
      var i = this.getCommonEventParams(),
        a = t ? n({}, i, t) : i;
      p.pushEvent(e, a)
    },
    refresh: function(e) {
      var t = this.selectComponent("#selectTBseat");
      t && t.refresh(), this.triggerEvent("refresh")
    },
    handleFFData: function(e) {
      var t = this,
        i = {
          cabinDescription: 1,
          totalEndorsePrice: 2,
          baggageDescription: 3,
          doNotReturnMileage: 4,
          mailType: -2
        },
        a = this.data,
        o = a.productTypeConfigList,
        r = a.trafficInfos,
        s = !0;
      if ("FF" == this.data.transferType) {
        var c = 0,
          l = 0;
        e.map((function(e, a) {
          var o = n({}, e.firstSeat, {
              airlineCode: (r[0] || {}).airlineCode
            }),
            u = n({}, e.secondSeat, {
              airlineCode: (r[1] || {}).airlineCode
            }),
            d = t.handleMap(i, o),
            f = t.handleMap(i, u),
            h = t.handleTotalMap(i, e),
            g = [],
            m = p.shortObj(e, "shelfDetails.0", {}),
            v = p.shortObj(m, "productCategories.0.products.0", {}),
            T = p.shortObj(v, "configText", {}),
            y = p.shortObj(v, "extendInfo.configTextList", {}),
            k = p.shortObj(v, "configText.packSellTitles", []);
          if (e.packageSalePrice = v.salePrice || 0, e.productName = v.productName || "", e.packageLabel = v.packageLabel || T.packageLabel || "", e.packagePointSummary = v.packagePointSummary || T.packagePointSummary || [], e.salePointSummary111 = y.salePointSummary111 || "", e.recommendPoint = y.recommendPoint || T.recommendPoint || "", e.requestId = m.uuid || "", e.seatInfo = [d, f], e.seatAll = h, e.packageList = t.handlePakageInfo(e), t.data.giftpackAb && k && 2 == k.length && (e.packageInfo = {
              packageDescription: k[0].icon,
              packageSellingPoint: k[0].text,
              packageBenefits: k[1].icon,
              packageRecommendedSellingPoint: k[1].text
            }), e.packageList && e.packageList.length) {
            var b = (e.firstSeat && e.firstSeat.dynamicPackageInfo || {}).ancillaryProduct || {};
            p.pushEvent("book1.5_空空页面", {
              shelves: b.shelfCode || "",
              sku: b.skuCode || "",
              price: b.salePrice || ""
            }, "打包舱位有效曝光", "xcx_1")
          }
          e.portServices && e.portServices.length && (g = g.concat(e.portServices));
          var P = g.filter((function(e) {
            return e && e.serviceName
          }));
          P.length && P.map((function(e) {
            e.tagName = e.serviceName
          })), e.enjoyList = P, 1 == e.productGroupType ? c++ : l++, e.rank = 1 == e.productGroupType ? c : l, e.limitTagsLen = (e.limitTags || []).map((function(e) {
            return e.tagDisplay
          })).join("").length;
          var S = e.ancillaryActivities || [],
            C = e.marketingActivitities || [];
          e.packageStatus = S.length > 0 || (P || []).length || C.length > 0;
          var x = C.map((function(e) {
              return e.tag
            })).join("").length,
            F = S.map((function(e) {
              return e.activityName
            })).join("").length,
            w = (P || []).map((function(e) {
              return e.tagName
            })).join("").length;
          e.packageLen = x + F + w, e.trueUnionFlightFlag || !e.trueUnionFlightFlag && (e.packageSalePrice || 2 == e.saleModel) || (s = !1), g.find((function(e) {
            return e && "TRANS_NO_WARRY" == e.serviceType
          })) && (s = !1), e.packageSalePrice && t.pushFFFlightEvent({
            action: "hxb15-flightservice-show",
            item: e
          })
        }));
        var d = [];
        if ((o.length || e.find((function(e) {
            return 1 == e.saleModel
          }))) && e.map((function(e) {
            e.showLCShelf = !1, e.showQJpick = !1, 2 == t.data.flightProductSystem ? 1 == e.saleModel && (e.showLCShelf = !0, d.push(e), p.pushEvent("newhxkk-book15xuangou-show")) : o.map((function(t) {
              1 == e.productGroupType && 1 == t.productGroupType && e.productType == t.productType ? (e.showLCShelf = !0, d.push(e), p.pushEvent("newhxkk-book15xuangou-show")) : 2 == e.productGroupType && 2 == t.productGroupType && e.productType == t.productType && (d.push(e), e.showLCShelf = !0, p.pushEvent("newhxkk-book15xuangou-show"))
            }))
          })), this.setData({
            combinationFFSeats: e,
            hasFlightChangeFreeRefund: s
          }), d.length) {
          var f = this.data.trafficInfos || [],
            h = p.shortObj(f, "0.fromCity", ""),
            g = p.shortObj(f, "1.toCity", ""),
            m = p.shortObj(f, "0.toCity", ""),
            v = u.trainStore.getStore("tTraceId");
          d.forEach((function(e) {
            p.pushEvent("book1.5_空空页面", {
              dcity: h,
              acity: g,
              zzcity: m,
              allprice: e.totalTicketPrice || "",
              price: e.packageSalePrice || "",
              name: e.productName || "",
              traceid: v,
              productType: e.productType || ""
            }, "book1.5选购产品位有效曝光", "xcx_1")
          }))
        }
        this.triggerEvent("flightChangeFreeRefund", {
          hasFlightChangeFreeRefund: s
        })
      }
    },
    handlePakageInfo: function(e) {
      var t = this.data.trafficInfos,
        i = [],
        a = e.premiumGiftPackAirDesc || {},
        o = (a.content || []).map((function(e) {
          var t = {
            text: e,
            linkText: ""
          };
          return e.indexOf("||") && (t.text = e.split("||")[0], t.linkText = e.split("||")[1]), t
        }));
      return i.push({
        title: a.title || "￥" + e.totalTicketPrice + "机票",
        subTitle: a.salePoint || [t[0].fromCity + "-" + t[1].toCity, "比单买省钱"],
        contentList: o,
        popImage: s.assetsHost + "/trainwechat/hx/gift-bg.png",
        image: s.assetsHost + "/wisdomtravel/hxmix/ff_pf_icon.svg",
        isTicket: !0
      }), e.book15TransitDesc && e.book15TransitDesc.title && i.push({
        title: e.book15TransitDesc.title,
        subTitle: ["航变保障，安心出行"],
        contentList: e.book15TransitDesc.content,
        image: s.assetsHost + "/wisdomtravel/hxmix/ff_pf_icon.svg",
        isRefund: !0
      }), e.subSkuInfos && e.subSkuInfos.forEach((function(t) {
        if ("9049" != t.categoryType && t.productDetail) {
          var a = JSON.parse(t.productDetail),
            o = "";
          "9011" == a.categoryType && a.insuranceInfo && !1 === a.insuranceInfo.multi && (o = "×2");
          var n = {
            title: a.productName,
            count: o,
            content: a.productDescription,
            image: t.icon ? t.icon : ""
          };
          "9033" == t.cateCode && Number(a.marketPrice) > 0 ? n.title = "￥" + a.marketPrice + a.categoryName : Number(a.salePrice) > 0 && (n.title = "￥" + a.salePrice + n.title);
          var r = a.configTextList || {};
          n.image = r.ImgiconUrl || "", n.title = a.productName || "", n.subTitle = [], "9011" == a.categoryType && a.copyList && a.copyList.length && (n.copyList = a.copyList || [], n.content && delete n.content), t.cateCode + "_" + t.cateSubCode == "9011_5" ? n.subTitle = e.salePointSummary111 && e.salePointSummary111.split("|") || [] : "9033" == t.cateCode ? n.subTitle = a && a.salePointSummary && a.salePointSummary.split("|") : t.cateCode + "_" + t.cateSubCode == "9011_30" ? (n.title = r.proRightsName, n.subTitle = r.salePointSummary && r.salePointSummary.split("|"), n.content = r.proIntroduce || "") : "9030" == t.cateCode && (a.bindAllSegment && (n.count = "x2"), n.image = s.assetsHost + "/trainwechat/icon/gift-coupon-bg.png"), n.popImage = n.image, n.image = r.packHeadImgUrl, "9033" == t.cateCode && Number(a.marketPrice) > 0 ? n.title = "￥" + a.marketPrice + a.categoryName : Number(a.salePrice) > 0 && (n.title = "￥" + a.salePrice + n.title), n.cateCode = t.cateCode, n.cateName = t.cateName, n.outName = t.outName, n.salePrice = t.salePrice, n.marketPrice = t.marketPrice, (e.trueUnionFlightFlag || "9011" != t.cateCode || "30" != t.cateSubCode || "延误免费改" != t.cateName) && i.push(n)
        }
      })), 1 == i.length && (i = []), i
    },
    handleMap: function(e, t, i) {
      var a = t.bolded,
        o = [],
        n = {
          0: "全额发票",
          1: "全额行程单",
          2: "none"
        };
      for (var r in e) switch (r) {
        case "cabinDescription":
          var s = t[r];
          i && s && s.indexOf("折") > -1 && (s = s.replace(/\d+(\.\d+)?折/, "").trim()), o.push({
            tt: e[r],
            td: s
          });
          break;
        case "totalEndorsePrice":
          if (i) {
            var c = "",
              l = "",
              u = "";
            if (t.lowestRefundPrice)
              if (t.lowestEndorsePrice)
                if ("0" === t.lowestRefundPrice && "0" === t.lowestEndorsePrice) l = c = "提前退改免费", u = "txt";
                else if ("0" === t.lowestRefundPrice) c = "提前退票免费", u = "txt", l = "退改¥" + t.lowestEndorsePrice + "起";
            else if ("0" === t.lowestEndorsePrice) c = "提前改签免费", l = "退改¥" + t.lowestRefundPrice + "起", u = "txt";
            else {
              var d = 0;
              d = t.lowestRefundPrice && t.lowestEndorsePrice ? Number(t.lowestRefundPrice) > Number(t.lowestEndorsePrice) ? t.lowestEndorsePrice : t.lowestRefundPrice : t.lowestRefundPrice || t.lowestEndorsePrice, c = d = Number(d) || 0, l = "退改¥" + d + "起"
            } else l = c = "不可改签", u = "txt";
            else l = c = "不可退订", u = "txt";
            o.push({
              tt: e[r],
              type: u,
              td: c,
              td2: l || ""
            })
          } else {
            var p = t.lowestRefundPrice && t.lowestEndorsePrice ? Number(t.lowestRefundPrice) > Number(t.lowestEndorsePrice) ? t.lowestEndorsePrice : t.lowestRefundPrice : t.lowestRefundPrice || t.lowestEndorsePrice;
            (p = Number(p) || 0) ? o.push({
              tt: e[r],
              td: "退改¥" + p + "起"
            }): o.push({
              tt: e[r],
              td: "查看退改签"
            })
          }
          break;
        case "baggageDescription":
          var f = t[r] || "查看行李额";
          "string" == typeof f && (f = f.includes("kg") ? f.toLocaleUpperCase() : f), t[r] && -1 == t[r].indexOf("无免费托运") ? o.push({
            tt: e[r],
            td: f
          }) : o.push({
            tt: e[r],
            td: f,
            icon: !0,
            tss: a ? "highlight" : ""
          });
          break;
        case "doNotReturnMileage":
          (1 == t[r] || "不累计同程里程" == t[r]) && o.push({
            tt: e[r],
            td: "不累计同程里程",
            icon: !0
          });
          break;
        case "mailType":
          var h = t[r];
          if (h || 0 === h) {
            "9C" === t.airlineCode && (h = 0);
            var g = n[h];
            g && o.push({
              tt: e[r],
              td: g
            })
          }
      }
      return o
    },
    handleTotalMap: function(e, t) {
      var i = this.data.trafficInfos || [],
        a = this.handleMap(e, n({}, t.firstSeat, {
          airlineCode: (i[0] || {}).airlineCode
        }), !0),
        o = this.handleMap(e, n({}, t.secondSeat, {
          airlineCode: (i[1] || {}).airlineCode
        }), !0),
        r = [];
      return a.forEach((function(e, i) {
        var a = "",
          n = o.find((function(t) {
            return t.tt === e.tt
          })) || {};
        if (3 === e.tt) {
          var s = function(e) {
            return !!e && e.indexOf("无免费托运") > -1
          };
          n.td !== e.td && n.td ? r.push({
            tt: e.tt,
            tds: [{
              td: e.td,
              noneStyle: s(e.td),
              tss: e.tss
            }, {
              td: n.td,
              noneStyle: s(n.td),
              tss: n.tss
            }]
          }) : r.push({
            tt: e.tt,
            td: e.td,
            noneStyle: s(e.td),
            tss: e.tss
          })
        } else if (2 === e.tt) {
          var c = e;
          if ("txt" === c.type || "txt" === n.type) {
            var l = ["不可改签", "不可退订"],
              u = ["提前退改免费", "提前退票免费", "提前改签免费"],
              d = ["提前退票免费", "提前改签免费"];
            l.includes(c.td) || l.includes(n.td) ? a = n.td === c.td ? c.td : "部分" + (l.includes(c.td) ? c.td : n.td) : (u.includes(c.td) || u.includes(n.td)) && (a = n.td === c.td || "提前退改免费" === n.td && d.includes(c.td) ? c.td : "提前退改免费" === c.td && d.includes(n.td) ? n.td : u.includes(c.td) ? n.td2 : c.td2)
          } else if (c && n && c.td && n.td && c.td > 0 && n.td > 0) {
            var p = (Number(t.firstSeat.lowestRefundPrice) || 0) + (Number(t.secondSeat.lowestRefundPrice) || 0),
              f = (Number(t.firstSeat.lowestEndorsePrice) || 0) + (Number(t.secondSeat.lowestEndorsePrice) || 0);
            a = "退改¥" + (p > f ? f : p) + "起"
          }
          r.push({
            tt: 2,
            td: a
          })
        } else 1 === e.tt ? (a = e.td === n.td ? e.td : e.td + "+" + n.td, t.cabinDescriptionALL = a) : 4 === e.tt && "不累计同程里程" === e.td ? r.push({
          tt: 2.5,
          td: e.td,
          noneStyle: !0
        }) : -2 === e.tt && (n.td !== e.td && n.td ? r.push({
          tt: e.tt,
          tds: [{
            td: e.td,
            noneStyle: !1
          }, {
            td: n.td,
            noneStyle: !1,
            transparentStyle: !!e.td
          }]
        }) : "none" !== e.td && r.push({
          tt: e.tt,
          td: e.td,
          noneStyle: !1
        }))
      })), r.find((function(e) {
        return 2.5 === e.tt
      })) || o.forEach((function(e, t) {
        4 === e.tt && "不累计同程里程" === e.td && r.push({
          tt: 2.5,
          td: e.td,
          noneStyle: !1
        })
      })), r = r.sort((function(e, t) {
        return t.tt - e.tt
      }))
    },
    setScrollObserver: function(e) {
      var t = this;
      this.triggerEvent("setScrollObserver", {
        fn: function(e) {
          t.setData({
            transferFFfixed: e
          })
        }
      })
    },
    checkDetail: function(e) {
      var t = this,
        i = e.detail,
        a = i.seatInfo,
        o = i.product,
        n = i.shelfDetailList;
      this.setData({
        totalTicketPrice: a.totalTicketPrice,
        shelfSalePrice: o.salePrice,
        shelfProductName: o.productName,
        selectSeatInfo: a,
        productList: n
      }), this.shelfPop = this.selectComponent("#shelfPop"), this.shelfPop && this.shelfPop.setConfig({
        boxStyle: "z-index:110;height: calc(90vh - 128px);",
        closeFn: function() {
          t.setData({
            tabIdx: 0
          })
        }
      }).showPopMasker()
    },
    selectShelfFunc: function(e) {
      var t = e.currentTarget.dataset.index;
      this.setData({
        tabIdx: t
      })
    },
    pushFFshelfEvt: function(e, t) {
      var i = t.channelShelf && t.channelShelf.length ? t.channelShelf[0].skuCode : "",
        a = {
          trafficType: t.trueUnionFlightFlag ? 1 : 2,
          ShipType: t.productGroupType,
          skucode: i
        };
      p.pushEvent(e, a)
    },
    jump: function(e) {
      var t = e.currentTarget.dataset.url;
      if (t) {
        var i = t.split(".").pop().split("?").shift().toLowerCase();
        ["doc", "docx", "xls", "xlsx", "ppt", "pptx", "pdf"].indexOf(i) > -1 && (wx.showLoading(), wx.downloadFile({
          url: t,
          success: function(e) {
            wx.hideLoading(), wx.openDocument({
              filePath: e.tempFilePath,
              success: function() {},
              fail: function() {}
            })
          },
          fail: function() {
            wx.hideLoading()
          }
        }))
      }
    },
    viewGiftDesc: function(e) {
      var t = e.currentTarget.dataset.index,
        i = "giftBagTab0";
      t > 1 && (i = "giftBagTab" + (t - 1)), this.setData({
        activeIndex: t,
        scrollIntoView: i
      })
    },
    closeGiftPop: function() {
      var e = this.selectComponent("#giftBagTips");
      e && e.hidePopMasker()
    },
    viewRule: function(e) {
      var t = (((e || {}).currentTarget || {}).dataset || {}).info;
      if (t) {
        var i = this.selectComponent("#seatingFFandFT");
        i && i.initBaggageStatementUrl("", t)
      }
    },
    showAirChangeTips: function(e) {
      var t = (e || {}).detail || {},
        i = t.transferNotice,
        a = t.origin;
      this.setData({
        "transferInfo.origin": a,
        "transferInfo.text": i
      });
      var o = this.selectComponent("#transferInfoPop");
      o && o.setConfig({
        closeTouch: !0,
        closeStyle: "left: 12rpx; bottom: 12rpx;",
        headStyle: "padding-top: 46rpx;",
        zIndex: 110,
        buttons: [{
          txt: "我知道了"
        }]
      }).show()
    },
    pushFFFlightEvent: function(e) {
      var t = e.action,
        i = void 0 === t ? "" : t,
        a = e.value,
        o = void 0 === a ? {} : a,
        r = e.item,
        s = void 0 === r ? {} : r;
      if (s.shelfDetails && s.shelfDetails.length || s.isSingleTicket) {
        var l = this.selectComponent("#seatingFFandFT"),
          u = n({}, o, {
            ticketPrice: p.shortObj(s, "totalTicketPrice", ""),
            popIncrements: s.isSingleTicket ? "" : function() {
              var e = p.shortObj(s, "shelfDetails.0", {}),
                t = p.shortObj(e, "productCategories.0.products.0", {});
              return {
                skuCode: t.skuCode || "",
                spuCode: t.spuCode || "",
                categoryType: t.categoryType || "",
                salePrice: t.salePrice || "",
                shelfCode: e.shelfCode || ""
              }
            }(),
            productType: s.productType || "",
            traceId: c.default.traceId,
            requestId: s.requestId,
            trueUnionFlightFlag: s.trueUnionFlightFlag,
            tripSegments: l && l.getRouteInfo(s)
          });
        p.pushEvent(i, u)
      }
    },
    showbtmPriceTips: function(e) {
      var t = this,
        i = e.detail || {};
      this.setData({
        flightBtmPriceDescribe: i
      }, (function() {
        t.btmPriceTips = t.selectComponent("#btmPriceTips"), t.btmPriceTips && t.btmPriceTips.setConfig({
          closeTouch: !0,
          zIndex: 110,
          title: i.title || "价格说明",
          buttons: [{
            txt: "我知道了"
          }]
        }).show()
      }))
    },
    showMorePcks: function(i) {
      var a = this;
      return t(e().mark((function t() {
        var o, n, r, s, c;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              o = i.detail, n = o.info, o.index, r = getCurrentPages(), s = r[r.length - 1], c = [n.firstSeat.tag, n.secondSeat.tag], s.getFFChangeCombinSeat((function(e, t) {
                a.setData({
                  packageInfo: n,
                  changeProducts: {
                    changeCombinationSeats: t,
                    packageInfo: n,
                    singleTicket: e
                  }
                }), a.giftBagChange = a.selectComponent("#giftBagChangeV2"), a.giftBagChange && a.giftBagChange.setConfig({
                  popBgColor: "#EFF1F4;"
                }), a.giftBagChange && a.giftBagChange.showPopMasker();
                var i = a.selectComponent("#changeFFServiceV2");
                i && i.traceOnShow()
              }), c, n.index), a.pushFFFlightEvent({
                action: "hxb15-flightservice-overlay-show",
                item: n || {}
              });
            case 6:
            case "end":
              return e.stop()
          }
        }), t, a)
      })))()
    },
    bookYxPackCabin: function(e) {
      var t = this,
        i = e.detail.item;
      this.closeGiftChangePop(), i._eventAction = "服务选择点击订拦截曝光", this.bookFFTap(i, (function(e) {
        var a = i.shelfDetails && i.shelfDetails.length ? 1 : 2,
          o = {
            provisionalorder: e.serialId,
            clicklocation: a,
            scene: 2
          };
        t.clickYudingEvent(i, o);
        var n = t.selectComponent("#changeFFServiceV2");
        n && n.traceOnClick(!1, i, e.serialId), p.pushEvent("book1.5_空空页面", {
          type: 1 === a,
          name: 1 === a ? i.packAdvantage ? i.packAdvantage.name : i.productName : "",
          price: 1 === a ? i.packAdvantage ? i.packAdvantage.salePrice : i.packageSalePrice : "",
          allprice: i.ticketPriceAfterPreferential || i.totalTicketPrice || "",
          traceid: u.trainStore.getStore("tTraceId")
        }, "服务选择点击订", "xcx_1")
      }))
    },
    checkYxPackDetail: function(e) {
      this.giftBagTips = this.selectComponent("#giftBagTips"), this.giftBagTips && this.giftBagTips.setConfig({
        boxStyle: "z-index:110;height: calc(90vh - 128px);"
      });
      var t = e.detail.item,
        i = void 0 === t ? {} : t;
      p.pushEvent("book1.5_空空页面", {
        name: i.productName || "",
        price: i.packageSalePrice || "",
        traceid: u.trainStore.getStore("tTraceId")
      }, "加购礼包说明点击", "xcx_1"), this.giftBagTips && this.giftBagTips.showPopMasker(), p.pushEvent("book1.5_空空页面", {
        allprice: i.ticketPriceAfterPreferential || i.totalTicketPrice || "",
        name: i.productName || "",
        price: i.packageSalePrice || "",
        traceid: u.trainStore.getStore("tTraceId")
      }, "礼包说明弹窗曝光", "xcx_1")
    },
    closeGiftChangePop: function(e) {
      var t = this.selectComponent("#giftBagChangeV2");
      if (t && t.hidePopMasker(), e) {
        var i = this.selectComponent("#changeFFServiceV2");
        i && i.traceOnClick(!0)
      }
    },
    show12306AddValueSelectPop: function() {
      var e = this.selectComponent("#addValueTTChange");
      e && e.setConfig({
        title: "",
        zIndex: 110,
        showTouchBar: !1,
        headStyle: "padding: 46rpx 0 16rpx 0;",
        buttons: []
      }).show()
    },
    showDisCountDetail: function(e) {
      var t = e.detail,
        i = t.item,
        a = t.index;
      if (console.log(i, a), i && i.subsidy) {
        this.setData({
          showDesc: !1,
          disCountDetailInfo: i
        });
        var o = this.selectComponent("#disCountDetail");
        o && o.setConfig({
          closeTouch: !0,
          closeStyle: "left: 12rpx; bottom: 12rpx;",
          headStyle: "padding-top: 46rpx;",
          boxStyle: "overflow: inherit; z-index: 121; background-color: #EFF1F4;",
          zIndex: 110
        }).show()
      }
    },
    handleShowDesc: function() {
      this.setData({
        showDesc: !0
      })
    },
    showDetail: function(e) {
      var t = e.detail.type;
      if (this.data.boo15SameTrainDuomaiConfig && this.data.boo15SameTrainDuomaiConfig[t]) {
        var i = this.data.boo15SameTrainDuomaiConfig[t].detailImages;
        this.setData({
          detailImages: i
        });
        var a = this.selectComponent("#sameTrainDuomaiDetail");
        a && a.setConfig({
          closeTouch: !0,
          closeStyle: "left: 12rpx; bottom: 12rpx;",
          boxStyle: "overflow: inherit; z-index: 121;background-color: #EFF1F4;",
          zIndex: 110,
          buttons: [{
            txt: "知道了"
          }]
        }).show()
      }
    },
    pushFFEventSeatClick: function(e) {
      var t = this.data,
        i = t.kongkongB15service,
        a = t.transferServiceConfig,
        o = void 0 === a ? {} : a,
        r = t.enjoyListByTI,
        s = void 0 === r ? [] : r,
        l = this._minPriceSeat;
      if (!l) {
        var u = this.data.combinationSeats || [];
        l = u.reduce((function(e, t) {
          return (e.ticketPriceAfterPreferential || e.totalTicketPrice) > (t.ticketPriceAfterPreferential || t.totalTicketPrice) ? t : e
        }), u[0]), this._minPriceSeat = l
      }
      var d = e || {},
        f = d.firstSeat,
        h = d.secondSeat,
        g = d.ticketPriceAfterPreferential,
        m = d.totalTicketPrice,
        v = d.productType,
        T = d.trueUnionFlightFlag,
        y = d.saleModel,
        k = g || m,
        b = (f && f.dynamicPackageInfo || {}).ancillaryProduct || {},
        P = {
          emptycabin: [f.cabinDescription, h.cabinDescription],
          allprice: k,
          isdabao: 2 === y,
          lowprice: k <= l.ticketPriceAfterPreferential ? "是" : "否",
          productType: v,
          airtype: T ? "真联程" : "假联程",
          traceid: c.default.traceId,
          label: this.data.options.label || "",
          trafficsource: "2" == this.data.options.isFromFlight,
          shelves: b.shelfCode || "",
          sku: b.skuCode || "",
          price: b.salePrice || ""
        };
      if (i) {
        var S = e.seatAll,
          C = void 0 === S ? [] : S,
          x = e.ancillaryActivities,
          F = void 0 === x ? [] : x,
          w = e.enjoyList,
          I = void 0 === w ? [] : w,
          D = e.marketingActivitities,
          B = void 0 === D ? [] : D,
          E = F.map((function(e) {
            return e.activityName
          })).concat(I.map((function(e) {
            return e.tagName
          }))).concat(B.map((function(e) {
            return e.tag
          }))).join(",");
        P = n({}, P, {
          WarningContent: C.map((function(e) {
            return e.td
          })).join("/"),
          topServiceContent: o.displayText + "+" + s.map((function(e) {
            return e.serviceName
          })).join(","),
          serviceContent: E
        })
      }
      p.pushEvent("book1.5_空空页面", P, "空空号位选择", "xcx_1")
    },
    pushFFFailEvent: function(e) {
      var t = e || {},
        i = t.errorCode,
        a = t.errorMessage,
        o = t.productType,
        n = t.airtype,
        r = t._eventAction,
        s = this.data.isFromFlight,
        c = {
          trafficsource: ["1", "2"].includes(s),
          traceid: u.trainStore.getStore("tTraceId") || "",
          code: i || "",
          reason: a || "",
          productType: o,
          airtype: n
        };
      p.pushEvent("book1.5_空空页面", c, r || "号位选择拦截曝光", "xcx_1")
    }
  }
});