require("../../../../../../@babel/runtime/helpers/Arrayincludes");
var t = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function e(t) {
  return function() {
    var e = t.apply(this, arguments);
    return new Promise((function(t, a) {
      return function r(i, n) {
        try {
          var s = e[i](n),
            o = s.value
        } catch (t) {
          return void a(t)
        }
        return s.done ? void t(o) : Promise.resolve(o).then((function(t) {
          r("next", t)
        }), (function(t) {
          r("throw", t)
        }))
      }("next")
    }))
  }
}
require("../../../../../../@babel/runtime/helpers/Objectentries");
var a, r = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var a = arguments[e];
      for (var r in a) Object.prototype.hasOwnProperty.call(a, r) && (t[r] = a[r])
    }
    return t
  },
  i = require("../../../../../mergeTraincommon/new/script/reqService"),
  n = (a = i) && a.__esModule ? a : {
    default: a
  },
  s = require("../../../../../mergeTraincommon/new/script/config"),
  o = require("../../../../../mergeTraincommon/script/tUtil"),
  c = "../../../../../../util/",
  d = require(c + "util.js"),
  u = require(c + "md5.js"),
  m = require("../../../wistrain/common/common.js"),
  l = (getApp(), {
    TRAIN: "T",
    FLIGHT: "F",
    BUS: "B"
  }),
  f = function(t) {
    return t ? t.slice(0, 4) + "-" + t.slice(4, 6) + "-" + t.slice(6) : ""
  };
