require("../../../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function i(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, i) {
      return function a(r, n) {
        try {
          var o = t[r](n),
            c = o.value
        } catch (e) {
          return void i(e)
        }
        return o.done ? void e(c) : Promise.resolve(c).then((function(e) {
          a("next", e)
        }), (function(e) {
          a("throw", e)
        }))
      }("next")
    }))
  }
}
var a = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var i = arguments[t];
      for (var a in i) Object.prototype.hasOwnProperty.call(i, a) && (e[a] = i[a])
    }
    return e
  },
  r = t(require("../../../common/js/config")),
  n = require("../../../common/js/api/common"),
  o = require("../../../common/js/api/index"),
  c = require("../../../common/js/math"),
  s = require("../../../common/js/trackEvent"),
  f = require("../../../common/js/util"),
  u = require("../../../../../mergeTraincommon/new/store/store"),
  l = t(require("../../behaviors/airportSubsidiesAdBehavior")),
  d = require("../../../../../mergeTraincommon/script/tUtil"),
  h = (require("../../../../../../util/regenerator-runtime.js"), require("../../../../../mergeTraincommon/script/user.js"));
Component({
  behaviors: [l.default],
  properties: {
    feedbackParams: Object,
    transferServiceConfig: Object,
    kongkongB15service: Boolean,
    hasFlightChangeFreeRefund: Boolean,
    options: {
      type: Object,
      value: {}
    },
    gnmxyhjgc1AB: {
      type: Boolean,
      value: !1
    },
    giftpackAb: {
      type: Boolean,
      value: !1
    },
    transferType: String,
    isFromFlight: String,
    book1MinPrice: String,
    outRefid: {
      type: String,
      value: ""
    },
    minPriceFlightProduct: {
      type: Object,
      value: null,
      observer: function(e) {
        var t = this.data.transferType;
        ("FT" === t || "TF" === t) && e && e.adultTicketPrice && this.pushCommonEvent("hx-new-zxxz-zhzx-dcjp-show")
      }
    },
    combinationSeats: {
      type: Array,
      value: [],
      observer: function(e) {
        var t = this,
          i = this,
          r = this.data,
          n = r.flag,
          o = r.refreshFlag,
          s = r.minPriceFlightProduct,
          f = r.transferType,
          u = r.isFromFlight,
          l = 0,
          d = 0;
        if (this.getBtmTips(), e && e.map((function(e, i) {
            var a = 0,
              r = 0;
            return e.firstSeat.ownerType && "F" === e.firstSeat.ownerType ? a = (0, c.add)(a, e.firstSeat.seats) : r = (0, c.add)(r, e.firstSeat.seats), e.secondSeat.ownerType && "F" === e.secondSeat.ownerType ? a = (0, c.add)(a, e.secondSeat.seats) : r = (0, c.add)(r, e.secondSeat.seats), e.flightRest = a, e.trainRest = r, e.restMin = Math.min(a, r), e.index = i + 1, e.serviceDescArr = t.getServiceDescArr(e), l = (0, c.add)(l, r), d = (0, c.add)(d, a), (e.firstSeat.deductInfo || e.secondSeat.deductInfo) && (e.deductInfo = e.firstSeat.deductInfo || e.secondSeat.deductInfo), e
          })), n || this.setData({
            flag: !0
          }), n && e && e.length) {
          var h = [],
            g = this.data,
            m = g.flightProducts,
            p = g.planCode,
            y = g.refId,
            T = [];
          m && m.map((function(e) {
            e && e.map((function(e) {
              T.push(e.name)
            }))
          })), e.forEach((function(e, i) {
            var a = e.marketingActivitities && Array.isArray(e.marketingActivitities) && e.marketingActivitities.map((function(e) {
                return "mz" == e.activeType && T.push(e.tag)
              })) || [],
              r = {
                index: e.index,
                seats: [e.firstSeat.seatName || e.firstSeat.cabinDescription, e.secondSeat.seatName || e.secondSeat.cabinDescription],
                price: e.totalTicketPrice,
                reduceAmount: e.reduceAmount,
                marketingTag: T.concat(a),
                outrefId: t.data.outRefid,
                ruleCode: [e.firstSeat.fareRule && e.firstSeat.fareRule.ruleCode || "00000", e.secondSeat.fareRule && e.secondSeat.fareRule.ruleCode || "00000"],
                productType: e.productType || "",
                subsidyTag: e.deductInfo ? e.deductInfo.labelPrefix + "¥" + e.deductInfo.deduction : ""
              };
            2 == u && "FF" === f && (r.productType = e.productType || ""), ["FT", "TF"].indexOf(f) > -1 && e.cashBackByAirActivity && e.cashBackByAirActivity.cashBackAmount && (r.cashBack = e.cashBackByAirActivity.cashBackAmount), r.baggage = [], r.baggage[0] = e.firstSeat && e.firstSeat.baggageDescription || "", r.baggage[1] = e.secondSeat && e.secondSeat.baggageDescription || "", r.refund = [], r.refund[0] = e.totalRefundPrice && "退改" + e.totalRefundPrice + "起" || "";
            var n = 0;
            if (e.isShowCashShortLine = e.cashBackByAirActivity && e.cashBackByAirActivity.cashBackAmount > 0 || e.reduceAmount > 0, m && Array.isArray(m) && e.marketingActivitities && Array.isArray(e.marketingActivitities)) {
              var o = m[i] || [],
                c = (e.marketingActivitities || []).filter((function(e) {
                  return "mz" == e.activeType
                }));
              n = o.length + (c || []).length
            }
            e.cashDisplayClass = "", e.isShowCashShortLine && 1 === n ? e.cashDisplayClass = "cash-show-list-single" : (e.isShowCashShortLine && n > 1 || e.deductInfo) && (e.cashDisplayClass = "cash-show-list-line"), e.activityNum = n, r.revenueTag = (e.ancillaryActivities || []).reduce((function(e, t) {
              return "9063" !== t.categoryType || e.some((function(e) {
                return e.activityCode === t.activityCode
              })) || e.push(t), e
            }), []).map((function(e) {
              return e.activityName
            })), h.push(r)
          }));
          var v = {
            trafficType: f,
            refId: y,
            planCode: p,
            outrefId: this.data.outRefid
          };
          this.pushCommonEvent("wx-zuoxixuanzenew-zuoxi1-show", a({}, v, {
            seatList: h
          }))
        }!n || e && e.length && l && (!o || d) || (d ? wx.showModal({
          title: "温馨提示",
          content: "当前火车票座席已售空，建议您单独预订机票或选购其他推荐方案",
          confirmText: "仅订机票",
          cancelText: "其它方案",
          confirmColor: "#06C584",
          cancelColor: "#333333",
          success: function(e) {
            e.confirm ? i.goFlight(s && s.redirectUrl + "&refid=1951223336") : e.cancel && wx.navigateBack()
          }
        }) : (this.pushCommonEvent("hx-new-zxxz-ypjy-tk-show", {
          trafficType: f
        }), wx.showModal({
          title: "舱位已售空",
          content: "当前航班舱位已售空，请选购其它推荐方案",
          confirmText: "我知道了",
          confirmColor: "#06C584",
          showCancel: !1,
          success: function(e) {
            wx.navigateBack()
          }
        }))), this.setData({
          combinationSeatsInfo: e,
          refreshFlag: !1
        })
      }
    },
    trafficInfos: Array,
    selfChooseCombinationSeats: {
      type: Array,
      value: []
    },
    refId: String,
    planCode: String,
    flightCabinRefreshTime: {
      type: Number,
      value: 0
    },
    visitPageTimeStamp: Number,
    activeType: {
      type: Number,
      value: 1
    },
    combinationFFSeats: {
      type: Array,
      value: [],
      observer: function(e) {
        var t = this.data,
          i = t.transferType,
          r = t.refId,
          n = t.planCode,
          o = (t.book1MinPrice, t.trafficInfos),
          c = 0;
        if (e && e.length) {
          this.getBtmTips(), c = e[0].totalTicketPrice;
          for (var s = 0; s < e.length; s++) {
            var f = e[s] || {},
              u = e[s].marketingActivitities || [];
            c = Math.min(c, f.totalTicketPrice), u.length && u.forEach((function(e) {
              e && e.tag && d.pushEvent("hxwx-new-zxxz-yxbq-show", {
                trafficType: i,
                marketingtab: e.tag,
                refId: r,
                planCode: n
              })
            }))
          }
        }
        if (e && e.length) {
          var l = this.data,
            h = l.isFromFlight,
            g = l.planCode,
            m = l.refId,
            p = l.childBabyCount,
            y = "FF" === this.data.transferType && "2" === h,
            T = e.map((function(e, t) {
              var i = {
                index: t + 1,
                seats: [e.firstSeat.cabinDescription, e.secondSeat.cabinDescription],
                price: e.totalTicketPrice,
                studentPrice: e.totalTicketPrice - e.studentReduceAmount,
                ruleCode: [e.firstSeat.fareRule && e.firstSeat.fareRule.ruleCode || "00000", e.secondSeat.fareRule && e.secondSeat.fareRule.ruleCode || "00000"],
                productType: e.productType || "",
                qzTag: e.ffDeductInfo && e.ffDeductInfo.deduction ? 2 : e.marketingSubsidy ? 1 : "",
                Tag: e.reduceAmountText || "",
                deductPrice: e.ffDeductInfo && e.ffDeductInfo.deduction ? e.ffDeductInfo.deduction : 0
              };
              if (y && (i.averagePrice = e.avgTicketPrice), e.seatInfo && e.seatInfo.length) {
                var a = e.seatInfo[0] || [],
                  r = e.seatInfo[1] || [],
                  n = a[1] || {},
                  o = r[1] || {},
                  c = a[2] || {},
                  s = r[2] || {};
                i.refund = [n.td || "", o.td || ""], i.baggage = [c.td || "", s.td || ""]
              }
              return i.reduceAmount = e.totalDiscount || 0, i.marketingTag = e.marketingActivitities && e.marketingActivitities.map((function(e) {
                return e.tag
              })), i.revenueTag = (e.ancillaryActivities || []).reduce((function(e, t) {
                return "9063" !== t.categoryType || e.some((function(e) {
                  return e.activityCode === t.activityCode
                })) || e.push(t), e
              }), []).map((function(e) {
                return e.activityName
              })), i
            })),
            v = (o || []).map((function(e) {
              return e.trafficNo
            })).join(","),
            S = {
              trafficType: "FF",
              plancode: g,
              refid: m,
              outrefId: this.data.outRefid,
              flightNo: v
            };
          y && Object.assign(S, a({}, p)), d.pushEvent("wx-zuoxixuanzenew-zuoxi1-show", a({}, S, {
            seatList: T,
            internationalTraffic: this.data.isLaosTrain
          }))
        }
      }
    },
    flightProducts: {
      type: Array,
      value: []
    },
    fromPassengerType: {
      type: Number,
      value: 0
    },
    childBabyCount: {
      type: Object,
      value: {}
    },
    isLaosTrain: {
      type: Boolean,
      value: !1
    },
    huixingSceneChange: String,
    isFlightTimeChange: Boolean,
    flightProductSystem: Number,
    ftButieganzhiAB: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    flag: !1,
    refreshFlag: !1,
    combinationSeatsInfo: [],
    shelfFFInfo: [],
    packageSelectionAB: !1,
    defaultShelfInfo: {
      type: "normal",
      productName: "无航空保障",
      isNewStyle: !0,
      textList: {
        salePointSummary1: "意外无保障",
        salePointSummary2: "备降不理赔",
        salePointSummary3: "+¥0无安全保障"
      }
    },
    flightBtmPriceDescribe: {}
  },
  methods: {
    onFeedbackShow: function(e) {
      var t = (e.detail || {}).code,
        i = void 0 === t ? 0 : t,
        a = this.data,
        r = a.trafficInfos,
        n = a.isFromFlight,
        o = a.combinationFFSeats;
      if (r && r.length) {
        var c = {
          feedbackId: i,
          dcity: r[0].fromCity,
          acity: r[1].toCity,
          zzcity: r[0].toCity || r[0].toCityCode,
          flytime: (0, f.intMToHM)((0, f.timeDiff)(r[0].fromDateTime, r[1].toDateTime)),
          zztime: (0, f.intMToHM)((0, f.timeDiff)(r[0].toDateTime, r[1].fromDateTime)),
          trafficsource: ["1", "2"].includes(n),
          fnumber: r[0].trafficNo || "",
          snumber: r[1].trafficNo || "",
          ftime: r[0].fromDateTime || "",
          rtime: r[1].toDateTime || "",
          number: o.length
        };
        d.pushEvent("BOOK15", c, "空空B15问卷调研", "xcx_1")
      }
    },
    initBaggageStatementUrl: function(e, t, i) {
      var o = this,
        c = this.data,
        s = c.transferType,
        u = c.trafficInfos,
        l = c.minPriceFlightProduct,
        h = c.combinationFFSeats,
        g = "FF" === s;
      if (!e) {
        t = t || {};
        var m = h.filter((function(e) {
          return e.idx == t.idx && e.subSkuInfos
        }));
        e = {
          currentTarget: {
            dataset: {
              item: m[0]
            }
          }
        }
      }
      var p = e.currentTarget.dataset,
        y = p.item,
        T = p.onlyflight,
        v = p.pop,
        S = p.showpop,
        C = p.tagPrice,
        k = (p.type, p.tagtype);
      if (g && "li" == k && this.data.kongkongB15service) {
        var x = (y.ancillaryActivities || []).map((function(e) {
            return e.activityName
          })).concat((y.enjoyList || []).map((function(e) {
            return e.tagName
          }))).concat((y.marketingActivitities || []).map((function(e) {
            return e.tag
          }))).join(","),
          b = {
            dcity: u[0].fromCity,
            acity: u[1].toCity,
            zzcity: u[0].toCity,
            flytime: (0, f.intMToHM)((0, f.timeDiff)(u[0].fromDateTime, u[1].toDateTime)),
            zztime: (0, f.intMToHM)((0, f.timeDiff)(u[0].toDateTime, u[1].fromDateTime)),
            serviceContent: x
          };
        d.pushEvent("book1.5_空空页面", b, "礼标签点击", "xcx_1")
      }
      if (g && (1 == S || C) && y && y.seatAll && y.seatAll.length) {
        var F = this.getFFEventRouteData(y),
          P = a({}, F, {
            labelprice: y.totalPreferentialPrice
          });
        d.pushEvent("book1.5_空空页面", P, "优惠标签点击", "xcx_1")
      }
      if (1 == S && y.flightReduceForPop) this.showAirportSubsidiesPop(e);
      else {
        var w = l && l.trafficSequenceProducts && l.trafficSequenceProducts[0] && l.trafficSequenceProducts[0].tag || "",
          I = [y && y.firstSeat && y.firstSeat.tag || w, y && y.secondSeat && y.secondSeat.tag || w];
        u.forEach((function(e, t) {
          e.tag = I[t], e.segmentIndex = t + 1
        }));
        var A = e.currentTarget.dataset.item,
          D = g ? A.trueUnionFlightFlag ? 5 : 4 : 1,
          B = u.filter((function(e) {
            return "F" === e.routeType
          })),
          N = {
            dcc: u[0].fromCityCode || u[1].fromCityCode,
            acc: u[1].toCityCode || u[0].toCityCode,
            segmentTags: B.map((function(e) {
              return {
                segmentType: D,
                tag: e.tag,
                segmentIndex: e.segmentIndex
              }
            })),
            tcc: u[0].toCityCode || u[1].fromCityCode || "",
            linkTrackerId: r.default.traceId,
            showType: g || T ? 4 : 3
          };
        N.showReduceInfo = y.showDiscountStreng, "FF" == s && (N.transferType = y.trueUnionFlightFlag ? 1 : y.packageSalePrice ? 2 : 3), g && y.marketingSubsidy && y.marketingSubsidy.amount ? N.discount = (y.totalDiscount || 0) + y.marketingSubsidy.amount : g && y.totalDiscount > 0 ? N.discount = y.totalDiscount : y.reduceAmount > 0 && (N.discount = y.reduceAmount);
        var E = ((((0, f.getCurrentPage)() || {}).ffAbTests || []).find((function(e) {
          return "20231024_discount" == e.expNo
        })) || {}).result;
        y.showDiscountStreng || (N.preferentials = {
          abTest: E,
          values: y.preferentialItems || []
        }, y && y.ffDeductInfo && y.ffDeductInfo.deductCode && (N.deductInfo = {
          title: y.ffDeductInfo.labelPrefix + "¥" + y.ffDeductInfo.deduction,
          content: y.ffDeductInfo.deductRemark
        })), wx.showLoading();
        var R = "FT" === this.data.transferType || "TF" === this.data.transferType,
          z = y.index || 1,
          M = (this.data.flightProducts || [])[z - 1];
        M && M.length && R && (N.tfCashbackWelfares = [
          [],
          []
        ], M.filter((function(e) {
          return 4 === e.speciallyDisplayType
        })).forEach((function(e) {
          N.tfCashbackWelfares[0].push({
            title: e.tag,
            content: e.remark
          })
        }))), y && y.deductInfo && y.deductInfo.deductCode && (N.deductInfo = {
          title: y.deductInfo.labelPrefix + "¥" + y.deductInfo.deduction,
          content: y.deductInfo.deductRemark
        });
        var L = y.ancillaryActivities || [];
        N.ancillaryWelfares = [], M && M.length && R && M.filter((function(e) {
          return 1 === e.speciallyDisplayType
        })).forEach((function(e) {
          N.ancillaryWelfares[0] || (N.ancillaryWelfares[0] = []), N.ancillaryWelfares[0].push({
            title: e.tag,
            content: e.remark
          })
        })), L.forEach((function(e, t) {
          var i = e.segmentIndex - 1;
          N.ancillaryWelfares[i] || (N.ancillaryWelfares[i] = []), N.ancillaryWelfares[i].push({
            title: e.activityName,
            content: e.activityRemark || ""
          })
        }));
        var j = y.enjoyList || [];
        if (j.length && (N.ancillaryWelfares[1] || (N.ancillaryWelfares[1] = []), j.forEach((function(e, t) {
            N.ancillaryWelfares[1].push({
              title: e.tagName,
              content: (e.serviceDesc || []).join("")
            })
          }))), ["FT", "TF"].includes(s) && y && y.remark && y.tag && (N.tfWelfares = [{
            title: y.tag,
            content: y.remark
          }]), -1 != ["FF", "FT", "TF"].indexOf(s) && (N.isHaveShareFlight = u.some((function(e) {
            return e.isCodeShareFlight
          }))), "FF" == s || R) {
          N.isTagSwitch = !!getApp().globalData.hxFlightSpeFieldHide, N.supplierInfo = {
            firstTrip: {},
            secondTrip: {}
          };
          var H = function(e, t, i) {
            e && e.merchantNameFromIATA && (N.supplierInfo[i] = {
              snapshotTag: e.tag,
              iata: e.iata || "",
              merchantId: e.merchantId || "",
              merchantNameFromIATA: e.merchantNameFromIATA || "",
              merchantLogoFromIATA: e.merchantLogoFromIATA || "",
              line: u[t].fromCity + "-" + u[t].toCity
            })
          };
          if (R) H("TF" === s ? y.secondSeat : y.firstSeat, "TF" === s ? 1 : 0, "firstTrip");
          else H(y.firstSeat, 0, "firstTrip"), H(y.secondSeat, 1, "secondTrip"), v && (N.isChangePop = !0)
        }
        if ("FF" === s && this.data.kongkongB15service && this.data.Book15NewTransitHint) {
          var O = this.data,
            _ = O.hasFlightChangeFreeRefund,
            U = void 0 === _ ? {} : _,
            q = O.Book15NewTransitHint,
            W = void 0 === q ? {} : q,
            X = (O.flightProductSystem, y.partHasCheckService),
            Q = y.partHasLuggageService,
            G = W[N.transferType] || "",
            J = [];
          U || J.unshift({
            title: (1 == N.transferType ? "" : "非") + "联程航班提示",
            content: G
          }), Q || J.unshift({
            title: "重新托运行李",
            content: W.needTwoLuggageTxt
          }), X || J.unshift({
            title: "重新办理值机",
            content: W.needTwoCheckTxt
          }), N.transferNewNotice = J
        }(0, n.getBaggageStatement)(N).then((function(t) {
          if (wx.hideLoading(), 200 === t.code && t.data && t.data.h5url) {
            var r = t.data.h5url;
            if (!r) return;
            var n = d.shortObj(e, "currentTarget.dataset.anchors", !1),
              c = d.shortObj(e, "currentTarget.dataset.item", !1);
            if ("FF" == s && [1, 2, 3].includes(n) && c && c.seatAll && c.seatAll.length) {
              var f = o.getFFEventRouteData(c),
                u = 3 == n ? "行李额信息标签点击" : "退改信息标签点击",
                l = function(e) {
                  return (c.seatAll.find((function(t) {
                    return t.tt == e
                  })) || {}).td
                },
                h = 3 == n ? {
                  cfinformation: l(n)
                } : {
                  binformation: l(n)
                },
                g = a({}, f, h);
              d.pushEvent("book1.5_空空页面", g, u, "xcx_1")
            }
            if (isNaN(n) || (3 === n && (n = 1), r = r + "&fIndex=" + n), "[object Function]" === Object.prototype.toString.call(i)) return void i(t.data);
            wx.navigateTo({
              url: "/page/mergeTrain/wisdomtravel/webview/webview?src=" + encodeURIComponent(r) + "&navBg=" + JSON.stringify({
                frontColor: "#000000",
                backgroundColor: "#ffffff"
              })
            })
          } else {
            var m = ((t || {}).data || {}).error || "获取航班信息失败";
            wx.showToast({
              title: m,
              icon: "none"
            })
          }
        }))
      }
    },
    getBtmTips: function() {
      var t = this;
      return i(e().mark((function i() {
        var a, r, c, s;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, (0, n.getCommonConfig)({
                key: "flightBtmPriceDescribe"
              });
            case 2:
              return a = e.sent, e.next = 5, (0, o.getConfiguration)({
                keys: ["Book15NewTransitHint"]
              });
            case 5:
              r = e.sent, c = d.shortObj(a, "data.flightBtmPriceDescribe", {}), s = d.shortObj(r, "data.iTrainConfig.Book15NewTransitHint", ""), c.time = wx.tcDate(new Date).format("HH:mm:ss"), t.setData({
                flightBtmPriceDescribe: c,
                Book15NewTransitHint: s
              });
            case 10:
            case "end":
              return e.stop()
          }
        }), i, t)
      })))()
    },
    bookFT: function(e) {
      var t = e.currentTarget.dataset,
        i = t.item,
        a = t.flight,
        r = this,
        n = this.data,
        o = n.flightCabinRefreshTime,
        c = n.visitPageTimeStamp,
        s = n.minPriceFlightProduct,
        u = n.combinationSeatsInfo,
        l = n.transferType,
        d = n.refId,
        h = n.planCode,
        g = n.trafficInfos,
        m = n.isFlightTimeChange,
        p = (g || []).map((function(e) {
          return e.trafficNo
        })).join(","),
        y = a && a.map((function(e) {
          return e.name
        })) || [];
      i.marketingActivitities && Array.isArray(i.marketingActivitities) && i.marketingActivitities.map((function(e) {
        "mz" == e.activeType && y.push(e.tag)
      }));
      var T = {
        trafficType: l,
        seats: [i.firstSeat.seatName || i.firstSeat.cabinDescription, i.secondSeat.seatName || i.secondSeat.cabinDescription],
        price: i.totalTicketPrice,
        reduceAmount: i.reduceAmount,
        marketingTag: y,
        refid: d,
        plancode: h,
        outrefId: this.data.outRefid,
        internationalTraffic: this.data.isLaosTrain,
        ruleCode: [i.firstSeat.fareRule && i.firstSeat.fareRule.ruleCode || "00000", i.secondSeat.fareRule && i.secondSeat.fareRule.ruleCode || "00000"],
        subsidyTag: i.deductInfo ? i.deductInfo.labelPrefix + "¥" + i.deductInfo.deduction : "",
        flightNo: p
      };
      i.cashBackByAirActivity && i.cashBackByAirActivity.cashBackAmount && (T.cashBack = i.cashBackByAirActivity.cashBackAmount), T.revenueTag = (i.ancillaryActivities || []).reduce((function(e, t) {
        return "9063" !== t.categoryType || e.some((function(e) {
          return e.activityCode === t.activityCode
        })) || e.push(t), e
      }), []).map((function(e) {
        return e.activityName
      })), this.pushCommonEvent("wx-zuoxixuanzenew-zuoxi1-click", T);
      var v = (new Date).valueOf(),
        S = (0, f.intMToHM)((0, f.timeDiff)(g[0].toDateTime, g[1].fromDateTime), "ch");
      if (v - c > 1e3 * o || m) {
        var C = m ? "当前航班时间已发生变化，中转停留时间变更为" + S + "，建议您返回列表下拉重新查询" : "您离开的这段时间航班信息可能发生了变动，建议您重新查询";
        wx.showModal({
          title: "温馨提示",
          content: C,
          confirmText: "重新查询",
          cancelText: "继续预订",
          confirmColor: "#06C584",
          cancelColor: "#333333",
          success: function(e) {
            e.confirm ? m ? wx.navigateBack() : (r.setData({
              refreshFlag: !0
            }), r.triggerEvent("refresh")) : e.cancel && r.certainBookFT(i)
          }
        })
      } else if (0 === i.flightRest) {
        var k = u.filter((function(e) {
          return 0 !== e.flightRest
        }));
        if (0 === i.trainRest && s && s.adultTicketPrice) return void wx.showModal({
          title: "温馨提示",
          content: "当前火车票座席已售空，建议您单独预订机票或选购其他推荐方案",
          confirmText: "仅订机票",
          cancelText: "其它方案",
          confirmColor: "#06C584",
          cancelColor: "#333333",
          success: function(e) {
            e.confirm ? r.goFlight(s.redirectUrl + "&refid=1951223336") : e.cancel && wx.navigateBack()
          }
        });
        if (!k.length) return this.pushCommonEvent("hx-new-zxxz-ypjy-tk-show", {
          trafficType: l
        }), void wx.showModal({
          title: "舱位已售空",
          content: "当前航班舱位已售空，请选购其它推荐方案",
          confirmText: "我知道了",
          confirmColor: "#06C584",
          showCancel: !1,
          success: function(e) {
            wx.navigateBack()
          }
        })
      } else this.pushCommonEvent("wx-zuoxixuanzenew-zuizhongtd-click", {
        trafficType: l,
        index: i.index,
        seats: [i.firstSeat.seatName || i.firstSeat.cabinDescription, i.secondSeat.seatName || i.secondSeat.cabinDescription],
        price: i.totalTicketPrice,
        mode: i.restMin,
        refId: d,
        planCode: h
      }), this.certainBookFT(i)
    },
    certainBookFT: function(e) {
      var t = this,
        i = e.firstSeat.tag || e.secondSeat.tag || "";
      (0, n.createTempOrderBook)({
        pid: "852",
        client: "train.smarttravel",
        channel: 852,
        airlineType: 1,
        tag: i,
        _hxFChannel: "F",
        refId: this.data.refId || ""
      }).then((function(i) {
        if (200 === i.code && i.data && i.data.data && i.data.data.serialId) {
          var a = e.firstSeat.isSaleBabyTicket || e.secondSeat.isSaleBabyTicket,
            r = i.data.data;
          t.triggerEvent("next", {
            tempSerialId: r.serialId,
            seating: e,
            minPriceFlightProduct: t.data.minPriceFlightProduct,
            tempInfos: r.tempInfos,
            restMin: e.restMin,
            isSaleBabyTicket: a,
            deductBlacklist: r.deductBlacklist || []
          }, {
            bubbles: !0,
            composed: !0
          })
        } else wx.showToast({
          title: "服务繁忙，请稍后预订",
          icon: "none"
        })
      }))
    },
    bookFF: function(t) {
      var a = this;
      return i(e().mark((function i() {
        var r, n, o, c, s, l, h, g, m, p, y, T, v, S, C, k;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (r = t.currentTarget.dataset, n = r.item, o = r.index, c = a.data, s = c.combinationFFSeats, l = c.shelfFFInfo, h = c.flightProductSystem, g = [], n && null != n.productType && "" + n.productType != "" && g.push(n.productType), !(n.showLCShelf || 2 == h && 1 == n.saleModel)) {
                e.next = 33;
                break
              }
              if (n.showQJpick) {
                e.next = 19;
                break
              }
              if (2 != h || 1 != n.saleModel) {
                e.next = 12;
                break
              }
              return e.next = 9, a.getFlightShelfInfoV2(n);
            case 9:
              l = e.sent, e.next = 15;
              break;
            case 12:
              return e.next = 14, a.getShelfInfoData(n);
            case 14:
              l = e.sent;
            case 15:
              m = (l || []).filter((function(e) {
                return e && "normal" !== e.type
              })), p = m.map((function(e) {
                return {
                  sku: e.skuCode || "",
                  price: e.salePrice || ""
                }
              })), y = (m[0] || {}).shelfCode || "", d.pushEvent("book1.5_空空页面", {
                tracklist: p,
                shelves: y,
                producttype: g,
                traceid: u.trainStore.getStore("tTraceId")
              }, "book1.5选购产品位点击选购", "xcx_1");
            case 19:
              if (!l || !l.length) {
                e.next = 33;
                break
              }
              if (T = l.length, 2 == h && 1 == n.saleModel && T > 2 && (l = [l[T - 1], l[0]]), s.map((function(e, t) {
                  e.showQJpick = t == o && !e.showQJpick
                })), v = s.some((function(e) {
                  return e.showQJpick
                })), S = a.data.packageSelectionAB, !v) {
                e.next = 31;
                break
              }
              return C = "20260521_packageselection_wx_abtest", e.next = 29, (0, f.getAbData)([C]);
            case 29:
              k = e.sent, S = !!k && "A" === k[C];
            case 31:
              return a.setData({
                combinationFFSeats: s,
                shelfFFInfo: l,
                packageSelectionAB: S
              }), e.abrupt("return");
            case 33:
              a.triggerEvent("bookFF", n);
            case 34:
            case "end":
              return e.stop()
          }
        }), i, a)
      })))()
    },
    bookOnlyFlight: function(e) {
      var t = this,
        i = e ? e.currentTarget.dataset.url + "&refid=1951223336" : this.data.minPriceFlightProduct ? this.data.minPriceFlightProduct.redirectUrl + "&refid=1951223336" : "";
      wx.showModal({
        title: "温馨提示",
        content: "是否确认仅预订单程机票舱位",
        confirmText: "继续预订",
        cancelText: "我再想想",
        confirmColor: "#06C584",
        cancelColor: "#333333",
        success: function(e) {
          e.confirm ? t.goFlight(i) : e.cancel
        }
      })
    },
    goFlight: function(e) {
      wx.navigateTo({
        url: e
      })
    },
    openDetail: function() {
      this.triggerEvent("showbtmPriceTips", this.data.flightBtmPriceDescribe)
    },
    getCommonEventParams: function() {
      var e = this.data,
        t = e.refId,
        i = e.planCode,
        a = e.transferType,
        r = e.trafficInfos;
      return {
        trafficType: a,
        fromCity: r[0].fromCity,
        toCity: r[1].toCity,
        fromDate: r[0].fromDateTime,
        refId: t,
        planCode: i
      }
    },
    pushCommonEvent: function(e, t) {
      var i = this.getCommonEventParams(),
        r = t ? a({}, i, t) : i;
      d.pushEvent(e, r)
    },
    showYxDetailEntry: function(e) {
      var t = e.currentTarget.dataset,
        i = t.info,
        a = t.scene;
      this.triggerEvent("showYxDetailEntry", {
        info: i,
        scene: a
      }), d.pushEvent("book1.5_空空页面", {
        name: i.productName || "",
        price: i.packageSalePrice || "",
        allprice: i.ticketPriceAfterPreferential || i.totalTicketPrice || "",
        traceid: u.trainStore.getStore("tTraceId")
      }, "book1.5礼包说明点击", "xcx_1")
    },
    showMorePcks: function(e) {
      var t = e.currentTarget.dataset,
        i = t.info,
        a = t.index,
        r = this.data.trafficInfos || [],
        n = (r[0] || {}).fromCity || "",
        o = (r[1] || {}).toCity || "",
        c = (r[0] || {}).toCity || (r[1] || {}).fromCity || "";
      this.triggerEvent("showMorePcks", {
        info: i,
        index: a
      }), d.pushEvent("book1.5_空空页面", {
        allprice: i.ticketPriceAfterPreferential || i.totalTicketPrice || "",
        name: i.productName || "",
        price: i.packageSalePrice || "",
        traceid: u.trainStore.getStore("tTraceId"),
        dcity: n,
        acity: o,
        zzcity: c
      }, "点击服务更换", "xcx_1"), d.pushEvent("book1.5_空空页面", {
        allprice: i.ticketPriceAfterPreferential || i.totalTicketPrice || "",
        traceid: u.trainStore.getStore("tTraceId"),
        dcity: n,
        acity: o,
        zzcity: c
      }, "更换服务弹窗曝光", "xcx_1")
    },
    checkEnjoyDetail: function(e) {
      var t = e.currentTarget.dataset.list;
      this.triggerEvent("showEnjoyDetail", {
        enjoyList: t
      }, {
        bubbles: !0,
        composed: !0
      })
    },
    getServiceDescArr: function(e) {
      var t = this.data.transferType,
        i = this.data.trafficInfos || [],
        a = [],
        r = (e.firstSeat.seatName || e.secondSeat.seatName) + "+" + (e.firstSeat.cabinDescription || e.secondSeat.cabinDescription);
      "FT" === t && (r = e.firstSeat.cabinDescription + "+" + e.secondSeat.seatName), a.push({
        withIcon: !1,
        text: r
      });
      var n = e.totalRefundPrice && e.totalEndorsePrice ? "退改¥" + Math.max(e.totalRefundPrice, e.totalEndorsePrice) + "起" : "查看退改签";
      a.push({
        withIcon: !1,
        text: n
      });
      var o = e.firstSeat.baggageDescription || e.secondSeat.baggageDescription,
        c = "FT" === t ? e.firstSeat.bolded : e.secondSeat.bolded;
      if (o && -1 == o.indexOf("无免费托运")) {
        var s = o;
        "string" == typeof s && (s = s.includes("kg") ? s.toLocaleUpperCase() : s), a.push({
          withIcon: !1,
          text: s
        })
      } else a.push({
        withIcon: !0,
        text: o,
        tss: c ? "highlight" : ""
      });
      e.limitTags && e.limitTags.length && a.push({
        withIcon: !1,
        text: "限时特惠"
      });
      var f = e.firstSeat.doNotReturnMileage || e.secondSeat.doNotReturnMileage;
      f && a.push({
        withIcon: !0,
        text: f
      });
      var u = void 0 !== e.firstSeat.mailType ? e.firstSeat.mailType : e.secondSeat.mailType;
      if (!("FT" !== t && "TF" !== t || 1 !== u && 0 !== u)) {
        "9C" === (i.find((function(e) {
          return "F" === e.routeType
        })) || {}).airlineCode && (u = 0), a.push({
          withIcon: !1,
          text: {
            0: "机票全额发票",
            1: "机票全额行程单"
          } [u]
        })
      }
      return a
    },
    getFlightShelfInfoV2: function(t) {
      var r = this;
      return i(e().mark((function i() {
        var o, c, u, l;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return o = [], c = {
                businessScope: 70,
                channel: 852,
                reqSource: 2,
                userInfo: {
                  wxUnionId: d.getStorage("tongcheng.unionid") || "",
                  openId: d.getStorage("tongcheng.openid") || ""
                },
                ticketProducts: [{
                  ticketProductCode: (0, f.uuid)(),
                  shelfSymbol: (t.firstSeat.dynamicPackageInfo || {}).shelves || "",
                  saleModel: t.saleModel,
                  routeType: t.trueUnionFlightFlag ? "5" : "4",
                  segmentAttributes: [{
                    segmentIndex: 1,
                    price: t.firstSeat.price,
                    cabinGrade: t.firstSeat.cabinClass,
                    cabin: t.firstSeat.cabinClass
                  }, {
                    segmentIndex: 2,
                    price: t.secondSeat.price,
                    cabinGrade: t.secondSeat.cabinClass,
                    cabin: t.secondSeat.cabinClass
                  }]
                }],
                tripSegments: r.getRouteInfoV2(t)
              }, wx.showLoading({
                title: "加载中..."
              }), u = {
                type: "normal",
                productName: "普通预订",
                textList: {
                  salePointSummary1: "不累计同程里程"
                }
              }, u = r.data.defaultShelfInfo, e.next = 7, (0, n.getFlightShelfInfoV2)(c);
            case 7:
              if (l = e.sent, wx.hideLoading(), !(200 === l.code && l.data && l.data.shelfDetails && l.data.shelfDetails.length > 0)) {
                e.next = 15;
                break
              }
              return (l.data.shelfDetails || []).forEach((function(e) {
                e && e.productCategories && e.productCategories.map((function(t) {
                  t.products.map((function(t) {
                    var i = t || {},
                      r = i.extendInfo,
                      n = i.configText,
                      c = r || {},
                      s = c.configTextList,
                      f = c.saleReduce,
                      u = c.copyList;
                    c.sellingPoint;
                    var l = {
                        salePointSummary1: (((s = s || n || {}).fcSalePointSummary || [])[0] || {}).text || "",
                        salePointSummary2: ((s.fcSalePointSummary || [])[1] || {}).text || "",
                        salePointSummary3: ((s.fcSalePointSummary || [])[2] || {}).text || ""
                      },
                      h = {
                        salePointSummary1: ((s.fcSalePointSummary || [])[0] || {}).highLight || "",
                        salePointSummary2: ((s.fcSalePointSummary || [])[1] || {}).highLight || "",
                        salePointSummary3: ((s.fcSalePointSummary || [])[2] || {}).highLight || ""
                      };
                    for (var g in l) l[g] && (l[g] = l[g].replace(h[g], "<span style='color:#009BE2;'>" + h[g] + "</span>"));
                    var m = d.shortObj(t, "productServiceTags.0.tagName", ""),
                      p = a({
                        shelfCode: e.shelfCode,
                        configTextList: s,
                        saleReduce: f,
                        copyList: u,
                        textList: l,
                        recLabel: m
                      }, t);
                    o.push(p)
                  }))
                }))
              })), o.push(u), o.map((function(e) {
                if ("normal" !== e.type) {
                  var i = {
                    trafficType: t.trueUnionFlightFlag ? 1 : 2,
                    ShipType: t.productGroupType,
                    ticketPrice: t.totalTicketPrice,
                    trueUnionFlightFlag: t.trueUnionFlightFlag
                  };
                  (0, s.setTrackPoint)("newhxkk-book15xuangoushangpin-show", "book1.5选购增值曝光", e, i)
                } else(0, s.setTrackPoint)("newhxkk-book15xuangoushangpin-show", "book1.5选购增值曝光", {
                  skuCode: "",
                  spuCode: "",
                  salePrice: "",
                  categoryType: "",
                  shelfCode: "",
                  ticketPrice: t.totalTicketPrice,
                  trueUnionFlightFlag: t.trueUnionFlightFlag
                })
              })), e.abrupt("return", o);
            case 15:
            case "end":
              return e.stop()
          }
        }), i, r)
      })))()
    },
    getShelfInfoData: function(t) {
      var r = this;
      return i(e().mark((function i() {
        var o, c, f, u, l, g, m;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return o = "0", c = ["HX-WECHAT-CX-HX-CCXQ-P5", "HX-WECHAT-CX-HX-CCXQ-P6"], f = ["HX-WECHAT-CX-HX-CCXQ-P7", "HX-WECHAT-CX-HX-CCXQ-P10"], u = [], h.getTrainLogged() && h.getTrainUser() && (o = "1"), l = {
                businessScope: 70,
                reqSource: 2,
                sceneCodes: ["NORMAL"],
                saleState: "0",
                paramExt: {
                  login12306: o,
                  routeType: t.trueUnionFlightFlag ? "5" : "4",
                  insRichText: "FF" === r.data.transferType
                },
                tripSegments: r.getRouteInfo(t)
              }, "B" == r.data.huixingSceneChange ? l.sceneCodes = ["NORMAL_XG"] : (l.shelfType = "1", l.shelfCodes = 1 == t.productGroupType ? c : f), g = r.data.defaultShelfInfo, wx.showLoading({
                title: "加载中..."
              }), l.diyIsClosed = d.getStorage("diyIsClosed"), e.next = 10, (0, n.getShelfInfo)(l);
            case 10:
              if (m = e.sent, wx.hideLoading(), !(200 === m.code && m.data && m.data.shelfDetails && m.data.shelfDetails.length > 0)) {
                e.next = 18;
                break
              }
              return (m.data.shelfDetails || []).forEach((function(e) {
                e && e.productCategories && e.productCategories.map((function(t) {
                  t.products.map((function(t) {
                    var i = (t || {}).extendInfo || {},
                      r = i.configTextList,
                      n = i.saleReduce,
                      o = i.copyList,
                      c = i.sellingPoint,
                      s = {
                        salePointSummary1: r.salePointSummary1 || "",
                        salePointSummary2: r.salePointSummary2 || "",
                        salePointSummary3: r.salePointSummary3 || ""
                      };
                    if (c)
                      for (var f in c)
                        for (var l in s) s[l] && (s[l] = s[l].replace(c[f], "<span style='color:#009BE2;'>" + c[f] + "</span>"));
                    var h = d.shortObj(t, "productServiceTags.0.tagName", ""),
                      g = a({
                        shelfCode: e.shelfCode,
                        configTextList: r,
                        saleReduce: n,
                        copyList: o,
                        textList: s,
                        recLabel: h
                      }, t);
                    u.push(g)
                  }))
                }))
              })), u.push(g), u.map((function(e) {
                if ("normal" !== e.type) {
                  var i = {
                    trafficType: t.trueUnionFlightFlag ? 1 : 2,
                    ShipType: t.productGroupType,
                    ticketPrice: t.totalTicketPrice,
                    trueUnionFlightFlag: t.trueUnionFlightFlag
                  };
                  (0, s.setTrackPoint)("newhxkk-book15xuangoushangpin-show", "book1.5选购增值曝光", e, i)
                } else(0, s.setTrackPoint)("newhxkk-book15xuangoushangpin-show", "book1.5选购增值曝光", {
                  skuCode: "",
                  spuCode: "",
                  salePrice: "",
                  categoryType: "",
                  shelfCode: "",
                  ticketPrice: t.totalTicketPrice,
                  trueUnionFlightFlag: t.trueUnionFlightFlag
                })
              })), e.abrupt("return", u);
            case 18:
            case "end":
              return e.stop()
          }
        }), i, r)
      })))()
    },
    getRouteInfo: function(e) {
      return (this.data.trafficInfos || []).map((function(t, i) {
        return {
          segmentIndex: t.stageNo,
          segmentType: 1,
          tripIndex: t.stageNo,
          tripType: "T" == t.routeType ? 4 : "F" == t.routeType ? 1 : 3,
          depStationCode: t.fromStationCode || t.fromStation,
          depStationName: t.fromStation,
          depTime: t.fromDateTime,
          arrStationCode: t.toStationCode || t.toStation,
          arrStationName: t.toStation,
          arrTime: t.toDateTime,
          carryNo: t.trafficNo,
          runtime: t.runTimeSpan,
          segmentExt: {
            trainNo: t.trafficNo || "",
            trainType: t.trainClass || ""
          },
          cabins: [{
            cabinClass: e.firstSeat.seatClassCode || e.secondSeat.cabinClass || "CAR",
            cabinPrices: [{
              cabinCode: 0 === i ? e.firstSeat.seatCode : e.secondSeat.seatCode,
              seats: 0 === i ? e.firstSeat.seats : e.secondSeat.seats,
              price: 0 === i ? e.firstSeat.price : e.secondSeat.price
            }]
          }]
        }
      }))
    },
    getRouteInfoV2: function() {
      return (this.data.trafficInfos || []).map((function(e, t) {
        return {
          segmentIndex: e.stageNo,
          segmentType: 1,
          tripIndex: e.stageNo,
          tripType: "T" == e.routeType ? 4 : "F" == e.routeType ? 1 : 3,
          depAirportCode: e.fromStationCode || e.fromStation,
          depTime: e.fromDateTime,
          arrAirportCode: e.toStationCode,
          arrTime: e.toDateTime,
          carrier: e.airlineCode,
          marketingFlightNo: e.trafficNo,
          tax: e.airportTax + e.adultSurcharge
        }
      }))
    },
    showAirChangeTips: function(e) {
      var t = this,
        i = e.currentTarget.dataset.origin,
        a = this.data,
        r = a.trafficInfos,
        n = void 0 === r ? [] : r;
      if (a.kongkongB15service) {
        if ("airWarn" === i) {
          var o = {
            dcity: n[0].fromCity || "",
            acity: n[1].toCity || "",
            zzcity: n[0].toCity || "",
            flytime: (0, f.intMToHM)((0, f.timeDiff)(n[0].fromDateTime, n[1].toDateTime)),
            zztime: (0, f.intMToHM)((0, f.timeDiff)(n[0].toDateTime, n[1].fromDateTime)),
            warningContent: "航变退改自费"
          };
          d.pushEvent("book1.5_空空页面", o, "B15警告点击", "xcx_1")
        } else {
          var c = {
            dcity: n[0].fromCity || "",
            acity: n[1].toCity || "",
            zzcity: n[0].toCity || "",
            flytime: (0, f.intMToHM)((0, f.timeDiff)(n[0].fromDateTime, n[1].toDateTime)),
            zztime: (0, f.intMToHM)((0, f.timeDiff)(n[0].toDateTime, n[1].fromDateTime)),
            serviceContent: "航变免费改"
          };
          d.pushEvent("book1.5_空空页面", c, "中转保障点击", "xcx_1")
        }
        this.initBaggageStatementUrl(e)
      } else "airWarn" === i ? this.triggerEvent("showAirChangeTips", {
        transferNotice: "当前航班为平台拼接组合航班，若其中一程发生航变，需客户自行办理另一程退改事宜并承担相应费用。您可以选择标有“航变免费退改”的产品，保障您的出行。",
        origin: i
      }) : this.initBaggageStatementUrl(e, null, (function(e) {
        var a = ((((e || {}).result || {}).products || {}).transferNotice || {}).content;
        a && t.triggerEvent("showAirChangeTips", {
          transferNotice: a,
          origin: i
        })
      }))
    },
    handleLimitArrow: function(e) {
      var t = e.currentTarget.dataset,
        i = t.status,
        a = t.index,
        r = this.data.combinationFFSeats;
      i && (r.map((function(e, t) {
        t == a && (e.showArrowlimitTags = !1)
      })), this.setData({
        combinationFFSeats: r
      }))
    },
    showCashBackPop: function() {
      var e = this.selectComponent("#cashBackPop");
      e && e.show()
    },
    showAirportSubsidiesPop: function(e) {
      var t = e.currentTarget.dataset.item,
        i = this.data.transferType,
        a = this.selectComponent("#airportSubsidiesPop");
      t.flightReduceForPop && (t.gnmxyhjgc1AB = this.data.gnmxyhjgc1AB, t.flightReduceForPop && a && a.show(t)), d.pushEvent("wx-zuoxixuanzenew-zuoxi1-yhtagfc-show", {
        transferType: i
      })
    },
    getFFEventRouteData: function(e) {
      var t = e || {},
        i = t.firstSeat,
        a = t.secondSeat,
        n = t.ticketPriceAfterPreferential,
        o = t.totalTicketPrice,
        c = t.trueUnionFlightFlag,
        s = t.productType,
        f = n || o;
      return {
        emptycabin: [i.cabinDescription, a.cabinDescription],
        allprice: f,
        airtype: c ? "真联程" : "假联程",
        traceid: r.default.traceId,
        label: this.data.options.label || "",
        trafficsource: "2" == this.data.options.isFromFlight,
        productType: s
      }
    },
    airPortSubsidiesNextStep: function(e) {
      this.bookFF({
        currentTarget: {
          dataset: e.detail || {}
        }
      })
    }
  }
});