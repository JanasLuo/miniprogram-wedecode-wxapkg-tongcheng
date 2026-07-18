function t(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var r = Object.assign || function(t) {
    for (var r = 1; r < arguments.length; r++) {
      var e = arguments[r];
      for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && (t[n] = e[n])
    }
    return t
  },
  e = require("../../fcommon/scripts/staticwkconfig"),
  n = t(require("../../fcommon/scripts/pages")),
  i = t(require("../../../flightcommon/tq/tq")),
  s = (t(require("../../fcommon/scripts/storage")), t(require("./book1Common"))),
  a = (t(require("../../fcommon/scripts/utils")), t(require("../../fcommon/scripts/state"))),
  c = function(t) {
    var r = "",
      e = "",
      n = t.newLps;
    return n && (n.pts && n.pts.length && (r = n.pts[0].td), n.atp && (e = n.atp)), {
      td: r,
      atp: e
    }
  };
exports.default = {
  b1TrackEntry: function(t, r) {
    try {
      this["track_" + t](r)
    } catch (t) {
      t && i.default.onAppError("book1/track.js b1TrackEntry " + t.stack), t && console.error(t)
    }
  },
  htTrackB1: function(t, r) {
    try {
      (0, e.wkTrackEvent)({
        rootPageCode: "1",
        pageUrl: n.default.book1,
        extra: r,
        _mid: t,
        ttid: 1
      })
    } catch (t) {
      t && i.default.onAppError("book1/ntrack htTrackB1 " + t.stack)
    }
  },
  htTrackB1wb: function(t, r) {
    this.htTrackB1(t, this.htGetFlightBase(r))
  },
  htGetFlightBase: function(t) {
    return (t = t || {}).baseParams = this.data.searchParams, t.priceModel = this.data.priceModel, t
  },
  getLowPriceAirLine: function(t, r) {
    var e = "",
      n = "",
      i = "/",
      s = !0,
      a = !1,
      c = void 0;
    try {
      for (var o, l = t[Symbol.iterator](); !(s = (o = l.next()).done); s = !0) {
        var h = o.value;
        if (h && h.lps && h.lps.length) {
          var d = !0,
            f = !1,
            u = void 0;
          try {
            for (var p, g = h.lps[Symbol.iterator](); !(d = (p = g.next()).done); d = !0) {
              var k = p.value;
              if (k.atp === r) {
                e = h.td, n = h.sd, i = k.ofl;
                break
              }
            }
          } catch (t) {
            f = !0, u = t
          } finally {
            try {
              !d && g.return && g.return()
            } finally {
              if (f) throw u
            }
          }
          if (e || n) break
        }
      }
    } catch (t) {
      a = !0, c = t
    } finally {
      try {
        !s && l.return && l.return()
      } finally {
        if (a) throw c
      }
    }
    return {
      kkTime: e,
      kkSTime: n,
      ofl: i
    }
  },
  getKKFwbqs: function(t) {
    return t && t.length ? t.find((function(t) {
      return t.lps && t.lps && t.lps.length ? t.lps.find((function(t) {
        return t.fwbqs && t.fwbqs.length
      })) : void 0
    })) : void 0
  },
  track_1: function() {
    for (var t = this.data, r = t.bottomFilter, e = t.sortParams, n = t.searchParams, i = t.lessDirectInsertKk, c = t.recModel, o = c.near, l = c.recentDirect, h = c.nearFlight, d = c.recentDirectFlight, f = t.priceModel, u = t.flightNum, p = t.moreTabs, g = t.abModel, k = (t.showBottom, t.hasInsertFlight), m = t.b1RecPos, w = t.careModeFlag, L = (t.showMoreTravelTrains, t.showMoreTravelTransfers, t.flightListArr), v = void 0 === L ? [] : L, b = t.conf, T = void 0 === b ? {} : b, y = n || {}, I = y.an, K = void 0 === I ? 1 : I, x = y.baby, B = void 0 === x ? 0 : x, F = y.cn, A = void 0 === F ? 0 : F, D = wx.tcUtil.get(T, "adv.YXZJNew", ""), _ = r.checks, P = this.oFlightList, M = this.oGrabList, q = this.oKKList, S = this.oKTList, C = this.kkToFlight, N = this.sfi, U = this.locInfo, j = this.getLowPriceAirLine(q, f.tf), E = 0, O = !1, R = "", H = [], Y = 0, G = 0, z = !1, Q = [], J = [], X = 0, Z = [], V = [], W = [], $ = [], tt = "", rt = [], et = [], nt = 0; nt < P.length; nt++) {
      var it = P[nt];
      if (V.push(it.ac), it.newLps && "A" != it.newLps.not && ++X, it.newLps && it.newLps.rts && it.newLps.rts.length && (Z = it.newLps.rts.filter((function(t) {
          return 7 != t.tt
        })).map((function(t) {
          return t.td
        }))), it.newLps && it.newLps.atp === f.direct && (R = it.td || "/"), it.newLps && it.newLps.rts && it.newLps.rts.length) {
        var st = it.newLps.rts.find((function(t) {
          return 4 === t.tt || 17 === t.tt
        }));
        J = J.concat(it.newLps.rts.map((function(t) {
          return t.td
        }))), st && -1 === H.indexOf(st.td) && H.push(st.td)
      }
      if (it.newLps && it.newLps.mts && it.newLps.mts.length && (it.newLps.mts.some((function(t) {
          return 11 == t.tt
        })) && E++, it.newLps.mts.some((function(t) {
          return 12 == t.tt
        })) && (O = !0), it.newLps.mts.some((function(t) {
          return 1 == t.tt
        })) && G++, Q = Q.concat(it.newLps.mts.map((function(t) {
          return t.td
        })))), it.ps && it.ps.gt && it.ps.gt.gtcs && it.ps.gt.gtcs.length)
        for (var at = it.ps.gt.gtcs, ct = 0; ct < at.length; ct++) {
          var ot = at[ct].ccid;
          ot && 1 == ot && Y++
        }!z && it.icsf && (z = !0);
      var lt = it.newLps;
      lt && lt.bts && lt.bts.length && lt.bts.forEach((function(t) {
        if (21 === t.tt && t.ms && t.ms.length) {
          var r = t.ms.find((function(t) {
            return "pt" === t.mc
          }));
          r && $.push(s.default.getAttackTypeByPt(t.tt, r.mv))
        }
        28 == t.tt && t.td && W.push(t.td)
      }));
      var ht = wx.tcUtil.get(it, "newLps.buc") || "";
      if (ht) {
        var dt = it.newLps.dps && it.newLps.dps.mdp || it.newLps && it.newLps.app || it.atp,
          ft = ht.ucn || "",
          ut = ht.points && ht.points.join("、") || "",
          pt = ht.up;
        rt.push("航班卡片价格:[" + dt + "]^引导舱等:[" + ft + "]^引导文案:[" + ut + "]^升舱差价:[" + pt + "]")
      }
      if (!tt) tt = ((it.newLps && it.newLps.bts || []).find((function(t) {
        return 29 == t.tt
      })) || {}).td || "";
      if (it.newLps && it.newLps.ms && it.newLps.ms.length) {
        var gt = it.newLps.ms,
          kt = gt.find((function(t) {
            return "strategyid" === t.mc
          })),
          mt = gt.find((function(t) {
            return "rulecode" === t.mc
          })),
          wt = wx.tcUtil.get(kt, "mv", ""),
          Lt = wx.tcUtil.get(mt, "mv", "");
        (wt || Lt) && et.push(wt + "+" + Lt)
      }
    }
    var vt = (v || []).flat() || [],
      bt = vt.findIndex((function(t) {
        return wx.tcUtil.get(t, "newLps.mts", []).some((function(t) {
          return 1 == t.tt || 11 == t.tt
        }))
      }));
    J = Array.from(new Set(J)), Q = Array.from(new Set(Q));
    var Tt = (S || []).map((function(t) {
        return t && t.lps && t.lps.length ? t.lps[0].atp : 0
      })).sort((function(t, r) {
        return t - r
      })),
      yt = this.getKKFwbqs(q),
      It = P.filter((function(t) {
        var r = t.newLps;
        return r && r.atpt && r.not && "A" !== r.not
      })).length,
      Kt = -1 !== P.findIndex((function(t) {
        return -1 !== (t.lps || []).findIndex((function(t) {
          return t.dps && t.dps.bdp || 0
        }))
      }));
    et = Array.from(new Set(et));
    var xt = vt.find((function(t) {
      return t.isPck
    }));
    this.htTrackB1wb(19, {
      checks: _,
      sortParams: e,
      kkLowPrice: j,
      voucherLen: E,
      isQup: O,
      ftime: R,
      lowLabelList: H,
      economicsLen: Y,
      reduceLabelNum: G,
      hasShareF: z,
      ldiKkTrack: this.lessDirectInsertKkTrack,
      lessDirectInsertKk: i,
      nearLens: h && h.length || o && o.length,
      rdLens: d && d.length || l && l.length,
      flightNum: u,
      moreTabs: p,
      oglLens: M.length,
      kkToFlight: C,
      oKKLens: q.length,
      oKTLens: S.length,
      ofLens: P.length,
      ktLP: Tt.length ? Tt[0] : "",
      sfi: N,
      ttTags: Z,
      rtss: J,
      mtss: Q,
      notA: X,
      isShowKKFwbqs: yt,
      cashBackTypes: $,
      rtfn: It,
      pcksku: wx.tcUtil.get(xt, "product.skuCode", ""),
      hasInsertFlight: k,
      b1RecPos: m,
      isCareMode: w ? "2" : "",
      hasYHQH: Kt,
      firstYhIndex: bt,
      persons: {
        an: K,
        baby: B,
        cn: A
      },
      advTop: D,
      acList: wx.tcUtil.unique(V),
      multiplePeopleReduceList: wx.tcUtil.unique(W),
      locCity: U.Name || "",
      upgradeList: rt,
      strategyId: a.default.recommendStrategyId,
      bts: tt,
      strategyIdAndRulecode: et,
      directApiTraceId: this.cacheApiTracerId.directApi,
      abModel: g
    })
  },
  track_2: function(t) {
    var r = "";
    this.kkToFlight ? r = 23 : this.data.noDirectKkToDirect && (r = 88), r && this.htTrackB1wb(r, {
      flight: t
    })
  },
  track_3: function(t) {
    var r = this.data,
      e = r.sortParams,
      n = r.bottomFilter,
      i = r.justDirect,
      s = r.lessDirectInsertKk,
      c = r.searchParams,
      o = this.oFlightList || [],
      l = o.some((function(t) {
        return wx.tcUtil.get(t, "newLps.mts", []).some((function(t) {
          return 1 == t.tt || 11 == t.tt
        }))
      })),
      h = o.filter((function(t) {
        return !(!t.newLps || !t.newLps.buc)
      })) || [],
      d = h.findIndex((function(r, e) {
        return r.fn === t.fn && r.dac === t.dac && r.aac === t.aac && r.dt === t.dt && r.at === t.at
      })),
      f = c || {},
      u = f.an,
      p = void 0 === u ? 1 : u,
      g = f.baby,
      k = void 0 === g ? 0 : g,
      m = f.cn,
      w = void 0 === m ? 0 : m;
    this.htTrackB1wb(20, {
      flightItem: t,
      fcb: n.filterData.cabins,
      sortParams: e,
      justDirect: i,
      ldiKkTrack: this.lessDirectInsertKkTrack,
      lessDirectInsertKk: s,
      hasYhInList: l,
      upgradeCount: h.length,
      upgradeIndex: d,
      directApiTraceId: this.cacheApiTracerId.directApi,
      strategyId: a.default.recommendStrategyId,
      persons: {
        an: p,
        baby: k,
        cn: w
      },
      isCollected: t.isCollected
    })
  },
  track_4: function(t) {
    this.htTrackB1wb(87, {
      data: t
    })
  },
  getDirectLow: function() {
    var t = this;
    return this.oFlightList.filter((function(r) {
      return r.atp == t.data.priceModel.direct
    }))
  },
  track_5: function(t) {
    var r = this.data,
      e = r.flightNum,
      n = r.lessDirectInsertKk,
      i = this.getDirectLow()[0] || {},
      s = {
        data: t,
        lowFlight: {
          fn: i.fn,
          dt: i.dt,
          atp: i.atp
        },
        flightNum: e,
        lessDirectInsertKk: n,
        kkrid: this.getKKTraceId(),
        ldiKkTrack: this.lessDirectInsertKkTrack
      };
    this.htTrackB1wb(21, s), this.b1SelectTransferFLightTrack(s)
  },
  track_6: function(t) {
    var e = this.data,
      n = e.takeChildOrBaby,
      i = e.flightNum,
      s = this.getDirectLow()[0] || {},
      a = r({
        takeChildOrBaby: n,
        flightNum: i
      }, t, {
        lowFlight: {
          fn: s.fn,
          dt: s.dt,
          atp: s.atp
        }
      });
    this.htTrackB1(22, a)
  },
  track_7: function(t) {
    var r = t.mid,
      e = t.list,
      n = t.item,
      i = t.recentDirectFlight,
      s = void 0 === i ? [] : i,
      c = this.data,
      o = c.priceModel,
      l = c.calendarList,
      h = void 0 === l ? [] : l,
      d = c.searchParams,
      f = c.flightNum,
      u = c.tabLoadTrackText,
      p = {
        data: t,
        bottomFilter: c.bottomFilter,
        abModel: c.abModel
      };
    (28 == r || 29 == r) && (p.priceModel = o, p.lp = function(t, r) {
      var e = t.find((function(t) {
        return t.date == r
      }));
      return e ? e.price : 0
    }(h, d.date)), 28 == r && (p.list = e, p.item = n, p.recentDirectFlight = s), 29 == r && (p.direct = f.direct || 0, p.tltt = u || "", p.strategyId = a.default.recommendStrategyId), 89 != r && (p.userTags = this.data.recModel.userTags), this.htTrackB1wb(r, p)
  },
  track_8: function(t) {
    var r = this,
      e = t.ac,
      n = this.data.calendarList.find((function(t) {
        return t.date == r.data.searchParams.date
      }));
    t.currentCal = n, this.data.abModel.hcpl && (t.filterHighCabin = this.data.filterHighCabin), this.htTrackB1wb(["", 16, 17, 18][e], t)
  },
  track_9: function(t) {
    var r = t.mid,
      e = t.ac,
      n = t.list,
      i = {
        lens: n.length,
        ac: e
      };
    if (7 == e) {
      var s = [],
        a = {};
      n.length && n.forEach((function(t) {
        try {
          t.newLps.rts.forEach((function(t) {
            s.push(t.td)
          }));
          var r = wx.tcUtil.get(t, "ss[0].aac") || "",
            e = "" + t.sc;
          a[e] = a[e] || {}, a[e][r] = a[e][r] || [], a[e][r].push(t.newLps.dps && t.newLps.dps.mdp || t.newLps.app || t.atp)
        } catch (t) {}
      })), i.rtss = [].concat(function(t) {
        if (Array.isArray(t)) {
          for (var r = 0, e = Array(t.length); r < t.length; r++) e[r] = t[r];
          return e
        }
        return Array.from(t)
      }(new Set(s))), i.transfer = a
    }
    8 == e && (i.ktcp = function(t) {
      var r = 0;
      if (t && t.length) {
        var e = t.filter((function(t) {
          var r = !1;
          return t.cts && t.cts.length && (r = t.cts.some((function(t) {
            return "CAR" == t.tt && 1 == t.insct
          }))), r
        }));
        e && e.length && (r = e.map((function(t) {
          return t.atp
        })).sort((function(t, r) {
          return t - r
        }))[0])
      }
      return r
    }(n), i.ktact = function(t) {
      var r = !1;
      return t && t.length && (r = t.some((function(t) {
        return t.newLps && t.newLps.mts && t.newLps.mts.length && t.newLps.mts.filter((function(t) {
          return 2 == t.tt
        })).length
      }))), !!r
    }(n)), this.htTrackB1wb(r, i)
  },
  track_10: function(t) {
    var r = t.mid,
      e = t.ac;
    this.htTrackB1wb(r, {
      data: t,
      ac: e
    })
  },
  track_11: function(t) {
    var r = t.mid,
      e = t.ac,
      n = t.extra,
      i = this.data,
      s = i.recModel,
      a = void 0 === s ? {} : s,
      c = i.flightNum,
      o = a.recentDirect,
      l = void 0 === o ? [] : o,
      h = a.near,
      d = void 0 === h ? [] : h,
      f = "",
      u = l.filter((function(t) {
        return t.tags && t.tags.length
      })),
      p = d.filter((function(t) {
        return t.tags && t.tags.length
      })),
      g = u.length,
      k = p.length;
    g && (f = u[0] && u[0].p || 0), k && (f = p[0] && p[0].fp || 0), this.htTrackB1wb(r, {
      llp: f,
      zflens: g,
      ljlens: k,
      ac: e,
      extra: n,
      direct: c.direct || 0
    })
  },
  track_12: function(t) {
    var r = t.flightList,
      e = void 0 === r ? [] : r,
      n = t.kkList,
      i = void 0 === n ? [] : n,
      s = t.flightNum,
      a = t.mid,
      o = t.ac,
      l = [];
    e.forEach((function(t) {
      t.ss ? i.push(t) : l.push(t)
    }));
    var h = "";
    i && i.length && (h = i.map((function(t) {
      var r = c(t),
        e = r.td,
        n = r.atp,
        i = "";
      return t.ss && 2 === t.ss.length && (i = t.ss[0].fn + "_" + t.ss[1].fn + "_" + t.ss[1].dt + "_" + t.ss[0].aac), i + "^" + e + "^" + n
    })).join("/"));
    var d = "";
    l.length && (d = l.map((function(t) {
      var r = c(t),
        e = r.td,
        n = r.atp;
      return t.fn + "^" + e + "^" + n
    })).join("/")), this.htTrackB1(a, {
      ac: o,
      zfStr: d,
      kkrId: this.getKKTraceId(),
      kkStr: h,
      direct: s.direct
    })
  },
  track_13: function(t) {
    var r = t.mid,
      e = t.flight,
      n = t.index,
      i = this.data,
      s = i.flightNum,
      a = i.lessDirectInsertKk,
      c = this.getDirectLow()[0] || {},
      o = c.fn,
      l = c.dt,
      h = c.atp;
    this.htTrackB1wb(r, {
      data: {
        flight: e,
        index: n
      },
      lowFlight: {
        fn: o,
        dt: l,
        atp: h
      },
      flightNum: s,
      lessDirectInsertKk: a,
      kkrid: this.getKKTraceId(),
      ldiKkTrack: this.lessDirectInsertKkTrack
    })
  },
  track_60: function(t) {
    var e = (t || {}).mid || "";
    this.htTrackB1(e, r({}, t))
  },
  track_230: function(t) {
    var e = (t || {}).mid || "";
    this.htTrackB1(e, r({}, t))
  },
  track_236: function(t) {
    var r = t.flightList,
      e = t.cacheApiTracerId,
      n = r.map((function(t) {
        var r = t.it,
          e = t.ss,
          n = t.atp,
          i = t.fn,
          s = t.isPck,
          a = t.product;
        return {
          it: r,
          ss: (e || []).map((function(t) {
            return {
              fn: t.fn,
              dt: t.dt,
              aac: t.aac || ""
            }
          })),
          atp: n,
          fn: i,
          isPck: s,
          product: a
        }
      }));
    this.htTrackB1(236, {
      flightList: n,
      cacheApiTracerId: e
    })
  }
};