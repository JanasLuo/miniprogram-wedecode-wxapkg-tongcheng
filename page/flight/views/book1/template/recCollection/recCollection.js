var t = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function e(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}

function r(t, e, r) {
  return e in t ? Object.defineProperty(t, e, {
    value: r,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : t[e] = r, t
}

function a(t) {
  return function() {
    var e = t.apply(this, arguments);
    return new Promise((function(t, r) {
      return function a(n, i) {
        try {
          var c = e[n](i),
            o = c.value
        } catch (t) {
          return void r(t)
        }
        return c.done ? void t(o) : Promise.resolve(o).then((function(t) {
          a("next", t)
        }), (function(t) {
          a("throw", t)
        }))
      }("next")
    }))
  }
}
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var n = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var r = arguments[e];
      for (var a in r) Object.prototype.hasOwnProperty.call(r, a) && (t[a] = r[a])
    }
    return t
  },
  i = e(require("../../../../fcommon/scripts/pages")),
  c = require("../../../common/common"),
  o = e(require("../../../../fcommon/scripts/utils")),
  d = e(require("../../../book1/book1Common")),
  s = e(require("../../../../fcommon/scripts/state"));
exports.default = {
  jumpNearLine: function(e) {
    var r = this;
    return a(t().mark((function a() {
      var o, d, s, u, l, p, f, h, m, g, v, k, b, y, x, P, w, T, D, M, I, B, j, N, S, L, R, A, q, C, H, $, E, G;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (e = e || {}, t.t0 = r.checkPageStayPop, !t.t0) {
              t.next = 6;
              break
            }
            return t.next = 5, r.checkPageStayPop();
          case 5:
            t.t0 = t.sent;
          case 6:
            if (!t.t0) {
              t.next = 9;
              break
            }
            return t.abrupt("return");
          case 9:
            o = (e.detail && e.detail.currentTarget || e.currentTarget).dataset, d = o.near, s = o.type, u = o.index, l = void 0 === u ? 0 : u, p = o.lens, f = void 0 === p ? 0 : p, h = o.strategyId, m = void 0 === h ? "" : h, g = o.list, v = o.idx, k = d.fp, b = d.nd, y = d.tags, x = wx.tcUtil.get, P = d.dcn || x(d, "nf.dcn", ""), w = d.acn || x(d, "nf.acn", ""), T = r.data, D = T.searchParams, M = D.date, I = D.backDate, B = void 0 === I ? "" : I, j = D.childticket, N = D.an, S = void 0 === N ? 0 : N, L = D.cn, R = void 0 === L ? 0 : L, A = D.baby, q = void 0 === A ? 0 : A, T.priceModel.direct, C = T.flightNum, H = T.recModel.posList, $ = void 0 === H ? [] : H, E = x(g, "[0].refid", "671006668"), G = (0, c.nearUrlParamsHandler)(d, M, B, j, E, S, R, q, m), r.jump.showPage(i.default.book1, G), "idx" in o ? (d.$idx = v, r.htTrackB1wb(268, {
              near: d,
              list: g.map((function(t) {
                return {
                  dcn: t.dcn,
                  acn: t.acn,
                  lp: t.lp,
                  ntp: t.ntp,
                  nd: t.nd,
                  ntc: t.ntc,
                  ntct: t.ntct
                }
              }))
            })) : 2 == s ? r.htTrackB1wb(63, {
              ac: 2,
              track: 1,
              tags: y,
              fp: k,
              dcn: P,
              acn: w,
              nd: b,
              direct: C.direct || 0,
              itd: r.getItd($),
              strategyId: m
            }) : s ? r.b1TrackEntry("10", n({
              mid: 75,
              ac: "3"
            }, d)) : r.b1TrackEntry("7", {
              list: [d],
              index: l,
              lens: f,
              ac: 2,
              mid: 29
            });
          case 20:
          case "end":
            return t.stop()
        }
      }), a, r)
    })))()
  },
  showAllNearItem: function() {
    var t = this.data.recModel,
      e = (void 0 === t ? {} : t).near,
      r = void 0 === e ? [] : e;
    r.length && r.forEach((function(t) {
      t.itemHidden = !1
    })), this.$setData({
      "moreTabs.showAllNearList": !0,
      "recModel.near": r
    }, (function() {
      this.updateHeightRecords()
    })), this.b1TrackEntry("7", {
      list: r,
      mid: 89
    })
  },
  reserveSuccess: function() {
    this.$setData({
      "sortParams.reserved": !0
    })
  },
  reserveChecked: function() {
    var t = d.default.getAssignRecData(this.data.recModel.posList, "DJ").pIndex;
    t > -1 && this.$setData(r({
      "sortParams.reserved": !0
    }, "recModel.posList[" + t + "].data.show", !1)), this.htTrackB1(58, {
      ac: 4
    })
  },
  roundTripRecBook: function(e) {
    var r = this;
    return a(t().mark((function a() {
      var n, c, d, u, l, p, f, h, m, g, v, k;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (t.t0 = r.checkPageStayPop, !t.t0) {
              t.next = 5;
              break
            }
            return t.next = 4, r.checkPageStayPop();
          case 4:
            t.t0 = t.sent;
          case 5:
            if (!t.t0) {
              t.next = 8;
              break
            }
            return t.abrupt("return");
          case 8:
            n = e.currentTarget.dataset, c = n.product, d = n.strategyId, u = void 0 === d ? "" : d, l = r.data, p = l.searchParams.date, l.priceModel.direct, f = l.flightNum, h = l.recModel.posList, m = void 0 === h ? [] : h, g = c.d, v = c.price, (k = o.default.clone(r.originUrlParams)).date = p, k.backDate = g, k.fromGoBackModule = 1, k.refid = "1883753496", s.default.gobackLowprice = v, r.jump.showPage(i.default.frbook1, k), r.htTrackB1wb(63, {
              ac: 2,
              track: 2,
              direct: f.direct || 0,
              itd: r.getItd(m),
              strategyId: u
            });
          case 19:
          case "end":
            return t.stop()
        }
      }), a, r)
    })))()
  },
  jumpRecentDir: function(e) {
    var r = this;
    return a(t().mark((function a() {
      var n, c, d, s, u, l, p, f, h, m, g, v, k, b, y, x, P;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (e = e || {}, t.t0 = r.checkPageStayPop, !t.t0) {
              t.next = 6;
              break
            }
            return t.next = 5, r.checkPageStayPop();
          case 5:
            t.t0 = t.sent;
          case 6:
            if (!t.t0) {
              t.next = 9;
              break
            }
            return t.abrupt("return");
          case 9:
            n = (e.detail && e.detail.currentTarget || e.currentTarget).dataset, c = n.straight, d = n.index, s = n.type, u = void 0 === s ? "" : s, l = n.strategyId, p = void 0 === l ? "" : l, f = n.idx, c && (h = c.dd || c.d, m = c.lp || c.p, (g = o.default.clone(r.originUrlParams)).date = h, g.fromPage = "recentDir", g.price = m, g.strategyId = p, r.backPage = "recentDir", r.jump.showPage(i.default.book1, g), "ZHN" == u ? (v = r.data, k = v.flightNum, b = v.recModel.posList, y = void 0 === b ? [] : b, r.htTrackB1wb(63, {
              ac: 2,
              track: 3,
              tags: c.tags,
              fp: c.p,
              direct: k.direct || 0,
              itd: r.getItd(y),
              strategyId: p
            })) : "idx" in n ? (c.$idx = f, r.htTrackB1wb(267, {
              straight: c
            })) : (x = [], (P = r.data.recModel) && P.recentDirect && P.recentDirect.length && (x = P.recentDirect.map((function(t) {
              return {
                p: t.p,
                d: t.d
              }
            }))), r.htTrackB1wb(44, {
              index: d,
              ac: "2",
              recentDirect: x
            })));
          case 12:
          case "end":
            return t.stop()
        }
      }), a, r)
    })))()
  },
  recommendTabClick: function(t) {
    var e = (t = t || {}).detail || {},
      r = e.type,
      a = e.index,
      n = e.item;
    this.htTrackB1wb(269, {
      index: a,
      item: n,
      type: r
    })
  },
  jumpPositionRecommend: function(t) {
    var e = t.currentTarget.dataset,
      r = e.pc,
      a = e.strategyId,
      n = void 0 === a ? "" : a,
      o = r.dcn,
      d = r.acn,
      s = r.tp,
      u = r.tags,
      l = r.refid,
      p = this.data,
      f = p.searchParams,
      h = f.date,
      m = f.backDate,
      g = void 0 === m ? "" : m,
      v = f.childticket,
      k = (p.priceModel.direct, p.flightNum),
      b = p.recModel.posList,
      y = void 0 === b ? [] : b;
    this.htTrackB1wb(63, {
      ac: 2,
      track: 4,
      dcn: o,
      acn: d,
      tags: u,
      fp: s,
      direct: k.direct || 0,
      itd: this.getItd(y),
      strategyId: n
    });
    var x = (0, c.positionRecommendParamsHandler)(r, h, g, v, l || "1790162988", n);
    this.jump.showPage(i.default.book1, x)
  },
  showNearCity: function(t) {
    var e = t.currentTarget.dataset.index,
      a = this.data.recModel.airportDelay[0].nearList[e],
      n = this.data.recModel.airportDelay[0].near;
    a.index = e, this.data.recModel.airportDelay[0].near = a, this.$setData(r({}, "recModel.airportDelay[0].near", a)), this.b1TrackEntry("10", {
      oCityName: n.ncn,
      oPrice: n.fp,
      cityName: a.ncn,
      price: a.fp,
      mid: 76,
      ac: "4"
    })
  },
  updateGuestReduct: function(t) {
    var e = t && t.detail && t.detail.reductionInfo || {};
    e.newGuest ? this.newGuestData = {
      code: e.promotionCode,
      price: parseInt(e.price || 0),
      sign: e.promotionSign || ""
    } : this.newGuestData = null
  },
  showStudentAuth: function(t) {
    t && t.detail && t.detail.text, this.htTrackB1(45, {
      data: t && t.detail && t.detail.text,
      ac: 1
    })
  },
  goStudentAuth: function(t) {
    var e = t && t.detail && t.detail.text || "学生特惠";
    this.jumpStudentAuth(e)
  },
  giftBarShowAction: function() {},
  getItd: function(t) {
    var e = t.find((function(t) {
      return "ZHN" == t.name
    }));
    return e ? e.data : {
      comList: []
    }
  }
};