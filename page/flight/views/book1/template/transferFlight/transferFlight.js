var t = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function e(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}
var r = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var r = arguments[e];
      for (var a in r) Object.prototype.hasOwnProperty.call(r, a) && (t[a] = r[a])
    }
    return t
  },
  a = (require("../../../../fcommon/scripts/storage"), e(require("../../../../fcommon/scripts/pages"))),
  i = require("../../../../fcommon/scripts/staticwkconfig"),
  n = e(require("../../../../fcommon/scripts/state")),
  o = require("../../../../fcommon/scripts/commonscript"),
  c = require("../../../../fcommon/scripts/privacyAuth");
module.exports = {
  submitTmpTransfer: function(t) {
    var e = this;
    (0, c.showPrivacyAuthorization)().then((function(r) {
      r && r.next ? e.submitTmpTransferAction(t) : e.privacyAuthorizationRefresh(r)
    }))
  },
  submitTmpTransferAction: function(e) {
    var o = this;
    return function(t) {
      return function() {
        var e = t.apply(this, arguments);
        return new Promise((function(t, r) {
          return function a(i, n) {
            try {
              var o = e[i](n),
                c = o.value
            } catch (t) {
              return void r(t)
            }
            return o.done ? void t(c) : Promise.resolve(c).then((function(t) {
              a("next", t)
            }), (function(t) {
              a("throw", t)
            }))
          }("next")
        }))
      }
    }(t().mark((function c() {
      var s, d, f, u, l, m, h, p, g, k, v, y, b, T, w, x, D, F, C, N, L, P, S, A, K, U, O, Y, B, M, q, R, j, E, G, I, _, Q;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (t.t0 = o.checkPageStayPop, !t.t0) {
              t.next = 5;
              break
            }
            return t.next = 4, o.checkPageStayPop();
          case 4:
            t.t0 = t.sent;
          case 5:
            if (!t.t0) {
              t.next = 8;
              break
            }
            return t.abrupt("return");
          case 8:
            s = e.currentTarget.dataset, d = s.flight, f = s.index, u = s.trackid, l = s.findex, m = s.cindex, h = o.data, p = h.pageData.perPageNum, g = h.searchParams, k = g.date, v = void 0 === k ? "" : k, y = g.fromcitycode, b = void 0 === y ? "" : y, T = g.tocitycode, w = void 0 === T ? "" : T, x = g.dcn, D = g.acn, F = g.takeChildOrBaby, C = void 0 === F ? 0 : F, N = d.it, L = d.st, P = d.newLps, S = d.ss, d.dt, A = P && P.sds, f = "number" == typeof f ? f : l * p + m, o.checkFlightActive(d), 1 == N || 4 == N ? wx.tcDate(S[0].dt).valueOf() - wx.tcDate().valueOf() <= 72e5 ? o.handleTransferNearFly(e) : o.submitKK(e) : 3 == N ? (n.default.newGuestReduce = o.newGuestData, K = wx.tcUtil.get(o.data.recModel, "posList", []), (U = K.find((function(t) {
              return "GNYX" == t.name
            }))) && U.data && (O = U.data, Y = O.activities, B = void 0 === Y ? [] : Y, M = O.newUser, q = O.marketAB, B && B.length && (n.default.marketData = {
              ZLList: B.filter((function(t) {
                return "ZL" == t.componentCode
              })),
              LQList: B.filter((function(t) {
                return "LQ" == t.componentCode
              })),
              QUPList: B.filter((function(t) {
                return "QUP" == t.componentCode
              })),
              marketAB: M ? q : ""
            })), o.jumpBook1_5(2, {
              tt: 1,
              dcn: x,
              acn: D,
              dcc: b,
              acc: w,
              dac: S[0].dac,
              aac: S[1].aac,
              dd: v,
              fn: d.fn,
              pt: C
            }), o.b1TrackEntry("5", {
              flight: d,
              index: f
            })) : 2 == N && (R = 1 == L ? A[1] : A[2], j = 1 == L ? A[2] : A[1], E = [j.trainDate.substr(0, 4), j.trainDate.substr(4, 2), j.trainDate.substr(6, 2)].join("-"), G = {
              tt: 5,
              dcn: x,
              acn: D,
              dcc: b,
              acc: w,
              tcc: 1 == L ? R.arriveAirportCode : R.originAirportCode,
              pt: C,
              dd: wx.tcDate(d.dt).format("YYYY-MM-DD")
            }, I = {
              dac: R.originAirportCode,
              aac: R.arriveAirportCode,
              dt: R.flyOffTime,
              fn: R.flightNo,
              tag: R.cabins[0].stag
            }, _ = {
              from: j.fromStationCode,
              to: j.toStationCode,
              dt: E + " " + j.fromTime,
              tn: j.trainNo,
              tc: j.trainClass,
              sc: j.cabins[0].seatClass,
              cbt: 1
            }, Q = wx.tcDate(E).add(j.spanDays, "day").format("YYYY-MM-DD"), G.transferType = 1 == L ? "FT" : "TF", G.planCode = "080001", G.isFromFlight = "1", _ = r({}, _, {
              fromCn: j.fromCityName,
              toCn: j.toCityName,
              fromStation: j.fromStationName,
              toStation: j.toStationName,
              at: Q + " " + j.toTime
            }), I = r({}, I, {
              at: R.arrivalTime
            }), G.train = encodeURIComponent(JSON.stringify(_)), G.flights = encodeURIComponent(JSON.stringify([I])), o.joinMergeKTBook15(G), o.b1TrackEntry("6", {
              flight: d,
              index: f
            })), i.wkLocationTrack.call(o, u, d, "1", a.default.book1);
          case 16:
          case "end":
            return t.stop()
        }
      }), c, o)
    })))()
  },
  handleTransferNearFly: function(t, e) {
    var r = this,
      a = t.currentTarget.dataset,
      i = a.flight,
      n = a.index,
      c = i.ss;
    (0, o.checkNearFlightHandler)(c[0].dt, (function(e) {
      var a = e.isNeedRemind;
      return void 0 !== a && a ? (r.$setData({
        currentDialog: {
          show: !0,
          title: "温馨提示",
          content: "航班临近起飞时间，请先到值机柜台确认可以值机再预订，因误机产生损失需自行承担。支付成功后3分钟内告知出票结果，若出票失败，订单自动取消并全额退款。",
          confirmText: "同意预订",
          cancelText: "取消",
          success: function() {
            r.submitKK(t), r.b1TrackEntry("13", {
              mid: 190,
              flight: i,
              index: n
            })
          },
          cancel: function() {
            r.b1TrackEntry("13", {
              mid: 189,
              flight: i,
              index: n
            })
          }
        }
      }), void r.b1TrackEntry("13", {
        mid: 188,
        flight: i,
        index: n
      })) : void r.submitKK(t)
    }))
  },
  submitKK: function(t) {
    var e = t.currentTarget.dataset,
      a = e.flight,
      i = e.index,
      c = e.findex,
      s = e.cindex,
      d = e.fromdirect,
      f = this.data,
      u = f.pageData.perPageNum,
      l = f.searchParams,
      m = l.fromcitycode,
      h = void 0 === m ? "" : m,
      p = l.tocitycode,
      g = void 0 === p ? "" : p,
      k = l.dcn,
      v = l.acn,
      y = l.takeChildOrBaby,
      b = void 0 === y ? 0 : y,
      T = l.frompage,
      w = f.flightNum,
      x = (f.kkAbModel, f.kkNewSerFilter),
      D = (f.kkSerFilter, a.it),
      F = a.newLps,
      C = (a.lps, a.ss),
      N = a.fprt,
      L = (a.dt, a.atp);
    i = "number" == typeof i ? i : c * u + s, n.default.transferService = a.stss;
    var P = wx.tcUtil.get(this.data.recModel, "posList", []).find((function(t) {
      return "GNYX" == t.name
    }));
    if (P && P.data) {
      var S = (0, o.getNewUserData)(P.data),
        A = S.newUser,
        K = S.ZLList,
        U = S.marketAB;
      A && (n.default.newGuestReduce = this.newGuestData, K && K.length && (n.default.marketData = {
        ZLList: K,
        marketAB: U
      }))
    }
    var O = F && F.tags,
      Y = C.map((function(t, e) {
        return {
          dac: t.dac,
          aac: t.aac,
          dt: t.dt,
          fn: t.fn,
          tag: O[e]
        }
      })),
      B = this.lessDirectInsertKkTrack || {},
      M = B.num,
      q = void 0 === M ? 0 : M,
      R = B.lp,
      j = void 0 === R ? 0 : R,
      E = Y,
      G = {
        tt: 3,
        dcn: k,
        acn: v,
        dcc: h,
        acc: g,
        tcc: Y && Y[0] ? Y[0].aac : "",
        pt: b,
        fprt: N,
        dirfnum: w.direct || 0,
        throughtype: 4 == D ? 1 : 0,
        nodirectkk2direct: a.noDirectKkToFlight || 0,
        lessdirectinsertkk: a.lessDirectInsertKk || 0,
        kkToFlight: a.kkToFlight || 0,
        hplp: j,
        hpnum: q,
        isFromTop: !!d,
        clickIndex: d ? s : i,
        lowestPrice: L || "",
        transferType: "FF",
        planCode: "080002",
        isFromFlight: "2"
      };
    G.position = i, G.label = d ? "top" : "bottom", E = E.map((function(t, e) {
      return r({}, t, {
        at: C[e].at
      })
    })), "BYXLCWC" === T && (G.entrance = "79");
    var I = [];
    this.kkNewSerFilterData && this.kkNewSerFilterData.length && (x.kkFilters || []).forEach((function(t) {
      var e = wx.tcUtil.get(t, "fis[0].fd", "");
      t.check && e && I.push(e)
    }));
    var _ = [];
    if (I.length && (_ = I), this.data.transferFilters && this.data.transferFilters.length) {
      var Q = this.data.transferFilters.filter((function(t) {
        return t.checked
      })).map((function(t) {
        return t.fc
      }));
      Q.length && (_ = _.concat(Q))
    }
    _.length && (G.quickFilterList = _.join()), G.flights = encodeURIComponent(JSON.stringify(E)), this.jumpBook1_5(1, G), this.b1TrackEntry("5", {
      flight: a,
      index: i,
      fromdirect: d
    })
  },
  getPassengerType: function() {
    return {
      "0,0": 0,
      "1,0": 1,
      "0,1": 2,
      "1,1": 3
    } [this.originUrlParams.childticket || "0,0"]
  },
  checkFlightActive: function(t) {
    var e = t.bff_sort;
    this.$setData({
      "listModel.checkFlightKey": (t.it || "") + "_" + e
    })
  },
  showSGLayer: function(t) {
    21 == (t.currentTarget.dataset.tt || "") && this.$setData({
      backPopupShow: !0
    })
  }
};