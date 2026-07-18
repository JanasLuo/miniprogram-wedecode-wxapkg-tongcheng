require("../../../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function a(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, a) {
      return function i(n, r) {
        try {
          var o = t[n](r),
            s = o.value
        } catch (e) {
          return void a(e)
        }
        return o.done ? void e(s) : Promise.resolve(s).then((function(e) {
          i("next", e)
        }), (function(e) {
          i("throw", e)
        }))
      }("next")
    }))
  }
}
var i = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var a = arguments[t];
      for (var i in a) Object.prototype.hasOwnProperty.call(a, i) && (e[i] = a[i])
    }
    return e
  },
  n = t(require("../../../common/js/util")),
  r = require("../../../common/js/math"),
  o = require("../../../common/js/api/common"),
  s = require("../../../common/js/api/index"),
  c = t(require("../../../common/js/config")),
  f = (t(require("../../../common/js/storage")), require("../../../../../mergeTraincommon/script/tUtil"));
require("../../../../../../util/regenerator-runtime.js");
Component({
  properties: {
    book15NewStyle: {
      type: Boolean,
      value: !1
    },
    bookType: {
      type: String,
      value: "",
      observer: function(e, t) {
        e != t && this.data.trafficInfos && this.data.trafficInfos.trafficInfos && this.initTransportInfo()
      }
    },
    routeIndex: String,
    tg_Type: {
      type: String,
      value: "",
      observer: function() {
        this.updateGrabInfo()
      }
    },
    subType: {
      type: String,
      value: "",
      observer: function() {
        this.updateGrabInfo()
      }
    },
    trafficInfos: {
      type: Object,
      value: {},
      observer: function(e) {
        e && this.initTransportInfo()
      }
    },
    isCombineBook: {
      type: Boolean,
      value: !1,
      observer: function(e) {
        this.initTransportInfo()
      }
    },
    allAddValue: {
      type: Array,
      value: [],
      observer: function(e) {
        this.getTicketType(e)
      }
    },
    multiFlag: {
      type: Boolean,
      value: !1
    },
    tempInfos: {
      type: Array,
      value: [],
      observer: function(e) {
        e.length && this.caluOilAndPortTax(e)
      }
    },
    busServiceFee: {
      type: Object,
      value: {}
    },
    packageSalePrice: Number,
    packageName: String,
    trueUnionFlightFlag: {
      type: Boolean,
      value: !1
    },
    choosedFFShelf: {
      type: Array,
      value: []
    },
    showYdxTitle: {
      type: String,
      value: ""
    },
    showFtYdxTitle: {
      type: String,
      value: ""
    },
    promotionsList: {
      type: Array,
      value: []
    },
    packageProductType: {
      type: String,
      value: ""
    },
    selectedPassengers: {
      type: Array,
      value: []
    },
    enjoyList: {
      type: Array,
      value: [],
      observer: function(e) {
        var t = [];
        e.length && (e.forEach((function(e) {
          t.push(e.serviceName)
        })), this.setData({
          enjoyListName: t.join("、")
        }))
      }
    },
    products: {
      type: Array,
      default: []
    },
    pushActivePoint: {
      type: Object,
      value: {}
    },
    flightProducts: {
      type: Array,
      default: []
    },
    flightActiveList: {
      type: Array,
      default: [],
      observer: function(e) {
        e && e.length && this.setData({
          flightProducts: e
        })
      }
    },
    urlOptions: {
      type: Object,
      value: {},
      observer: function(e) {
        if (e) {
          var t = e.planCode,
            a = void 0 === t ? "" : t;
          this.setData({
            isShowNewCmp: "050002" == a
          })
        }
      }
    },
    showBindingShelfs: {
      type: Array,
      default: []
    },
    fromPassengerType: {
      type: Number,
      value: 0
    },
    childTicketPrice: {
      type: Number,
      value: 0
    },
    infantTicketPrice: {
      type: Number,
      value: 0
    },
    isCrossBorder: {
      type: Boolean,
      value: !1
    },
    isLaosTrain: {
      type: Boolean,
      value: !1
    },
    threeTrainSplit: {
      type: Boolean,
      value: !1
    },
    threeSameTrain: {
      type: Boolean,
      value: !1
    },
    laosStations: {
      type: Array,
      value: []
    },
    avgTicketPrice: {
      type: Number,
      value: 0
    },
    childBabyCount: {
      type: Object,
      value: {},
      observer: function(e) {
        var t = this.data.avgTicketPrice;
        if (t) {
          var a = Number(e.childrenNum) + Number(e.babyNum);
          this.setData({
            childPassengerText: e.adultNum + "大" + a + "小均价¥" + t
          })
        }
      }
    },
    fourthTrainAB: {
      type: String,
      value: "Z"
    },
    isTTAndAllSameTrain: {
      type: Boolean,
      value: !1
    },
    isDifferentStation: {
      type: String,
      value: ""
    },
    tfTransferVip: {
      type: Boolean,
      value: !1
    },
    tfDeductInfo: {
      type: Object,
      value: {}
    },
    ancillaryActivities: {
      type: Array,
      value: []
    },
    tfSeatingActivity: {
      type: Object,
      value: {}
    },
    TIData: {
      type: Object,
      value: {}
    },
    ffDeductInfo: {
      type: Object,
      value: {}
    },
    splitToMergeFalg: {
      type: Boolean,
      value: !1
    },
    showDiscountStreng: {
      type: Boolean,
      value: !1
    },
    preferentialItems: {
      type: Array,
      value: []
    },
    noBianjieEntranceYejianAB: {
      type: Boolean,
      value: !1
    },
    isNightOrder: {
      type: Boolean,
      value: !1
    },
    beginSellTimeHour: {
      type: String,
      value: ""
    }
  },
  data: {
    isShow: !1,
    segments: [],
    tripInfoData: {
      segments: []
    },
    buyMoresegments: [],
    transferType: "",
    buyMore: !1,
    preBook: !1,
    ticketType: 1,
    sleeperPriceArr: [],
    oilAndPortTax: 0,
    oilContents: [],
    enjoyListName: "",
    studentPrice: 0,
    threeSameTrainType: 0,
    isNewTips: !1,
    leftTicketConfig: "-1",
    logoV: "",
    isGrabOrder: !1,
    grabStageNo: 0,
    grabStageText: "",
    grabTransferStation: "",
    grabSegmentFlags: []
  },
  methods: {
    showTtTransportInfoPop: function(e) {
      var t = (e.detail || {}).fs;
      this.triggerEvent("show-tt-transport-info-pop", {
        fs: t
      }), this.data.book15NewStyle && this.newUITrack("hx-b2-huanzuoGuide-click")
    },
    stopOverClickFun: function(e) {
      var t = (e.detail || {}).train;
      this.triggerEvent("stop-over-click-fun", {
        train: t
      }), this.data.book15NewStyle && this.newUITrack("hx-b2-stopoverStation-click")
    },
    showBusServiceInfo: function() {
      var e = this.data.busServiceFee.tip || "";
      f.showAlert(e, "知道了", "#06C584")
    },
    getTicketType: function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
        t = 1;
      e.forEach((function(e) {
        t = e && e.extendInfo && !e.extendInfo.attach12306 ? 2 : 1
      }));
      var a = e.some((function(e) {
        return "HX-WECHAT-CX-CKLB-W1" == e.shelfCode
      }));
      a && (t = 2);
      var i = e.some((function(e) {
        return e.extendInfo && "5y12306yjyd" == e.extendInfo.huiXingMutexCode
      }));
      this.setData({
        ticketType: t,
        is12306Combine: i
      })
    },
    getGrabStageNo: function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.data.trafficInfos;
      if (!e || !e.isT_TG) return 0;
      var t = "TTT_BASE_BASE_G" === this.data.subType,
        a = t && e.grabSteps || [],
        i = Array.isArray(a) ? a.findIndex((function(e) {
          return Number(e) > 0
        })) : -1;
      return i > -1 ? i + 1 : "TG_T" === this.data.tg_Type ? 1 : "T_TG" === this.data.tg_Type ? 2 : "T_T_TG" === this.data.tg_Type ? 3 : 2
    },
    updateGrabInfo: function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.data.segments,
        t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.data.trafficInfos,
        a = !(!t || !t.isT_TG),
        n = this.getGrabStageNo(t),
        r = "TTT_BASE_BASE_G" === this.data.subType,
        o = r && t.grabSteps || [],
        s = Array.isArray(o) && o.some((function(e) {
          return Number(e) > 0
        })),
        c = t && t.trafficInfos || [],
        f = c[0] || e[0] || {},
        l = c[Math.max(n - 2, 0)] || e[Math.max(n - 2, 0)] || f,
        u = "T_T_TG" === this.data.tg_Type,
        p = (e || []).map((function(t, i) {
          var r = Number(t && t.stageNo) || i + 1;
          return !!a && (s ? i === n - 1 : u ? i === e.length - 1 : r === n)
        })),
        d = (e || []).map((function(e, t) {
          return i({}, e, {
            isGrabSegment: !!p[t]
          })
        }));
      this.setData({
        isGrabOrder: a,
        grabStageNo: n,
        grabStageText: n ? "第" + n + "程" : "",
        grabTransferStation: l.toStation || "",
        grabSegmentFlags: p,
        tripInfoData: {
          segments: d
        }
      })
    },
    checkSleeperInfo: function(e) {
      var t = e = e.currentTarget.dataset.info,
        a = t.seating,
        i = t.woArr;
      if (i && i.length) {
        var n = i.map((function(e) {
          return e.name = a.seatName + e.name, e
        }));
        this.setData({
          sleeperPriceArr: n
        });
        var r = this.selectComponent("#sleeperPricePop");
        r && r.setConfig({
          title: "卧铺价格说明",
          zIndex: 110,
          buttons: [{
            txt: "确定",
            bgColor: "#06C584"
          }]
        }).show()
      }
    },
    openTripDetails: function(e) {
      if (this.tripDetails = this.selectComponent("#tripDetails"), this.tripDetails.showPopMasker(), this.setData({
          isShow: !0
        }), this.newUITrack("hx-b2-details-click"), "FF" === this.data.transferType) {
        var t = this.data.segments;
        if (2 == t.length) {
          var a = {
            dcity: t[0].fromCity || "",
            acity: t[1].toCity || "",
            zzcity: t[0].toCity || "",
            flytime: Number(n.default.timeDiff(t[0].fromDateTime, t[1].toDateTime)),
            zztime: n.default.intMToHM(n.default.timeDiff(t[0].toDateTime, t[1].fromDateTime)),
            fnumber: t[0].trafficNo || "",
            snumber: t[1].trafficNo || "",
            ftime: t[0].fromDateTime || "",
            rtime: t[1].toDateTime || "",
            traceid: c.default.traceId,
            airtype: this.data.trueUnionFlightFlag ? "真联程" : "假联程",
            trumber: this.data.urlOptions.tempSerialId || ""
          };
          f.pushEvent("book2_空空B2填写页", a, "B2行程模块详情展开点击", "xcx_1")
        }
      }
    },
    closeTripDetails: function(e) {
      this.tripDetails = this.selectComponent("#tripDetails"), this.tripDetails.cancel(), this.newUITrack("hx-b2-collapse-click")
    },
    openAircraftFuelInfo: function(t) {
      var i = this;
      return a(e().mark((function t() {
        var a, n, r, o, c, l, u;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (0 != (a = i.data.oilContents).length) {
                e.next = 13;
                break
              }
              return n = i.data.segments, r = n.filter((function(e) {
                return "F" === e.routeType
              })), o = {
                airline: r[0].airlineCode,
                type: 4
              }, wx.showLoading(), e.next = 8, (0, s.findprompts)(o);
            case 8:
              c = e.sent, wx.hideLoading(), l = f.shortObj(c, "data.data.prompts.4", "") || [], a = l.map((function(e) {
                return e.content
              })), i.setData({
                oilContents: a
              });
            case 13:
              (u = i.selectComponent("#aircraftFuelInfo")) && u.setConfig({
                title: "机建燃油说明",
                zIndex: 110,
                buttons: []
              }).show();
            case 15:
            case "end":
              return e.stop()
          }
        }), t, i)
      })))()
    },
    timeFormat: function(e, t) {
      var a = new Date(e).getTime() || 0;
      return ((new Date(t).getTime() || 0) - a) / 1e3 / 60 || 0
    },
    getLogoVersion: function() {
      var t = this;
      return a(e().mark((function a() {
        var i, n, r, s;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return i = ["logoVersion"], e.next = 3, (0, o.getCommonConfig)({
                key: i
              });
            case 3:
              if (e.t0 = e.sent, e.t0) {
                e.next = 6;
                break
              }
              e.t0 = {};
            case 6:
              n = e.t0, r = n && n.data || {}, s = r.logoVersion || "", t.setData({
                logoV: s
              });
            case 10:
            case "end":
              return e.stop()
          }
        }), a, t)
      })))()
    },
    initTransportInfo: function() {
      var e = this.data.trafficInfos || {},
        t = e.trafficInfos || [],
        a = this.data,
        i = a.fourthTrainAB,
        r = a.isTTAndAllSameTrain;
      if (!this.data.isCombineBook && "12306split" === this.data.bookType)
        if (r) {
          if ("A" === i && "12306split" === this.data.bookType) {
            var o = this.data.routeIndex - 1;
            t = [t[o], t[o + 1]]
          }
        } else t = "2" === this.data.routeIndex ? [t[1]] : "3" === this.data.routeIndex ? [t[2]] : [t[0]];
      var s = !1,
        c = [],
        f = !1,
        l = !1,
        u = [];
      t.length > 0 && e.trafficInfos && t.map((function(e) {
        if (e.trainNo = e.trafficNo, "T" == e.type && c.push(e.trainNo), e.seating && "F" == e.seating.ownerType && (e.seating.mailType || 0 === e.seating.mailType)) {
          var t = e.seating.mailType;
          "9C" == e.airlineCode && (t = 0), u.push(t)
        }(2 == e.seating.flag || 3 == e.seating.flag) && (f = !0), (2 == e.saleFlag || 3 == e.saleFlag) && (l = !0);
        var a = [];
        e.seating.upPrice && a.push({
          name: "上铺",
          price: Number(e.seating.upPrice)
        }), e.seating.midPrice && a.push({
          name: "中铺",
          price: Number(e.seating.midPrice)
        }), e.seating.downPrice && a.push({
          name: "下铺",
          price: Number(e.seating.downPrice)
        }), a.length > 0 && (s = !0, e.woArr = a, e.price = e.seating.downPrice || e.seating.midPrice || e.seating.upPrice)
      }));
      var p = e.transferType,
        d = void 0;
      if (["TT", "TTT"].includes(p)) {
        var g = (this.data.isCombineBook || "12306splitToCombine" === this.data.bookType) && this.data.multiFlag && this.data.threeTrainSplit && 3 == t.length;
        if ("12306split" !== this.data.bookType || g)
          if (3 == t.length || g || "TTT" == p) {
            d = "中转";
            var h = 4 == t[0].seating.flag ? 2 : 1;
            h = [2, 3].indexOf(t[0].seating.flag) > -1 ? 3 : h, h = [2, 3].indexOf(t[2].seating.flag) > -1 ? 4 : h;
            var m = 4 == t[0].seating.flag ? 1 : 0;
            t[m].trainCode == t[m + 1].trainCode && (d = "同车换座", h = 5), t[0].seating.price = Number(t[0].seating.price), t[1].seating.price = Number(t[1].seating.price), t[2].seating.price = Number(t[2].seating.price), 3 == t.length && t.every((function(e) {
              return !!e.sameTrain
            })) && ([2, 3].indexOf(t[0].seating.flag) > -1 && (h = 9), [2, 3].indexOf(t[2].seating.flag) > -1 && (h = 10)), this.setData({
              threeSameTrainType: h
            })
          } else d = t[0].sameTrain || t[0].trainCode == t[1].trainCode ? "同车换座" : "中转";
        else d = this.data.isCombineBook ? t[0].sameTrain || t[0].trainCode == t[1].trainCode ? "同车换座" : "中转" : "第" + this.data.routeIndex + "程", this.setData({
          threeSameTrainType: 0
        })
      } else d = n.default.travelTitle(p);
      this.data.isTTAndAllSameTrain && "A" === this.data.fourthTrainAB && (d = "中转"), e && e.trafficInfos && e.trafficInfos.forEach((function(e) {
        e && e.fromCity && "市" == e.fromCity.charAt(e.fromCity.length - 1) && (e.fromCity = e.fromCity.substring(0, e.fromCity.length - 1)), e && e.toCity && "市" == e.toCity.charAt(e.toCity.length - 1) && (e.toCity = e.toCity.substring(0, e.toCity.length - 1))
      }));
      var y = void 0,
        T = [];
      if (u.length > 0) {
        var v = {
          0: "全额发票",
          1: "全额行程单",
          2: void 0
        };
        1 == u.length || 2 == u.length && u[0] == u[1] ? y = v[u[0]] : T = u.map((function(e) {
          return v[e]
        }))
      }
      this.setData({
        segments: t,
        buyMoresegments: t.filter((function(e) {
          return e.seating && e.seating.diffSequence
        })),
        transferType: p,
        transferTitle: d,
        trafficInfos: e,
        trainWoFlag: s,
        trainNos: c,
        buyMore: f,
        preBook: l,
        mailTypeText: y,
        mailTypeList: T
      }), this.updateGrabInfo(t, e), this.getStudentPrice(), this.getLogoVersion(), this.getTGInfoConfig()
    },
    goExplain: function() {
      var e = this.data,
        t = e.transferType,
        a = e.isLaosTrain,
        i = e.isCrossBorder;
      if (t.indexOf("B") > -1) return this.goTBExplain(!0);
      var n = a ? "zlkj" : i ? "kj" : "qp",
        r = c.default.hxMinPath + '/webview/webview?needwrap=1&navBg={"frontColor":"#000000", "backgroundColor":"#ffffff"}&src=' + encodeURIComponent(c.default.h5Host + "/hcpzt/vitamin/instructions/tc?type=" + n);
      wx.navigateTo({
        url: r
      }), this.newUITrack("hx-b2-gpxz-click")
    },
    newUITrack: function(e) {
      var t = this.data.segments;
      if (t && t.length) {
        var a = t[0],
          i = t[t.length - 1],
          n = 2 == t.length ? "same_train" : "three_same_train";
        a.seating && [2, 3].includes(a.seating.flag) && (n = "buymore_" + n), i.seating && [2, 3].includes(i.seating.flag) && (n += "_buymore"), f.pushEvent(e, {
          fromcity: a.fromCity,
          fromcityid: a.fromCityId,
          tocity: i.toCity,
          tocityid: i.toCityId,
          fromdate: a.fromDate,
          planCode: this.data.urlOptions ? this.data.urlOptions.planCode : "",
          category: n
        })
      }
    },
    goCarExplain: function() {
      return this.goTBExplain()
    },
    goTBExplain: function(e) {
      var t = c.default.h5Host + "/hcpzt/vitamin/instructions/tc?type=qp&showType=" + (e ? 5 : 6);
      wx.navigateTo({
        url: c.default.hxMinPath + '/webview/webview?navBg={"frontColor":"#000000", "backgroundColor":"#ffffff"}&src=' + encodeURIComponent(t),
        fail: function() {
          wx.showToast({
            title: "页面跳转失败",
            icon: "none"
          })
        }
      })
    },
    goBaggageStatementUrlByH5: function(t) {
      var i = this;
      return a(e().mark((function t() {
        var a, n, r, s, l, u, p, d, g, h, m;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return a = i.data, n = a.segments, r = a.enjoyList, s = a.TIData, l = n.find((function(e) {
                return "I" === e.routeType
              })), u = f.shortObj(l, "seating.product", {}), p = f.shortObj(l, "seating.name", ""), d = {
                handleType: 2,
                handleData: {
                  transferServices: r || [],
                  product: u,
                  depCityName: l.depCityName,
                  arrCityName: l.arrCityName,
                  seatName: p,
                  TIData: s
                }
              }, e.next = 7, (0, o.handleTempData)(d);
            case 7:
              g = e.sent, h = g && g.data && g.data.soleKey, g && h && (m = c.default.apiHost + "/smarttravel/wxmp/#/purInstructions?soleKey=" + h, console.log(m, "国际+火的购票确认页面"), wx.navigateTo({
                url: "/page/home/webview/webview?src=" + encodeURIComponent(m),
                success: function() {},
                fail: function() {}
              }));
            case 10:
            case "end":
              return e.stop()
          }
        }), t, i)
      })))()
    },
    goBaggageStatementUrl: function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        t = this.data,
        a = t.transferType,
        i = t.segments,
        n = t.trueUnionFlightFlag,
        r = t.packageSalePrice,
        s = t.trafficInfos,
        l = t.ffDeductInfo,
        u = t.showDiscountStreng,
        p = t.preferentialItems;
      if (["TI", "IT"].includes(a)) this.goBaggageStatementUrlByH5();
      else {
        var d = e.findex;
        e && e.isnewpop && (i = e.segments);
        var g = "FF" === a,
          h = "FT" === a || "TF" === a,
          m = g ? n ? 5 : 4 : 1,
          y = i.filter((function(e) {
            return "F" === e.routeType
          })),
          T = {
            dcc: i[0].fromCityCode || i[1].fromCityCode,
            acc: i[1].toCityCode || i[0].toCityCode,
            segmentTags: y.map((function(e, t) {
              return {
                segmentType: m,
                tag: e.seating.tag,
                segmentIndex: t + 1
              }
            })),
            tcc: i[0].toCityCode || i[1].toCityCode || "",
            linkTrackerId: c.default.traceId,
            showType: g ? 4 : 3
          },
          v = this.data.flightProducts || [],
          b = 0;
        v && v.length && h && (T.tfCashbackWelfares = [
          [],
          []
        ], v.filter((function(e) {
          return 4 === e.speciallyDisplayType
        })).forEach((function(e) {
          T.tfCashbackWelfares[b].push({
            title: e.tag,
            content: e.remark
          })
        })));
        var I = f.shortObj(y[0], "seating.deductInfo", null);
        l && l.deduction && (I = l), I && (T.deductInfo = {
          title: I.labelPrefix + "¥" + I.deduction,
          content: I.deductRemark
        });
        var x = this.data.ancillaryActivities || [];
        T.ancillaryWelfares = [], v && v.length && h && v.filter((function(e) {
          return 1 === e.speciallyDisplayType
        })).forEach((function(e) {
          T.ancillaryWelfares[b] || (T.ancillaryWelfares[b] = []), T.ancillaryWelfares[b].push({
            title: e.tag,
            content: e.remark
          })
        })), x.forEach((function(e, t) {
          var a = e.segmentIndex - 1;
          T.ancillaryWelfares[a] || (T.ancillaryWelfares[a] = []), T.ancillaryWelfares[a].push({
            title: e.activityName,
            content: e.activityRemark || ""
          })
        })), g && !u && p && p.length && (T.showReduceInfo = !1, T.preferentials = {
          abTest: "A",
          values: p || []
        });
        var C = this.data.tfSeatingActivity;
        if (h && C && C.remark && C.tag && (T.tfWelfares = [{
            title: C.tag,
            content: C.remark
          }]), -1 != ["FT", "TF", "FF"].indexOf(a) && (T.isHaveShareFlight = (y || []).some((function(e) {
            return e.isCodeShareFlight
          }))), (g || h) && !e.isnewpop) {
          T.isTagSwitch = !!getApp().globalData.hxFlightSpeFieldHide, g && (T.transferType = n ? 1 : r ? 2 : 3);
          var w = f.shortObj(y[0], "seating", {}),
            A = f.shortObj(y[1], "seating", {});
          if (T.supplierInfo = {
              firstTrip: {},
              secondTrip: {}
            }, w && w.merchantNameFromIATA) {
            var k = "TF" == a ? 1 : 0;
            T.supplierInfo.firstTrip = {
              snapshotTag: w.tag,
              iata: w.iata || "",
              merchantId: w.merchantId || "",
              merchantNameFromIATA: w.merchantNameFromIATA || "",
              merchantLogoFromIATA: w.merchantLogoFromIATA || "",
              line: s && s.trafficInfos[k].fromCity + "-" + s.trafficInfos[k].toCity
            }
          }
          A && A.merchantNameFromIATA && (T.supplierInfo.secondTrip = {
            snapshotTag: A.tag,
            iata: A.iata || "",
            merchantId: A.merchantId || "",
            merchantNameFromIATA: A.merchantNameFromIATA || "",
            merchantLogoFromIATA: A.merchantLogoFromIATA || "",
            line: s && s.trafficInfos[1].fromCity + "-" + s.trafficInfos[1].toCity
          })
        }
        wx.showLoading(), (0, o.getBaggageStatement)(T).then((function(e) {
          if (wx.hideLoading(), 200 === e.code && e.data && e.data.h5url) {
            var t = e.data.h5url;
            if (!t) return;
            d && "FF" == a && (t = t + "&fIndex=" + (2 == d ? 1 : 1 == d ? 2 : d)), wx.navigateTo({
              url: "/page/home/webview/webview?src=" + encodeURIComponent(t)
            })
          } else {
            var i = ((e || {}).data || {}).error || "获取航班信息失败";
            wx.showToast({
              title: i,
              icon: "none"
            })
          }
        }))
      }
    },
    caluOilAndPortTax: function(e) {
      var t = 0;
      e.forEach((function(e) {
        t = (0, r.add)(t, e.cabin.airOilTax), t = (0, r.add)(t, e.cabin.airPortTax), e.cabin.infAirTaxPirce && (t = (0, r.add)(t, e.cabin.airTaxPirce))
      })), this.setData({
        oilAndPortTax: t
      })
    },
    bookXTap: function() {
      var e = this.selectComponent("#bookXPop");
      e && e.setConfig({
        closeTouch: !0,
        isCardLayout: !0,
        zIndex: 110,
        boxStyle: "z-index:110;height: calc(100vh - 160px);"
      }).show(), f.pushEvent("book2_空空B2填写页", {}, "B2预定享模块点击", "book2")
    },
    bookTransferMarket: function() {
      var e = this.selectComponent("#enjoyListPop");
      e && e.setConfig({
        title: "中转专享服务说明",
        zIndex: 110,
        buttons: [{
          txt: "我知道了"
        }]
      }).show(), f.pushEvent("book2_空空B2填写页", {}, "B2预定享模块点击", "book2")
    },
    expandDesc: function(e) {
      var t = e.currentTarget.dataset,
        a = t.index,
        i = t.id;
      this.triggerEvent("expandDesc", {
        index: a,
        id: i
      })
    },
    expandBindingDesc: function(e) {
      if (e.detail && e.detail.type && "TF" == e.detail.type) {
        var t = e.detail,
          a = t.index,
          i = t.id;
        this.triggerEvent("expandBindingDesc", {
          index: a,
          id: i
        })
      } else {
        var n = e.currentTarget.dataset,
          r = n.index,
          o = n.id;
        this.triggerEvent("expandBindingDesc", {
          index: r,
          id: o
        })
      }
    },
    expandProductDesc: function(e) {
      var t = (e.detail || {}).serviceid;
      this.triggerEvent("expandProductDesc", {
        serviceid: t
      })
    },
    bookEnjoyTap: function(e) {
      var t = e.currentTarget.dataset.id;
      this.triggerEvent("bookEnjoyTap", t)
    },
    expandDescTF: function(e) {
      var t = e.detail,
        a = t.index,
        i = t.id,
        n = t.type;
      this.triggerEvent("expandDesc", {
        index: a,
        id: i,
        type: n
      })
    },
    getStudentPrice: function() {
      var e = this.data,
        t = e.trafficInfos,
        a = e.tempInfos,
        i = e.transferType,
        n = t.totalPrice;
      n > 0 && a.some((function(e) {
        return e.cabin && e.cabin.mra > 0
      })) && "FF" == i && (a.forEach((function(e) {
        n -= e.cabin.mra
      })), this.setData({
        studentPrice: n
      }))
    },
    getTGInfoConfig: function() {
      var t = this;
      return a(e().mark((function a() {
        var i;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, (0, o.getCommonConfig)({
                key: "train_tcgrab_info"
              });
            case 2:
              i = e.sent, t.setData({
                tgInfo: f.shortObj(i, "data.train_tcgrab_info.txt", "")
              });
            case 4:
            case "end":
              return e.stop()
          }
        }), a, t)
      })))()
    },
    showTGInfo: function() {
      if (this.data.tgInfo) {
        var e = this.selectComponent("#tgInfoPop");
        e && e.setConfig({
          title: "上车购票提示",
          buttons: [{
            txt: "我知道了"
          }]
        }).show()
      }
    }
  }
});