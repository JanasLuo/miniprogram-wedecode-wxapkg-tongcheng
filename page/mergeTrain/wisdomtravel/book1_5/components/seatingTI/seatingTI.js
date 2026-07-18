var e = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");
require("../../../../../../@babel/runtime/helpers/Arrayincludes");
var t = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var a = arguments[t];
      for (var i in a) Object.prototype.hasOwnProperty.call(a, i) && (e[i] = a[i])
    }
    return e
  },
  a = require("../../../common/js/config"),
  i = require("../../../common/js/math.js"),
  n = require("../../../common/js/api/common"),
  r = require("../../../common/js/util"),
  o = require("../../../../../mergeTraincommon/script/tUtil.js");
require("../../../../../../util/regenerator-runtime.js");
Component({
  properties: {
    transferType: String,
    trafficInfos: Array,
    combinationSeats: {
      type: Array,
      value: [],
      observer: function(e) {
        var t = this,
          a = this.data,
          n = a.flag,
          r = a.refreshFlag,
          o = a.transferType,
          s = 0,
          c = 0;
        e && e.map((function(e, a) {
          var n = 0,
            r = 0,
            o = e.firstSeat || {},
            f = e.secondSeat || {};
          o.ownerType && "I" === o.ownerType ? n = (0, i.add)(n, o.seats) : r = (0, i.add)(r, o.seats), f.ownerType && "I" === f.ownerType ? n = (0, i.add)(n, f.seats) : r = (0, i.add)(r, f.seats), e.flightRest = n, e.trainRest = r, e.restMin = Math.min(n, r), e.index = a + 1, e.seatNames = o.seatName + "+" + f.seatName, s = (0, i.add)(s, r), c = (0, i.add)(c, n);
          var u = e.product || {};
          return (u.labels || []).length && (e = t.handleLabelInfo(u.labels, e)), e
        })), n || this.setData({
          flag: !0
        }), !n || e && e.length && s && (!r || c) || (c ? wx.showModal({
          title: "温馨提示",
          content: "当前火车票座席已售空，建议您单独预订机票或选购其他推荐方案",
          confirmText: "其它方案",
          confirmColor: "#06C584",
          success: function() {
            wx.navigateBack()
          }
        }) : (this.pushCommonEvent("hx-new-zxxz-ypjy-tk-show", {
          trafficType: o
        }), wx.showModal({
          title: "舱位已售空",
          content: "当前航班舱位已售空，请选购其它推荐方案",
          confirmText: "我知道了",
          confirmColor: "#06C584",
          showCancel: !1,
          success: function() {
            wx.navigateBack()
          }
        }))), this.setData({
          combinationSeatsInfo: e,
          refreshFlag: !1
        })
      }
    },
    flightCabinRefreshTime: {
      type: Number,
      value: 0
    },
    visitPageTimeStamp: Number,
    isFlightTimeChange: Boolean,
    enjoyList: {
      type: Object,
      value: {}
    },
    TIData: {
      type: Object,
      value: {}
    }
  },
  data: {
    flag: !1,
    refreshFlag: !1,
    combinationSeatsInfo: [],
    transferType: "",
    refId: "2000254664",
    planCode: ""
  },
  methods: {
    bookTI: function(e) {
      var t = e.currentTarget.dataset,
        a = t.item,
        i = t.flight,
        n = this,
        o = this.data,
        s = o.flightCabinRefreshTime,
        c = o.visitPageTimeStamp,
        f = o.combinationSeatsInfo,
        u = o.transferType,
        l = o.refId,
        d = o.planCode,
        m = o.trafficInfos,
        p = o.isFlightTimeChange,
        h = (m || []).map((function(e) {
          return e.trafficNo
        })).join(","),
        g = i && i.map((function(e) {
          return e.name
        })) || [];
      a.marketingActivitities && Array.isArray(a.marketingActivitities) && a.marketingActivitities.map((function(e) {
        "mz" == e.activeType && g.push(e.tag)
      }));
      var T = {
        trafficType: u,
        seats: [a.firstSeat.seatName || a.firstSeat.cabinDescription, a.secondSeat.seatName || a.secondSeat.cabinDescription],
        price: a.totalTicketPrice,
        reduceAmount: a.reduceAmount,
        marketingTag: g,
        refid: l,
        plancode: d,
        outrefId: this.data.outRefid,
        internationalTraffic: this.data.isLaosTrain,
        ruleCode: [a.firstSeat.fareRule && a.firstSeat.fareRule.ruleCode || "00000", a.secondSeat.fareRule && a.secondSeat.fareRule.ruleCode || "00000"],
        subsidyTag: a.deductInfo ? a.deductInfo.labelPrefix + "¥" + a.deductInfo.deduction : "",
        flightNo: h
      };
      this.pushCommonEvent("wx-zuoxixuanzenew-zuoxi1-click", T);
      var y = (new Date).valueOf(),
        v = (0, r.intMToHM)((0, r.timeDiff)(m[0].toDateTime, m[1].fromDateTime), "ch");
      if (y - c > 1e3 * s || p) {
        var C = p ? "当前航班时间已发生变化，中转停留时间变更为" + v + "，建议您返回列表下拉重新查询" : "您离开的这段时间航班信息可能发生了变动，建议您重新查询";
        wx.showModal({
          title: "温馨提示",
          content: C,
          confirmText: "重新查询",
          confirmColor: "#06C584",
          cancelColor: "#333333",
          success: function(e) {
            e.confirm && (p ? wx.navigateBack() : (n.setData({
              refreshFlag: !0
            }), n.triggerEvent("refresh")))
          }
        })
      } else if (0 === a.flightRest) {
        var x = [];
        if (f.map((function(e) {
            0 !== e.flightRest && x.push(e)
          })), !x.length) return this.pushCommonEvent("hx-new-zxxz-ypjy-tk-show", {
          trafficType: u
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
        trafficType: u,
        index: a.index,
        seats: [a.firstSeat.seatName || a.firstSeat.cabinDescription, a.secondSeat.seatName || a.secondSeat.cabinDescription],
        price: a.totalTicketPrice,
        mode: a.restMin,
        refId: l,
        planCode: d
      }), this.certainBookTI(a)
    },
    certainBookTI: function(e) {
      var t = e.firstSeat.isSaleBabyTicket || e.secondSeat.isSaleBabyTicket,
        a = this.setTempInfos(e);
      this.triggerEvent("next", {
        tempSerialId: "",
        seating: e,
        tempInfos: a,
        restMin: e.restMin,
        isSaleBabyTicket: t,
        deductBlacklist: []
      }, {
        bubbles: !0,
        composed: !0
      })
    },
    setTempInfos: function(e) {
      var a = e.firstSeat,
        i = e.secondSeat,
        n = 1,
        r = null,
        o = null,
        s = {
          clientManPrice: 0,
          clientChildPrice: 0,
          clientBabyPrice: 0,
          airOilTax: 0,
          airPortTax: 0,
          childAirOilTax: 0,
          childAirPortTax: 0,
          infantAirOilTax: 0,
          infantAirPortTax: 0,
          reduceAmount: 0
        };
      return "TI" === this.data.transferType ? (r = a, o = i) : (r = i, o = a, n = 2), r && o ? [r = {
        routeNo: n,
        serialNo: "",
        cabin: t({}, s, {
          clientManPrice: r.adtPrice,
          clientChildPrice: r.chdPrice,
          reduceAmount: 0
        })
      }, o = {
        routeNo: 2 === n ? 1 : 2,
        serialNo: "",
        cabin: t({}, s, {
          clientManPrice: (o.adtPrice || {}).price || 0,
          clientChildPrice: (o.chdPrice || {}).price || 0,
          clientBabyPrice: (o.infPrice || {}).price || 0,
          airTaxPirce: (o.adtPrice || {}).tax || 0,
          chdAirTaxPirce: (o.chdPrice || {}).tax || 0,
          infAirTaxPirce: (o.infPrice || {}).tax || 0,
          reduceAmount: 0
        })
      }] : []
    },
    goFlight: function(e) {
      wx.navigateTo({
        url: e
      })
    },
    handleLabelInfo: function(e, t) {
      var a = [],
        i = [],
        n = [],
        r = [],
        o = [];
      return e.forEach((function(e) {
        var t = e.type,
          s = e.name;
        "免费改期" === s || "免费退票" == s ? e.color = "green" : s && (["不得退改", "不得改签", "不得退票", "不得改期", "不可退改", "无托运行李", "无手提行李"].includes(s) || s.indexOf("以航司为准") > -1) && (e.color = "orange"), 7 == t ? n.push(e) : 4 == t || 5 == t ? i.push(e) : 2 == t || 3 == t ? a.push(e) : 8 == t ? o.push(e) : 9 == t && r.push(e)
      })), a.length > 0 && (a[a.length - 1].last = !0), i.length > 0 && (i[i.length - 1].last = !0), t.baggageLabel = a, t.refundEndorse = i, t.limitTags = n, t.productMZ = [], t.flightInfo = r, t.seatInfo = o, t
    },
    initBaggageStatementUrl: function(t) {
      var i = this;
      return function(e) {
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
      }(e().mark((function o() {
        var s, c, f, u, l, d, m, p, h, g, T, y, v, C, x;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (!i._openUrling) {
                e.next = 2;
                break
              }
              return e.abrupt("return");
            case 2:
              return i._openUrling = !0, s = t.currentTarget.dataset.product, c = t.currentTarget.dataset.type, f = i.data, u = f.trafficInfos, l = f.enjoyList, d = f.transferType, m = f.TIData, p = s.product, h = s.flightSeat, g = s.subsidy, T = "TI" === d ? u[1] : u[0], y = {
                handleType: 2,
                handleData: {
                  transferServices: l || [],
                  product: p,
                  depCityName: T.depCityName,
                  arrCityName: T.arrCityName,
                  seatName: h.name,
                  shared: T.shared,
                  TIData: m,
                  subsidy: g
                }
              }, e.next = 11, (0, n.handleTempData)(y);
            case 11:
              v = e.sent, C = v && v.data && v.data.soleKey, v && C && (x = a.apiHost + "/smarttravel/wxmp/#/purInstructions?soleKey=" + C + "&type=" + c, console.log(x, "国际+火的购票确认页面"), setTimeout((function() {
                i._openUrling = !1
              }), 300), wx.navigateTo({
                url: "/page/home/webview/webview?src=" + encodeURIComponent(x),
                success: function() {},
                fail: function() {
                  (0, r.toast)("页面跳转失败")
                }
              }));
            case 14:
            case "end":
              return e.stop()
          }
        }), o, i)
      })))()
    },
    getCommonEventParams: function() {
      var e = this.data,
        t = e.refId,
        a = e.planCode,
        i = e.transferType,
        n = e.trafficInfos;
      return {
        trafficType: i,
        fromCity: n[0].fromCity,
        toCity: n[1].toCity,
        fromDate: n[0].fromDateTime,
        refId: t,
        planCode: a
      }
    },
    pushCommonEvent: function(e, a) {
      var i = this.getCommonEventParams(),
        n = a ? t({}, i, a) : i;
      o.pushEvent(e, n)
    },
    getRouteInfo: function(e) {
      return (this.data.trafficInfos || []).map((function(t, a) {
        return {
          segmentIndex: t.stageNo,
          segmentType: 1,
          tripIndex: t.stageNo,
          tripType: "T" == t.routeType ? 4 : "I" == t.routeType ? 1 : 3,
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
              cabinCode: 0 === a ? e.firstSeat.seatCode : e.secondSeat.seatCode,
              seats: 0 === a ? e.firstSeat.seats : e.secondSeat.seats,
              price: 0 === a ? e.firstSeat.price : e.secondSeat.price
            }]
          }]
        }
      }))
    },
    showDisCountDetail: function(e) {
      var t = e.currentTarget.dataset,
        a = t.item,
        i = t.index;
      this.triggerEvent("showDisCountDetail", {
        item: a,
        index: i
      })
    }
  }
});