var t = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function e(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}

function r(t) {
  return function() {
    var e = t.apply(this, arguments);
    return new Promise((function(t, r) {
      return function a(i, n) {
        try {
          var o = e[i](n),
            s = o.value
        } catch (t) {
          return void r(t)
        }
        return o.done ? void t(s) : Promise.resolve(s).then((function(t) {
          a("next", t)
        }), (function(t) {
          a("throw", t)
        }))
      }("next")
    }))
  }
}
var a = function(t, e) {
    if (Array.isArray(t)) return t;
    if (Symbol.iterator in Object(t)) return function(t, e) {
      var r = [],
        a = !0,
        i = !1,
        n = void 0;
      try {
        for (var o, s = t[Symbol.iterator](); !(a = (o = s.next()).done) && (r.push(o.value), !e || r.length !== e); a = !0);
      } catch (t) {
        i = !0, n = t
      } finally {
        try {
          !a && s.return && s.return()
        } finally {
          if (i) throw n
        }
      }
      return r
    }(t, e);
    throw new TypeError("Invalid attempt to destructure non-iterable instance")
  },
  i = e(require("../../../../../flightcommon/tq/tq")),
  n = require("../../../../fcommon/scripts/privacyAuth"),
  o = e(require("../../../../fcommon/scripts/pages")),
  s = getApp();