module.exports = Behavior({
  methods: {
    isObjEmpty: function(t) {
      if (null == t) return !0;
      if (Array.isArray(t) || "[object String]" === Object.prototype.toString.call(t)) return 0 === t.length;
      for (var e in t)
        if (t.hasOwnProperty(e)) return !1;
      return !0
    },
    trainTextNewFormat: function(t, e) {
      var a = t.tickets,
        r = void 0 === a ? {} : a,
        i = t.trafficNo,
        n = t.segmentTypeName,
        s = (r || {}).recommendedSeat || {},
        o = this.data.loveCare;
      return "FLIGHT" === n ? (o && t.airCompanyName.length > 6 ? t.airCompanyName.slice(0, 6) + "..." : t.airCompanyName) + " " + t.trafficNo : "" + (e && !o ? i : "") + s.seatName + (o ? "" : "(") + (s.seats >= 21 ? "有票" : s.seats) + (o ? "" : ")")
    },
    setExtendInfo: function(t, e) {
      if (t.fromDate = (t.fromDateTime || "").split(" ")[0] || "", t.toDate = (t.toDateTime || "").split(" ")[0] || "", t.trainNo = t.trafficNo || "", t.fromStation = t.fromStationName || "", t.toStation = t.toStationName || "", t.ticket = (t.tickets || {}).recommendedSeat || {}, e) {
        var a = e.segmentList,
          r = void 0 === a ? [] : a,
          i = (this.data.tdInfo || {}).depDate,
          n = r && r[0] || {},
          s = r && r[1] || {};
        e.transferDtos = e.segmentList, e.totalTime = e.totalRunTimeMinutes || 0, e.runTimeSpan = e.totalRunTimeMinutes || 0, e.waitTime = wx.tcDate(d.format(s.fromDateTime, "yyyy-MM-dd hh:mm:ss")).diff(d.format(n.toDateTime, "yyyy-MM-dd hh:mm:ss"), "minute"), e.day = wx.tcDate(d.format(f(e.toDate), "yyyy-MM-dd") || i).diff(d.format(f(e.fromDate), "yyyy-MM-dd") || i, "day")
      }
    },
    renderNewDataMap: function(t) {
      var e = t.segmentList,
        a = void 0 === e ? [] : e,
        i = t.combinationType,
        n = t.tickets,
        s = void 0 === n ? {} : n,
        o = t.tags,
        c = t.projectCategory,
        u = (this.data.tdInfo || {}).depDate,
        m = {
          sameTrainPlan: {
            isSame: !0,
            title: "直达换座"
          },
          transfersResponse: {
            isTransfer: !0,
            title: "中转推荐"
          },
          goTrainBuyTicket: {
            isOverBuy: !0,
            title: "多买推荐",
            subTitle: "原直达车次"
          },
          nearSameTrain: {
            isSame: !0,
            title: "直达换座"
          },
          BuyLessTicket: {
            isLessBuy: !0,
            title: "补票推荐",
            subTitle: "原直达车次"
          }
        } [i] || {},
        p = a && a[0] || {},
        T = a && a[1] || {};
      if ("FLIGHT" == c ? (m = {
          isTransfer: !0,
          title: "飞机直达"
        }, p = r({}, p, t), t.transferDtos = t.segmentList) : (this.setExtendInfo(p, t), this.setExtendInfo(T)), m.totalTime = t.totalRunTimeMinutes || 0, m.waitTime = wx.tcDate(d.format(T.fromDateTime, "yyyy-MM-dd hh:mm:ss")).diff(d.format(p.toDateTime, "yyyy-MM-dd hh:mm:ss"), "minute"), m.addDay = wx.tcDate(d.format(f(t.toDate), "yyyy-MM-dd") || u).diff(d.format(f(t.fromDate), "yyyy-MM-dd") || u, "day"), m.firstTrafficType = l[p.segmentTypeName] || "", m.secondTrafficType = l[T.segmentTypeName] || "", m.isSame) m.subTitle = ("nearSameTrain" == i ? "临近" : "原直达") + "车次, 在【" + p.toStationName + "】换座", t.diffSleeperPrice && "32" == t.sceneType && "nearSameTrain" !== i && (m.subTitle = "无需换车, 白天硬座一段,立省" + t.diffSleeperPrice + "元"), m.totalTimeText = this.timeFormat(t.totalRunTimeMinutes), m.waitTimeText = p.trafficNo, m.firstText = this.trainTextNewFormat(p), m.secondText = this.trainTextNewFormat(T);
      else if (m.isTransfer) {
        m.isFlightNonstop = "FLIGHT" === t.projectCategory, m.totalTimeText = (m.isFlightNonstop ? "" : "全程") + (m.isFlightNonstop ? t.totalRunTimeDesc : this.timeFormat(t.totalTime));
        if (m.title = {
            F: "飞机直达",
            FF: "飞机中转",
            FT: "飞机+火车",
            TF: "火车+飞机"
          } [t.transferType] || m.title, m.firstText = this.trainNewTextFormat(p, !0), m.isFlightNonstop) {
          var y = (t || {}).labelWithDesc,
            h = y && y[0] || {},
            g = h.name,
            b = h.desc;
          m.subTitle = g && b ? g + "·" + b : g || ""
        } else m.transferText = this.transferNewTextFormat(p, T, t.transferType), m.waitTimeText = "换乘" + this.timeFormat(t.waitTime), m.secondText = this.trainNewTextFormat(T, !0)
      } else if (m.isOverBuy || m.isLessBuy) {
        m.addDay = t.day;
        var C = (s || {}).recommendedSeat,
          S = void 0 === C ? {} : C,
          N = S.maxToStation,
          I = void 0 === N ? "" : N,
          v = S.maxFromStation,
          D = void 0 === v ? "" : v,
          x = this.data.loveCare;
        m.flag = S.flag, m.station = x && I.length > 5 ? I.slice(0, 5) + "..." : I, m.time = 3 == m.flag ? S.departureStartTime : S.arrivalEndTime, m.diffSequence = S.diffSequence, 5 == m.flag ? (m.sstation = x && D.length > 5 ? D.slice(0, 5) + "..." : D, m.estation = x && I.length > 5 ? I.slice(0, 5) + "..." : I) : (m.estation = x && I.length > 5 ? I.slice(0, 5) + "..." : I, m.sstation = m.estation), m.startTime = S.departureStartTime, m.endTime = S.arrivalEndTime, m.sdiffSequence = S.beforeDiffSequence || S.diffSequence, m.ediffSequence = S.afterDiffSequence || S.diffSequence, m.tickets = [], Object.entries(s).sort((function(t, e) {
          return t[1].price - e[1].price
        })).forEach((function(t, e) {
          "recommendedSeat" == t[0] && m.tickets.push(t[1].seatName + (x ? "" : "(") + (t[1].seats > 20 ? "有票" : t[1].seats) + (x ? "" : ")"))
        }))
      }
      var w = (o || []).filter((function(t) {
        return 101 == t.tagType
      }));
      if (w && w.length) {
        var P = w[0];
        m.title = P.tagHighLightDisplay || m.title, m.subTitle = P.tagDisplay || m.subTitle, m.isSame && "nearSameTrain" == i && (m.subTitle = "在【" + p.toStation + "】换座，" + m.subTitle)
      }
      return m
    },
    trainNewTextFormat: function(t, e) {
      var a = t.tickets,
        r = void 0 === a ? {} : a,
        i = t.trafficNo,
        n = t.segmentTypeName,
        s = (r || {}).recommendedSeat || {},
        o = this.data.loveCare;
      return "FLIGHT" === n ? (o && t.airCompanyName.length > 6 ? t.airCompanyName.slice(0, 6) + "..." : t.airCompanyName) + " " + t.trafficNo : "" + (e && !o ? i : "") + s.seatName + (o ? "" : "(") + (s.seats >= 21 ? "有票" : s.seats) + (o ? "" : ")")
    },
    transferNewTextFormat: function(t, e, a) {
      var r = "F" === a[0] ? t.toAirportShortName : t.toStationName,
        i = "F" === a[1] ? e.fromAirportShortName : e.fromStationName;
      return r + "转" + (r !== i ? i : "")
    },
    handleNewHxItem: function(t, e, a, i) {
      (this.data.revCurrSeat || {})._type, i = i || {}, t.crossrequestid = t.id;
      var n = 1 == this.ticketScene,
        s = r({}, i, {
          __position: e + 1
        });
      if (s.__render = this.renderNewDataMap(t), s = r({}, s, t), !a)
        if (32 == s.sceneType) "TT" !== s.transferType && this.setItemPoint(s, "show");
        else if (["transfersResponse", "sameTrainPlan"].includes(t.combinationType) && s.transferType.indexOf("F") < 0) this.setItemPoint(s, "show");
      else if (n) {
        var o = {
          refid: 1805199223,
          sceneid: "002005"
        };
        this.setSeatAndTabInfo(o, t), this.setTrackPointByFlight(s, "hx-xqydb-youpiaofangan-show", o)
      } else if ("transfersResponse" === s.combinationType && s.transferType.indexOf("F") > -1) {
        var c = {
          refid: "FLIGHT" === s.projectCategory ? 911200462 : 1814039806,
          plancode: 1003,
          transferType: s.transferType,
          type: "FLIGHT" === s.projectCategory ? "直达" : "中转"
        };
        this.setSeatAndTabInfo(c, t), this.setTrackPointByFlight(s, "hx-xqydb-wupiaofangan-show", c)
      } else "TT" !== s.transferType && this.setItemPoint(s, "show");
      return this.setData({
        isHasTicket: n
      }), s
    },
    getGrabTitleAb: function() {
      var a = this;
      return e(t().mark((function e() {
        var r, i, s;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (!a.hasGetGrabTitle) {
                t.next = 2;
                break
              }
              return t.abrupt("return");
            case 2:
              return t.next = 4, n.default.apiPost(m.apiUrl.configuration, {
                keys: ["20260122_qiangpiaohegui"],
                raw: !0
              });
            case 4:
              if (t.t0 = t.sent, t.t0) {
                t.next = 7;
                break
              }
              t.t0 = {};
            case 7:
              r = t.t0, i = ["B", "C", "D", "E", "F"].includes(o.shortObj(r, "iTrainSwitch.20260122_qiangpiaohegui", "Z")), s = i ? "出行成功率" : "抢票成功率", a.data.grabTitle = s, a.hasGetGrabTitle = !0, a.setData({
                grabTitle: s,
                grabAB: i
              });
            case 13:
            case "end":
              return t.stop()
          }
        }), e, a)
      })))()
    },
    handlePlanData: function(t, e, a, i, n, o) {
      o = o || {};
      var c = this.data || {},
        d = c.tdInfo,
        u = c.grabTitle,
        m = o.traceId,
        l = (o.data || {}).requestId,
        f = (this.data.revCurrSeat || {}).code,
        p = r({
          near: {
            banner: "直接抢{xx}，" + u + "{yy}|为您推荐100%保障出行方案",
            mainTitle: "保底抢票：有票保底+继续抢票",
            subTitle: "{zz}保底，同时抢票，抢到自动改签为抢到的票",
            label: "{zz}保底",
            subLabel: "100%保障出行",
            leftButton: "继续抢票",
            rightButton: "保底抢票"
          },
          same: {
            banner: "直接抢{xx}，" + u + "{yy}|为您推荐100%保障出行方案",
            mainTitle: "保底抢票：有票保底+继续抢票",
            subTitle: "先出{zz}，持续检测{xx}余票，抢到自动改签为{xx}",
            label: "同车次{zz}保底票",
            subLabel: "100%保障出行",
            leftButton: "继续抢票",
            rightButton: "保底抢票"
          },
          more: {
            banner: "直接抢{xx}，" + u + "{yy}|为您推荐100%保障出行方案",
            mainTitle: "保底抢票：有票保底+继续抢票",
            subTitle: "多买{zz}站保底，同时抢票，抢到自动改签为抢到的票",
            label: "多买{zz}站保底票",
            subLabel: "100%保障出行",
            leftButton: "继续抢票",
            rightButton: "保底抢票"
          }
        }, o.guaranteeGrabText || {});
      Object.keys(p).forEach((function(t) {
        var e = p[t];
        e && "string" == typeof e.banner && /抢票成功率/.test(e.banner) && (e.banner = e.banner.replace(/抢票成功率/g, u))
      }));
      var T = null,
        y = ((this.data.tdInfo || {}).trainAvs || []).find((function(t) {
          return t.seatClassCode == (a.grabSeatClass || f)
        })) || {};
      if ("bus" == t) T = r({
        isBd: i,
        position: e,
        _traceId: m,
        _type: t,
        _name: "汽车票",
        seatClassCode: a.recommendSeatClass || f,
        defaultSeat: y
      }, a, {
        baseScheduleInfo: {
          dptTime: a.fromTime,
          dptStation: a.fromStationName,
          arrStation: a.toStationName,
          ticketPrice: a.price,
          arrCityId: a.busToCityId,
          arrCityName: a.toCityName,
          arrStationId: a.toStationId,
          arvDateTime: a.toDate + " " + a.toTime + ":00.000",
          coachNo: a.coachNo,
          coachType: a.coachTypeCode,
          departure: a.fromCityName,
          destination: a.toCityName,
          dptCityId: a.busFromCityId,
          dptCityName: a.fromCityName,
          dptDate: a.fromDate,
          dptDateTime: a.fromDate + " " + a.fromTime + ":00.000",
          dptStationId: a.fromStationId,
          scheduleId: a.scheduleId,
          scheduleNo: a.scheduleNo,
          sign: a.sign,
          subscribe: a.subscribe,
          supplierCode: a.supplier,
          supplierId: a.supplierId,
          transferFlag: a.transferFlag
        },
        otherScheduleInfo: r({}, a.otherInfo || {}, {
          runTimeDesc: a.runTimeDesc
        }),
        txtConfig: {
          mainTitle: "保底抢票：汽车票保底+继续抢票",
          subTitle: "汽车保底，持续抢火车，抢票成功后车站将收取退改费",
          label: "汽车票",
          icon: "https://file.40017.cn/trainwechat/product/miniapp/bdp/icon_bus.png",
          rate: Number((100 * (a.grabRate ? a.grabRate : .5)).toFixed(1)),
          btnText: "保底抢票",
          sub: "为您推荐:汽车票出行方案"
        },
        grabRate: a.grabRate,
        requestid: l,
        _index: n
      });
      else if ("hx" == t) T = this.handleNewHxItem(a, n, 0 == e, {
        isBd: i,
        position: e,
        _traceId: m,
        _type: t,
        seatClassCode: a.seatClassCode || "",
        defaultSeat: y,
        grabRate: a.grabRate,
        requestid: l
      });
      else if ("train" == t) {
        var h = a.recommendSeatClass,
          g = a.trainInfo || {},
          b = (g.trainAvs.find((function(t) {
            return t.seatClassCode == h
          })) || {}).price;
        g = r({
          exPrice: b
        }, g), a.relatedTrainId = a.trainId;
        var C = r({}, a, {
          grabSeatName: s.seatClassEnum[a.grabSeatClass || f],
          grabSeatCode: a.grabSeatClass || f,
          grabTrainNo: d.trainCode,
          seatName: s.seatClassEnum[h]
        });
        if (1 === e && C.actualStation && C.actualStation.date) C.actualStation.time = C.actualStation.date.split(" ")[1] || "";
        else if (0 === e || 2 === e) {
          var S = {},
            N = C;
          switch (1 * N.type) {
            case 1:
              (S = r({}, p.same)).label = S.label.replace("{zz}", N.seatName), S.subTitle = S.subTitle.replace("{zz}", N.seatName), S.subTitle = S.subTitle.replace(/{xx}/g, N.grabSeatName);
              break;
            case 2:
              (S = r({}, p.near)).label = S.label.replace("{zz}", N.seatName), S.subTitle = S.subTitle.replace("{zz}", N.seatName);
              break;
            case 6:
              (S = r({}, p.more)).label = S.label.replace("{zz}", N.diffNum), S.subTitle = S.subTitle.replace("{zz}", N.diffNum), N.actualStation && N.actualStation.date && (N.actualStation.time = N.actualStation.date.split(" ")[1] || "")
          }
          S.banner && (S.banner = S.banner.replace("{xx}", N.grabSeatName), S.banner = S.banner.replace("{yy}", ""), S.rate = Number((100 * (a.grabRate ? a.grabRate : .5)).toFixed(1)), S.banner = S.banner.split("|")), N.txtConfig = S, C = N
        }
        T = {
          isBd: i,
          position: e,
          _traceId: m,
          defaultSeat: y,
          _type: t,
          seatClassCode: a.grabSeatClass || f,
          detailSchema: {
            seatClass: a.grabSeatClass || f,
            item: a
          },
          curPlan: C,
          bdTrainInfo: g,
          grabRate: a.grabRate,
          requestid: l
        }
      }
      return "hx" == t && -1 == ["TRANSFER", "FLIGHT", "TRAIN"].indexOf(T.projectCategory) && (T = null), T
    },
    getNewTravelPlan: function() {
      var a = this;
      return e(t().mark((function e() {
        var i, c, d, l, f, p, T, y, h, g, b, C, S, N, I, v, D, x, w, P, E, k, A, R, M, _, F, B, q, L, O, Y, G, U;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (i = a.data.tdInfo || {}, c = i.trainCode, d = i.trainAvs, l = i.id, f = i.depDate, p = i.depCityId, T = i.depCityName, y = i.arrCityId, h = i.arrCityName, g = i.depStationName, b = i.depStationCode, C = i.arrStationName, S = i.arrStationCode, N = a.data.revCurrSeat || {}, I = N._type, v = N.code, D = [], x = {}, d.map((function(t) {
                  0 == t.num && (D.push(s.seatClassEnum[t.seatClassCode]), x[s.seatClassEnum[t.seatClassCode]] = t.seatClassCode)
                })), w = {
                  platId: "852",
                  rateParams: {
                    trainno: c,
                    startstationname: g,
                    endstationname: C,
                    departdate: f,
                    seatclass: D,
                    seatclassMap: x,
                    type: 1,
                    depStationCode: b,
                    arrStationCode: S,
                    revCurrSeat: v,
                    isNewRateParams: !0
                  },
                  trainId: l,
                  sceneName: "TRAIN_DETAIL_BOTTOM_PLAN",
                  date: f
                }, P = m.apiUrl.getCombinationPlan, "sameTrain" !== I && ((w = r({
                  fromCityId: p,
                  fromCityName: T,
                  toCityId: y,
                  toCityName: h,
                  fromStationName: g,
                  fromStationCode: b,
                  toStationName: C,
                  toStationCode: S,
                  seatClass: v
                }, w)).sceneName = "TRAIN_DETAIL_BOTTOM_SEAT_PLAN", P = m.apiUrl.getRecommendMix), E = u.md5(o.jsonToQueryString(w)), "sameTrain" !== I && a.hcpSeatReqKey && (E = a.hcpSeatReqKey), !a.resDataMap || !a.resDataMap[E]) {
                t.next = 15;
                break
              }
              t.t0 = a.resDataMap[E], t.next = 21;
              break;
            case 15:
              return t.next = 17, n.default.apiPost(P, w);
            case 17:
              if (t.t1 = t.sent, t.t1) {
                t.next = 20;
                break
              }
              t.t1 = {};
            case 20:
              t.t0 = t.t1;
            case 21:
              for (k = t.t0, A = wx.tcUtil.get(k, "combinationPlans", []), "sameTrain" !== I && (R = wx.tcUtil.get(k, "mixPlans", []), M = wx.tcUtil.get(k, "seatPlans", {}), ((A = R.length ? R : M[(a.data.revCurrSeat || {}).code] || []).length || !a.isObjEmpty(M)) && (a.hcpSeatReqKey = E)), a.ticketScene = wx.tcUtil.get(k, "ticketScene", 0), a.requestIdForPoint = wx.tcUtil.get(k, "requestId", ""), a.resDataMap = a.resDataMap || {}, a.data.isStu && (A = A.filter((function(t) {
                  return !("TRAIN_GUARANTEE" === t.category)
                }))), _ = a.data || {}, F = _.planInfo, (F.combinationPlans || []).some((function(t) {
                  return ["sameTrainPlan", "threeSameTrainPlan"].includes(t.combinationType)
                })) && (A.find((function(t) {
                  return "sameTrainPlan" === t.combinationType
                })) && (A = A.filter((function(t) {
                  return !("TRAIN_GUARANTEE" === t.category || "VEHICLE_GUARANTEE" === t.category)
                })))), (A && A.length > 0 || !a.isObjEmpty((k || {}).seatPlans || {})) && (a.resDataMap[E] = k), B = null, q = [], L = 0; L < A.length; L++) Y = (O = {
                VEHICLE_GUARANTEE: "bus",
                TRAIN_GUARANTEE: "train"
              })[A[L].category] || "hx", G = !!O[A[L].category], (B = a.handlePlanData(Y, 1, A[L], G, L, k)) && q.push(B);
              a.setData({
                travelPlans: q
              }), (U = q.filter((function(t) {
                return t.isBd
              }))).length && U.forEach((function(t) {
                "train" != t._type ? o.pushEvent("Traindetail-pagebaodi-show", a.getBdEventData1(1, t)) : "CROSS" != t.showType && o.pushEvent("styleOneRevealGrap_show", a.getBdEventData(t, "1769443496"))
              })), a.handleAllDataEvent(1, q), a.getDiscountTags();
            case 40:
            case "end":
              return t.stop()
          }
        }), e, a)
      })))()
    },
    getPopPlan: function(a) {
      var r = this;
      return e(t().mark((function i() {
        return t().wrap((function(i) {
          for (;;) switch (i.prev = i.next) {
            case 0:
              return i.abrupt("return", new Promise(function() {
                var i = e(t().mark((function e(i) {
                  var c, d, u, l, f, p, T, y, h, g, b, C, S, N, I, v, D, x, w, P, E, k, A, R, M, _, F, B, q;
                  return t().wrap((function(t) {
                    for (;;) switch (t.prev = t.next) {
                      case 0:
                        return t.prev = 0, c = r.data.tdInfo || {}, d = c.trainCode, u = c.trainAvs, l = c.id, f = c.depDate, p = c.depCityId, T = c.depCityName, y = c.arrCityId, h = c.arrCityName, g = c.depStationName, b = c.depStationCode, C = c.arrStationName, S = c.arrStationCode, N = r.data.revCurrSeat || {}, I = N.code, v = (a || {}).code || I, D = [], x = {}, u.map((function(t) {
                          0 == t.num && (D.push(s.seatClassEnum[t.seatClassCode]), x[s.seatClassEnum[t.seatClassCode]] = t.seatClassCode)
                        })), w = {
                          platId: "852",
                          rateParams: {
                            trainno: d,
                            startstationname: g,
                            endstationname: C,
                            departdate: f,
                            seatclass: D,
                            seatclassMap: x,
                            type: 1,
                            depStationCode: b,
                            arrStationCode: S,
                            revCurrSeat: I,
                            isNewRateParams: !0
                          },
                          trainId: l,
                          sceneName: "TRAIN_DETAIL_GRAB_POPUP",
                          seatClass: v,
                          date: f,
                          fromCityId: p,
                          fromCityName: T,
                          toCityId: y,
                          toCityName: h,
                          fromStationName: g,
                          fromStationCode: b,
                          toStationName: C,
                          toStationCode: S
                        }, t.next = 11, n.default.apiPost(m.apiUrl.getRecommendMix, w);
                      case 11:
                        if (t.t0 = t.sent, t.t0) {
                          t.next = 14;
                          break
                        }
                        t.t0 = {};
                      case 14:
                        for (P = t.t0, E = [], k = wx.tcUtil.get(P, "mixPlans", []), r.ticketScene = wx.tcUtil.get(P, "ticketScene", 0), E = k || [], r.data.isStu && (E = E.filter((function(t) {
                            return !("TRAIN_GUARANTEE" === t.category)
                          }))), A = null, R = [], M = 0; M < E.length; M++) F = (_ = {
                          VEHICLE_GUARANTEE: "bus",
                          TRAIN_GUARANTEE: "train"
                        })[E[M].category] || "hx", B = !!_[E[M].category], (A = r.handlePlanData(F, 0, E[M], B, M, P)) && R.push(A);
                        (q = R.filter((function(t) {
                          return t.isBd
                        }))).length && q.forEach((function(t) {
                          "train" != t._type && o.pushEvent("Traindetail-pagebaodi-show", r.getBdEventData1(1, t))
                        })), r.handleAllDataEvent(1, R), i(R), t.next = 32;
                        break;
                      case 29:
                        t.prev = 29, t.t1 = t.catch(0), i([]);
                      case 32:
                      case "end":
                        return t.stop()
                    }
                  }), e, r, [
                    [0, 29]
                  ])
                })));
                return function(t) {
                  return i.apply(this, arguments)
                }
              }()));
            case 1:
            case "end":
              return i.stop()
          }
        }), i, r)
      })))()
    },
    goToBook15: function(t, e) {
      var a = (this.data.revCurrSeat || {})._type;
      if (e = e || {}, "noticketPop" != t) e = t.currentTarget.dataset.type, this.setItemPoint(e, "click");
      else if ("sameTrain" == a || "transfersResponse" === e.combinationType && e.transferType.indexOf("F") > -1) {
        var r = void 0,
          i = void 0;
        1 == this.ticketScene ? (r = "hx-xqydb-youpiaofangan-click", i = {
          refid: 1805199223,
          sceneid: "002005"
        }) : (r = "hx-xqydb-wupiaofangan-click", i = {
          refid: "F" === e.transferType ? 911200462 : 1814039806,
          plancode: 1003,
          transferType: e.transferType,
          type: "F" === e.transferType ? "直达" : "中转"
        }), this.setSeatAndTabInfo(i, e), this.setTrackPointByFlight(e, r, i)
      }
      if (this.handleAllDataEvent(0, [e]), ["goTrainBuyTicket", "BuyLessTicket"].includes(e.combinationType)) e.dmRefid = "noticketPop" != t ? "" : "1565527268", e.dmRefid = e.refId || ("noticketPop" != t ? "" : "1565527268"), this.triggerEvent("duomaiSearch", e);
      else if (e.jumpUrl) return void wx.navigateTo({
        url: e.jumpUrl
      })
    },
    getDiscountTags: function(a) {
      var r = this;
      return e(t().mark((function e() {
        var i, s, c, d, u, l;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if ((i = r.data.travelPlans || []).length) {
                t.next = 3;
                break
              }
              return t.abrupt("return");
            case 3:
              if (s = i.filter((function(t) {
                  return ["TT", "TTT"].includes(t.transferType)
                })), (c = "old" === a ? r.getOldDiscountParams(s) : r.getDiscountParams(s)).length) {
                t.next = 7;
                break
              }
              return t.abrupt("return");
            case 7:
              return d = {
                pageId: "S_BOOK_1",
                trips: c,
                source: "old" === a ? "TRAIN_DETAIL_BTM_INSERT_OLD" : "TRAIN_DETAIL_BTM_INSERT",
                isNewParams: !0
              }, t.next = 10, n.default.apiPost(m.apiUrl.getDiscountTags, d);
            case 10:
              u = t.sent, l = o.shortObj(u, "data"), r.setData({
                hxMixDiscountTags: l
              }), s.filter((function(t) {
                r.setItemPoint(t, "show")
              }));
            case 14:
            case "end":
              return t.stop()
          }
        }), e, r)
      })))()
    },
    showDiscountGuide: function(t) {
      var e = this,
        a = o.shortObj(t, "currentTarget.dataset.type");
      if (a) {
        var r = this.data.hxMixDiscountTags ? this.data.hxMixDiscountTags[a.transferPlanId] : null;
        if (r) {
          var i = this.selectComponent("#hxGuideMarketingPop");
          i && i.show({
            callBack: function() {
              return e.goToSmart(t)
            },
            discountData: r
          })
        }
      }
    },
    getCityInfo: function(t) {
      if (t && (t.transferDtos || []).length) return "TTT" === t.sameTrainTypeCode ? {
        fcId1: t.fromCityId,
        fcId2: t.transferCityId,
        fcId3: t.secondTransferCityId,
        tcId1: t.transferCityId,
        tcId2: t.secondTransferCityId,
        tcId3: t.toCityId
      } : "TT" === t.transferType && "TTT" !== t.sameTrainTypeCode ? {
        fcId1: t.fromCityId,
        fcId2: t.transferCityId,
        tcId1: t.transferCityId,
        tcId2: t.toCityId
      } : void 0
    },
    getDiscountParams: function() {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      try {
        return t.map((function(t) {
          var e = t.segmentList || [];
          if (!e.length) return null;
          if (!e.every((function(t) {
              return t.fromDate && t.ticket
            }))) return null;
          var a = t.combinationType;
          return {
            id: t.transferPlanId,
            transferType: t.transferType,
            combinationType: a,
            price: t.totalPrice,
            departureCityId: t.fromCityId,
            arrivalCityId: t.toCityId,
            departureDate: wx.tcDate(e[0].fromDateTime).format("YYYY-MM-DD"),
            segments: e.map((function(t) {
              return {
                type: "TRAIN",
                departureTime: wx.tcDate(t.fromDateTime).format("YYYY-MM-DD HH:mm:ss"),
                arrivalTime: wx.tcDate(t.toDateTime).format("YYYY-MM-DD HH:mm:ss"),
                departureStationCode: t.fromStationCode,
                arrivalStationCode: t.toStationCode,
                trainCode: t.trafficNo,
                trainType: t.trainClass,
                seat: {
                  seatName: t.ticket.seatName,
                  num: t.ticket.seats,
                  price: Number(t.ticket.price),
                  seatClass: t.ticket.seatClassCode
                }
              }
            }))
          }
        })).filter((function(t) {
          return t
        }))
      } catch (t) {
        return []
      }
    },
    getOldDiscountParams: function() {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      try {
        var e = function() {
          var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          if (!t) return "";
          var e = parseInt(t.substring(0, 4), 10),
            a = parseInt(t.substring(4, 6), 10),
            r = parseInt(t.substring(6, 8), 10);
          return e + "-" + a + "-" + r
        };
        return t.map((function(t) {
          var a = t.transferDtos || [];
          if (!a.length) return null;
          if (!a.every((function(t) {
              return t.trainDate && t.ticket
            }))) return null;
          var r = t.combinationType;
          return {
            id: t.transferPlanId,
            transferType: t.transferType,
            combinationType: r,
            price: t.totalPrice,
            departureCityId: t.fromCityId,
            arrivalCityId: t.toCityId,
            departureDate: wx.tcDate(e(t.fromDate)).format("YYYY-MM-DD"),
            segments: a.map((function(t) {
              var a = wx.tcDate(e(t.trainDate)),
                r = t.addDay && Number(t.addDay) ? a.add(Number(t.addDay), "days") : a,
                i = a.format("YYYY-MM-DD"),
                n = r.format("YYYY-MM-DD");
              return {
                type: "TRAIN",
                departureTime: wx.tcDate(i + " " + t.fromTime).format("YYYY-MM-DD HH:mm:ss"),
                arrivalTime: wx.tcDate(n + " " + t.toTime).format("YYYY-MM-DD HH:mm:ss"),
                departureStationCode: t.fromStationCode,
                arrivalStationCode: t.toStationCode,
                trainCode: t.trainNo,
                trainType: t.trainClass,
                seat: {
                  seatName: t.ticket.seatName,
                  num: Number(t.ticket.seats),
                  price: Number(t.ticket.price)
                }
              }
            }))
          }
        })).filter((function(t) {
          return t
        }))
      } catch (t) {
        return []
      }
    }
  }
});