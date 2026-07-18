require("../../../../../../@babel/runtime/helpers/Arrayincludes"), require("../../../../../../@babel/runtime/helpers/Objectentries");
var t = function(t, e) {
    if (Array.isArray(t)) return t;
    if (Symbol.iterator in Object(t)) return function(t, e) {
      var a = [],
        i = !0,
        r = !1,
        o = void 0;
      try {
        for (var n, m = t[Symbol.iterator](); !(i = (n = m.next()).done) && (a.push(n.value), !e || a.length !== e); i = !0);
      } catch (t) {
        r = !0, o = t
      } finally {
        try {
          !i && m.return && m.return()
        } finally {
          if (r) throw o
        }
      }
      return a
    }(t, e);
    throw new TypeError("Invalid attempt to destructure non-iterable instance")
  },
  e = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var a = arguments[e];
      for (var i in a) Object.prototype.hasOwnProperty.call(a, i) && (t[i] = a[i])
    }
    return t
  },
  a = require("../../../../../mergeTraincommon/new/script/base"),
  i = require("../../../../../mergeTraincommon/script/tUtil.js"),
  r = require("../../../../../../util/util.js"),
  o = require("../../../wistrain/common/common.js"),
  n = require("../../../common/common.js");
new a.BaseTpl;
Component({
  properties: {
    heguiAbTest: Boolean,
    grabTitle: {
      type: String,
      value: "抢票成功率"
    },
    grabPreRateConfig: {
      type: Array,
      value: []
    }
  },
  data: {
    trainsInfo: {},
    seat: {},
    grapRate: 20,
    differenceTime: 0,
    differencPrice: 0,
    maidianValue: {
      planCode: "020001",
      sameTrainPlan: !1,
      uuid: "",
      noTickect: {
        sort: "",
        Type: ""
      },
      seat_click: "",
      old_grab_rate: "20%"
    },
    SEAT_CLASS_CODES: {
      0: "棚车",
      1: "硬座",
      2: "软座",
      3: "硬卧",
      4: "软卧",
      5: "包厢硬卧",
      6: "高级软卧",
      7: "一等软座",
      8: "二等软座",
      9: "商务座",
      A: "高级动卧",
      B: "混编硬座",
      C: "混编硬卧",
      D: "优选一等",
      E: "特等软座",
      F: "动卧",
      G: "高级软卧",
      H: "一人软包",
      I: "一等双软",
      J: "二等双软",
      K: "混编软座",
      L: "混编软卧",
      M: "一等座",
      O: "二等座",
      P: "特等座",
      Q: "多功能座/观光座",
      S: "一等包座",
      QTXB: "其他席别",
      W: "无座"
    }
  },
  created: function() {
    this.noTicketPop = this.selectComponent("#noTicketPop")
  },
  methods: {
    init: function(t, e, a) {
      var i = a || {},
        r = i.seat,
        o = i.queryDateF,
        n = i.isHasTicket,
        m = i.rate,
        s = i.train,
        f = i.travelRecommend,
        T = i.freeLightSpeed;
      if (this.queryDateF = o, this.travelRecommend = f, this.data.maidianValue.uuid = t.crossrequestid || "", this.setData({
          orginalLogic: e,
          "maidianValue.seat_click": r.cn,
          currSeat: r,
          freeLightSpeed: T
        }), 1 * m > 0) {
        var c = parseFloat((100 * m).toFixed(1));
        this.setData({
          grapRate: c,
          "maidianValue.old_grab_rate": c
        })
      }
      var l = {};
      return !t || n ? void(e && e()) : (l = t ? this.handleDataTransfer(t) : {}) ? void this.solutionAHandle({
        train: s
      }, r, l, e) : void(e && e())
    },
    timeFormat: function(t) {
      var e = 0,
        a = t;
      return t >= 60 && (e = parseInt(t / 60), a = t % 60), (e > 0 ? e + "时" : "") + (a > 0 ? a + "分" : "")
    },
    handleDataTransfer: function(a) {
      if ("TRAIN" == a.projectCategory) return a.Type = 5, e({}, a, {
        Type: 5,
        itemIdWithDate: a.id + a.fromDate
      });
      var i = {
        sameTrainPlan: 1,
        transfersResponse: 2,
        goTrainBuyTicket: 3,
        BuyLessTicket: 4
      } [a.combinationType];
      if (i) {
        var r = a.transferDtos,
          o = void 0 === r ? [] : r,
          n = a.tickets,
          m = void 0 === n ? {} : n,
          s = (m || {}).recommendedSeat,
          f = void 0 === s ? {} : s,
          T = t(o, 2),
          c = T[0],
          l = void 0 === c ? {} : c,
          u = T[1],
          d = void 0 === u ? {} : u,
          p = e({}, a, {
            Type: i,
            CrossDay: a.day,
            itemIdWithDate: a.itemId + a.fromDate
          });
        if ([3, 4].includes(i)) {
          p.title = a.trainNo + (4 === i ? "补票几站" : "多买几站"), p.TagList = ["原直达车次"], p.FromTime = 3 == f.flag ? f.departureStartTime : a.fromTime, p.FromDateTime = 3 == f.flag ? f.fromDataTime : a.fromDateTime, p.ToDateTime = 3 == f.flag ? f.toDateTime : a.toDateTime, p.ToTime = 2 == f.flag ? f.toTime : a.toTime, p.From = 3 == f.flag ? f.maxToStation : a.fromStation, p.To = 2 == f.flag ? f.maxToStation : a.toStation, p.TrainNo = a.trainNo, p.MiddleStation = 1 == f.flag ? f.midToStation || f.maxToStation : 2 == f.flag ? a.toStation : 3 == f.flag ? a.fromStation : f.maxToStation, p.TimeContent = (1 == f.flag ? "补票" : "多买") + f.diffSequence + "站", p.TimeContentInt = a.runTimeSpan, p.Price = (f.price || "").replace(".0", ""), p.PayUponArrivalType = 1 == f.flag ? 1 : 2 == f.flag ? 3 : 2, 5 == f.flag && (p.PayUponArrivalType = 5), p.Content = 1 == f.flag ? "建议您先购买@" + a.fromStation + "-" + f.midToStation + "@，剩余" + f.diffSequence + "站向乘务员补票" : "建议您多买" + f.diffSequence + "站，购买@" + (3 == f.flag ? f.maxToStation : a.fromStation) + "-" + (2 == f.flag ? f.maxToStation : f.toStation) + "@，在@" + (2 == f.flag ? a.toStation : 3 == f.flag ? a.fromStation : f.maxToStation) + "@" + (2 == f.flag ? "下" : "上") + "车", p.MiddleStationTime = 2 == f.flag ? a.toTime : 3 == f.flag ? a.fromTime : f.toTime, p.sTime = f.departureStartTime, p.eTime = f.arrivalEndTime, p.fromTime = a.fromTime, p.toTime = a.toTime, 5 == f.flag ? (p.start = f.maxFromStation, p.end = f.maxToStation) : (p.end = f.maxToStation, p.start = p.end), p.from = a.fromStation, p.to = a.toStation, p.sTimeContent = "多买" + (f.beforeDiffSequence || f.diffSequence) + "站", p.eTimeContent = "多买" + (f.afterDiffSequence || f.diffSequence) + "站", p.buyMoreSeat = [];
          var S = m.recommendedSeat;
          if (S && "" !== String(S.seatName || "").trim()) p.buyMoreSeat = [S.seatName + "(" + (S.seats > 20 ? "有票" : S.seats) + ")"];
          else {
            var y = Object.entries(m).sort((function(t, e) {
                return t[1].price - e[1].price
              })),
              g = "";
            y.forEach((function(t) {
              "noSeat" == t[0] ? g = t[1].seatName + "(" + (t[1].seats > 20 ? "有票" : t[1].seats) + ")" : "recommendedSeat" != t[0] && p.buyMoreSeat.length < 3 && p.buyMoreSeat.push(t[1].seatName + "(" + (t[1].seats > 20 ? "有票" : t[1].seats) + ")")
            })), p.buyMoreSeat.length < 3 && p.buyMoreSeat.push(g)
          }
        } else p.FromTime = l.fromTime, p.FromDateTime = a.fromDate + " " + a.fromTime, p.ToTime = d.toTime, p.ToDateTime = a.toDate + " " + a.toTime, p.From = l.fromStation, p.To = d.toStation, p.TrainNo = "换乘" + a.waitTime + "分钟", p.TimeContent = this.timeFormat(a.totalTime), p.TimeContentInt = a.totalTime, p.Price = a.totalPrice, p.PayUponArrivalType = 0, p.Content = "", p.ExtInfo = {
          ts1: [l.fromStation, l.toStation, l.trainDate, l.trainNo, l.presellTime, l.fromTime, ""],
          ts2: [d.fromStation, d.toStation, d.trainDate, d.trainNo, d.presellTime, d.fromTime, ""],
          cities: [a.fromCity, a.transferCity, a.toCity],
          at: a.totalTime,
          tt: a.waitTime,
          planCode: "",
          transferType: a.transferType,
          dataResource: "",
          pl: [l.fromStation, l.toStation, d.fromStation, d.toStation],
          ti: [l.fromTime, l.toTime, d.fromTime, d.toTime]
        }, 1 === i ? (p.TagList = ["原直达车次", "仅需中途换座"], p.Title = l.trainNo + "分段购票", p.SeatContent = ["第一程：" + l.trainNo + " " + l.ticket.seatName, "第二程：" + d.trainNo + " " + d.ticket.seatName], p.sameFirstSeat = l.ticket.seatName, p.sameSecondSeat = d.ticket.seatName, p.sameTransferTrainNo = l.trainNo, p.transferStation = l.toStation, p.MiddleStation = l.toStation + "中转") : 2 === i && (p.Title = "中转方案", p.TagList = ["有票"], p.diffTransferStation = l.toStation === d.fromStation ? null : [l.toStation, d.fromStation], p.SeatContent = ["" + l.trainNo + l.ticket.seatName + "(有票)", "" + d.trainNo + d.ticket.seatName + "(有票)"], p.MiddleStation = l.toStation + "转");
        return p
      }
    },
    solutionAHandle: function(t, e, a, m) {
      var s = r.format(new Date, "yyyyMMdd"),
        f = a.itemId,
        T = a.itemIdWithDate,
        c = i.getStorage("getShowPopItem") || [],
        l = i.getStorage("solutionsItem") || [],
        u = c.length > 0 && c.some((function(t) {
          return t.currentClickTime === s && t.currentClickItemWithDate === T
        })),
        d = l.length > 0 && l.some((function(t) {
          return t.itemTime === s && t.itemId === f
        }));
      c.push({
        currentClickTime: s,
        currentClickItemWithDate: T
      }), i.setStorage("getShowPopItem", c);
      var p = {
        1: "SameTrain",
        2: "TT",
        3: "BuyMore",
        4: "BuyLess",
        5: "NearTrain"
      };
      if (u || d) m && m(1);
      else {
        if (this.noTicketPop.setConfig({
            boxStyle: "overflow: visible;"
          }).showPopMasker(), 1 === a.Type && a.CrossDay && (a._fromDate = wx.tcDate(a.FromDateTime).format("M月D日"), a._toDate = wx.tcDate(a.toDate).format("M月D日")), 2 === a.Type) {
          var S = e.price,
            y = a.Price ? Number(a.Price) : 0;
          if (S && y) {
            var g = S - y;
            a._diffPrice = g > 0 ? g : null
          }
          var h = a.segmentList || [];
          if (h.length) {
            var D = h[0],
              v = h[h.length - 1];
            a._diffStation = 2 === h.length && D.toStationCode !== v.fromStationCode
          }
        }
        if (3 === a.Type) {
          a._fromDate = wx.tcDate(a.fromDate).format("M月D日"), a._toDate = wx.tcDate(a.toDate).format("M月D日");
          var P = i.shortObj(a, "tickets.recommendedSeat");
          if (P) {
            a._diffPrice = P.payMoreMoney;
            var b = 2 === a.PayUponArrivalType ? P.diffSequence : P.beforeDiffSequence,
              C = 3 === a.PayUponArrivalType ? P.diffSequence : P.afterDiffSequence;
            a._buyMoreCount = (b || 0) + (C || 0), [2, 5].includes(a.PayUponArrivalType) && (a._aheadBuyMoreDate = wx.tcDate(P.fromDateTime).format("M月D日")), [3, 5].includes(a.PayUponArrivalType) && (a._backBuyMoreDate = wx.tcDate(P.toDateTime).format("M月D日"))
          }
        }
        if (5 === a.Type) {
          var k = t.train || {},
            M = a.depDate,
            x = M + " " + k.fmtime,
            N = i.getDateTime(x).getTime(),
            I = i.getDateTime(M).getTime() - N;
          a._diffTime = I > 0 ? Math.ceil(I / 60 / 1e3) : null, a.runTimeMin && (a._runTimeLabel = this.timeFormat(a.runTimeMin));
          var q = a.trainAvs || [];
          q.forEach((function(t) {
            t.num = Number(t.num) || 0
          }));
          var F = q.find((function(t) {
            return t.seatClassCode === e.code
          }));
          F && (a._Price = F.price)
        }
        this.setData({
          trainsInfo: t.train,
          seat: e,
          firstSolutions: a,
          "maidianValue.sameTrainPlan": 1 == a.Type,
          "maidianValue.noTickect": {
            sort: "1",
            Type: p[a.Type]
          }
        });
        var w = this.queryDateF + " " + a.FromTime,
          _ = [];
        for (var A in t.train.ticketstatus) {
          var B = t.train.ticketstatus[A];
          B && _.push(parseInt(B.seats))
        }
        this.hxPoint = Object.assign({}, this.data.maidianValue, {
          fromStation: a.From,
          toStation: a.To,
          trainNo: 2 == a.Type || 1 == a.Type ? "" : a.TrainNo,
          rainNolist: (2 == a.Type || 1 == a.Type) && a.SeatContent || "",
          price: a.Price,
          fromDate: w,
          toDate: i.formatDate(i.getDateTime(w).getTime() + 24 * a.CrossDay * 60 * 60 * 1e3, "yyyy-MM-dd") + " " + a.ToTime,
          grapSeat: e.cn,
          grapTrainno: t.train.trainno,
          grapSeatsnum: _.reduce((function(t, e) {
            return t + e
          }), 0),
          grapFromdatetime: this.queryDateF + " " + t.train.fmtime,
          grapTodatetime: t.train.ToDateTime,
          grapRuntime: t.train.usedtimeps,
          grapTo: t.train.tocity,
          grapFrom: t.train.fmcity,
          grapPrice: e.price,
          itemid: a.itemId,
          itemId: "B",
          type: p[a.Type]
        }), i.pushEvent("hx-rechxtc-show", this.hxPoint);
        var L = this.data.firstSolutions;
        if (2 == L.Type) {
          var j = L.TimeContentInt - t.train.usedtimeps,
            E = 1 * L.Price - e.price,
            R = o.formatTime(60 * (j > 0 ? j : -j), "小时", "分"),
            O = E > 0 ? E : -E;
          this.setData({
            differenceTime: 0 == j ? "耗时相同" : "耗时" + (j > 0 ? "多" : "少") + R,
            differencPrice: 0 == E ? "总价相同" : "总价" + (E > 0 ? "多¥" : "少¥") + O
          })
        }
        n.recommendedCWTickets({
          transferPlanId: a.itemId,
          category: "1",
          subcategory: ["", "11", "13", "12"][a.Type],
          itemId: "B"
        })
      }
    },
    continueBooking: function() {
      i.pushEvent("hx-rechxtc-book-click", this.hxPoint), this.travelRecommend && this.travelRecommend.goToSmart("noticketPop", this.data.firstSolutions)
    },
    continueGrab: function() {
      i.pushEvent("hx-rechxtc-insist-click", this.hxPoint), this.noTicketPop.hidePopMasker(), this.data.orginalLogic(1)
    }
  }
});