module.exports = {
  getTrainWithNoResult: function() {
    var e = this;
    return r(t().mark((function r() {
      var a, n, o, s, c, f, d, u, l, m, T;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return t.prev = 0, a = e.data.trainPageSize, t.next = 4, e.fetchTrainData();
          case 4:
            n = t.sent, o = wx.tcUtil.get(n, "body", {}), s = o.tQueryKey || "", c = o.isWorkTime, f = o.tabprice || {}, d = o.trains || [], u = o.transitdata || {}, l = u.transfers || [], m = [], T = [], d.length && (m = d.slice(0, a)), l.length && (T = l.slice(0, a)), e.$setData({
              qkey: s,
              isWorkTime: c,
              tabprice: f,
              trains: d,
              trainsTransitData: u,
              trainTabFixedState: !1,
              showTrains: m,
              showTransfers: T,
              showTrainAb: o.ab || "",
              "pageData.loading": !1
            }), e.loadCarPool(), e.dealTrainRecTab(), t.next = 25;
            break;
          case 21:
            t.prev = 21, t.t0 = t.catch(0), e.$setData({
              "pageData.loading": !1
            }), i.default.onAppError("book1 getTrainWithNoResult " + (t.t0 ? t.t0.stack : "error"));
          case 25:
          case "end":
            return t.stop()
        }
      }), r, e, [
        [0, 21]
      ])
    })))()
  },
  getTrainWithMoreTravel: function() {
    var e = this;
    return r(t().mark((function r() {
      var a, n, o, s, c, f, d, u;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return t.prev = 0, t.next = 3, e.fetchTrainData();
          case 3:
            a = t.sent, n = wx.tcUtil.get(a, "body", {}), o = n.tQueryKey || "", s = n.isWorkTime, c = n.tabprice || {}, f = n.trains || [], d = n.transitdata || {}, u = d.transfers || [], e.$setData({
              qkey: o,
              isWorkTime: s,
              tabprice: c,
              trainsTransitData: {
                sceneCode: d.sceneCode,
                requestId: d.requestId
              },
              showMoreTravelTrains: f,
              showMoreTravelTransfers: u,
              showTrainAb: "A"
            }), t.next = 17;
            break;
          case 14:
            t.prev = 14, t.t0 = t.catch(0), i.default.onAppError("book1 getTrainWithMoreTravel " + (t.t0 ? t.t0.stack : "error"));
          case 17:
          case "end":
            return t.stop()
        }
      }), r, e, [
        [0, 14]
      ])
    })))()
  },
  fetchTrainData: function() {
    var e = this;
    return r(t().mark((function r() {
      var n, o, s, c, f, d, u, l, m, T, h, p, v, g, y, S, b, w, D, C, k, x, N, A, I, q, F, z, M;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (t.prev = 0, n = e.data, o = n.searchParams, s = n.transferTrainArr, c = void 0 === s ? [] : s, f = n.recModel, d = (f || {}).near, u = void 0 === d ? [] : d, l = o.dcn, m = void 0 === l ? "" : l, T = o.acn, h = void 0 === T ? "" : T, p = o.date, v = void 0 === p ? "" : p, g = o.cabin, y = o.frompage, S = void 0 === y ? "" : y, b = o.fromcitycode, w = void 0 === b ? "" : b, D = o.otocitycode, C = void 0 === D ? "" : D, "BYXLCWC" != S) {
              t.next = 6;
              break
            }
            return t.abrupt("return");
          case 6:
            return k = {
              to: h,
              from: m,
              date: v,
              cabin: g,
              cfrom: w,
              cto: C
            }, t.next = 9, e.ds.requestPromise(e.URI.book1UrlApi.fetchTrainList, k);
          case 9:
            return x = t.sent, N = a(x, 2), N[0], A = N[1], I = wx.tcUtil.get(A, "body", {}), q = I.trains || [], F = I.transitdata || {}, z = F.transfers || [], M = function(t) {
              var e = wx.tcDate(t.ToDateTime);
              return e.format("M月D日") + " " + e.format("ddd")
            }, q.forEach((function(t) {
              t.TicketFilter && t.TicketFilter.length && (t.TicketFilter = t.TicketFilter.slice(0, 4)), t.showToDateTime && (t._crossText = M(t))
            })), z.forEach((function(t) {
              t.showToDateTime && (t._crossText = M(t))
            })), e.htTrackB1wb(67, {
              ac: 1,
              tls: q.length,
              tfls: z.length,
              ttNum: c.length || 0,
              nNum: u ? u.length : 0
            }), t.abrupt("return", A);
          case 24:
            t.prev = 24, t.t0 = t.catch(0), i.default.onAppError("book1 fetchTrainData " + (t.t0 ? t.t0.stack : "error"));
          case 27:
          case "end":
            return t.stop()
        }
      }), r, e, [
        [0, 24]
      ])
    })))()
  },
  dealTrainRecTab: function(t) {
    var e = this.data,
      r = e.showTrains,
      a = void 0 === r ? [] : r,
      i = e.showTransfers,
      n = void 0 === i ? [] : i,
      o = e.tabprice,
      s = {},
      c = [];
    if (a.length) {
      c.push({
        t: "zd",
        n: "火车直达",
        p: o.p1 || 0
      }), s.activeTrainTab || (s.activeTrainTab = "zd")
    }
    if (n.length) {
      c.push({
        t: "zz",
        n: "火车中转",
        p: o.p2 || 0
      }), s.activeTrainTab || (s.activeTrainTab = "zz")
    }
    s.trainTabList = c, this.$setData(s)
  },
  switchTrainTab: function(t) {
    var e = this,
      r = t.detail,
      a = r.index,
      i = r.type,
      n = this.data,
      o = n.trains,
      s = n.trainsTransitData,
      c = (void 0 === s ? {} : s).transfers || [];
    this.$setData({
      activeTrainTab: i
    }), setTimeout((function() {
      wx.nextTick((function() {
        e.$setData({
          "scrollConf.topNum": 0,
          trainTabFixedState: !1
        })
      }))
    }), 150), this.htTrackB1wb(68, {
      ac: 3,
      tls: o.length,
      tfls: c.length,
      index: a
    })
  },
  loaderMoreTrainsFn: function() {
    var t = this.data,
      e = t.activeTrainTab,
      r = t.trainPageSize,
      a = t.trains,
      i = t.trainsTransitData,
      n = t.showTrains,
      o = t.showTransfers,
      s = n.length,
      c = o.length;
    if ("zd" === e && a && a.length > s) {
      var f = a.slice(s, s + r);
      this.$setData({
        showTrains: n.concat(f)
      })
    } else if ("zz" === e && i && i.transfers && i.transfers.length > c) {
      var d = i.transfers.slice(c, c + r);
      this.$setData({
        showTransfers: o.concat(d)
      })
    }
  },
  jumpTrainDetail: function(t) {
    var e = this;
    (0, n.showPrivacyAuthorization)().then((function(r) {
      r && r.next ? e.jumpTrainDetailAction(t) : e.privacyAuthorizationRefresh(r)
    }))
  },
  jumpTrainDetailAction: function(t) {
    var e = this.data,
      r = e.trainsTransitData,
      a = e.searchParams,
      i = e.qkey,
      n = e.isWorkTime,
      c = e.showTrainAb,
      f = e.transferTrainArr,
      d = void 0 === f ? [] : f,
      u = e.recModel,
      l = e.showMoreTravelTrains,
      m = e.showMoreTravelTransfers,
      T = a.date,
      h = (u || {}).near,
      p = void 0 === h ? [] : h,
      v = t.detail,
      g = v.type,
      y = v.item,
      S = v.index,
      b = v.from;
    this.htTrackB1wb(66, {
      pid: S + 1,
      ac: 2,
      type: g,
      ttNum: d.length || 0,
      nNum: p ? p.length : 0
    });
    var w = "1842329536";
    "A" === c && (w = "2000007628");
    var D = "070001";
    if ("mt" === b && (this.oFlightList.length || !l.length && !m.length || (p && p.length && d.length ? (w = "2000084618", D = "010024") : p && p.length && !d.length ? (w = "2000084610", D = "010025") : !d.length || p && p.length || (w = "2000084607", D = "010026"))), "zd" === g) {
      var C = y.trainno,
        k = void 0 === C ? "" : C,
        x = y.fromDateTime,
        N = void 0 === x ? "" : x,
        A = y.fmcity,
        I = void 0 === A ? "" : A,
        q = y.tocity,
        F = void 0 === q ? "" : q,
        z = y.trainId,
        M = void 0 === z ? "" : z,
        R = y.TrainLongNo,
        P = void 0 === R ? "" : R,
        W = y.TicketFilter,
        Y = void 0 === W ? [] : W,
        O = y.depStationName,
        U = void 0 === O ? "" : O,
        J = y.arrStationName,
        $ = void 0 === J ? "" : J,
        j = wx.tcDate(T).format("YYYY-MM-DD"),
        E = wx.tcDate().format("YYYY-MM-DD HH:mm:ss");
      if ("A" === c) {
        var L = Y.some((function(t) {
            return "1" === t.houBuSeatFlag
          })),
          B = {
            refid: w,
            outRefid: w,
            scene: "1001",
            fromCityName: I,
            stu: "0",
            isWorkTime: n,
            queryDate: j,
            serverTime: encodeURIComponent(E),
            fromDateTime: N,
            isNewUser: "0",
            fromSource: "0",
            schemeType: "0",
            h: "9",
            isHoubuGrab: L ? "1" : "0",
            fromCity: encodeURIComponent(U),
            toCity: encodeURIComponent($),
            toCityName: F,
            trainId: M,
            trainLongNo: P,
            trainNo: k
          };
        this.jump.showPage(o.default.mergeTrainDetail, B)
      } else {
        var _ = {
          refid: w,
          fromCity: I,
          toCity: F,
          fromDateTime: N,
          isWorkTime: n,
          qkey: i,
          queryDate: j,
          serverTime: E,
          train: encodeURIComponent(JSON.stringify(y || {})),
          trainNo: k,
          outRefid: w
        };
        this.jump.showPage(o.default.traindetail, _)
      }
    } else if ("zz" === g) {
      var Q = y.transferDtos[0],
        H = y.transferDtos[1],
        K = [y.fromStation, Q.toStation, Q.trainDate, Q.trainNo, "1" == y.isYs ? Q.presellTime : "", Q.fromTime, Q.recSeatType || ""],
        G = [H.fromStation, H.toStation, H.trainDate, H.trainNo, "1" == y.isYs ? H.presellTime : "", H.fromTime, H.recSeatType || ""],
        X = [Q.fromStation || Q.originAirportShortName, Q.toStation || Q.arriveAirportShortName, H.fromStation || H.originAirportShortName, H.toStation || H.arriveAirportShortName],
        V = [Q.fromTime, Q.toTime, H.fromTime, H.toTime],
        Z = JSON.stringify(K),
        tt = JSON.stringify(G),
        et = JSON.stringify([y.fromCity, y.transferCity, y.toCity]),
        rt = JSON.stringify([Q.fromCityId || "", Q.toCityId || "", Q.transferCityId || "", Q.fromStationCode || "", Q.toStationCode || "", H.fromStationCode || "", H.toStationCode || ""]),
        at = JSON.stringify(X),
        it = JSON.stringify(V),
        nt = {
          ts1: Z,
          ts2: tt,
          eticket: "",
          ts1SaleFlag: Q.saleFlag,
          ts2SaleFlag: H.saleFlag,
          ts1FromStationCode: Q.fromStationCode || "",
          ts1ToStationCode: Q.toStationCode || "",
          ts2FromStationCode: H.fromStationCode || "",
          ts2ToStationCode: H.toStationCode || "",
          cities: et,
          refId: "1880095844",
          at: y.totalTime,
          tt: y.waitTime,
          sceneCode: r.sceneCode || "",
          planCode: D,
          transferType: y.transferType,
          planId: y.transferPlanId,
          itemId: y.itemId || "",
          dataResource: y.dataResource || "",
          experimentInfo: y.experimentInfo || "",
          pl: at,
          ti: it,
          cityCode: rt,
          cdatetime: (new Date).getTime(),
          queryFromStation: y.secondQueryFromStation || "",
          queryToStation: y.secondQueryToStation || "",
          fromscene: s.globalData.scene || "",
          fromwallet: s.globalData.wallet || "",
          addDays: JSON.stringify([Q.addDay || 0, H.addDay || 0]),
          runTimeSpans: JSON.stringify([Q.runTimeSpan, H.runTimeSpan]),
          fromSource: 1,
          crossrequestid: (r.requestId || "") + "@" + y.itemId,
          source: y.source || ""
        };
      this.jump.showPage(o.default.wbook1_5, nt)
    }
  }
};