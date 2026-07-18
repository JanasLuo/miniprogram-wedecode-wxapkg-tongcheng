function t(t) {
  if (Array.isArray(t)) {
    for (var e = 0, n = Array(t.length); e < t.length; e++) n[e] = t[e];
    return n
  }
  return Array.from(t)
}
var e, n = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var n = arguments[e];
      for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (t[r] = n[r])
    }
    return t
  },
  r = function(t, e) {
    if (Array.isArray(t)) return t;
    if (Symbol.iterator in Object(t)) return function(t, e) {
      var n = [],
        r = !0,
        i = !1,
        c = void 0;
      try {
        for (var f, a = t[Symbol.iterator](); !(r = (f = a.next()).done) && (n.push(f.value), !e || n.length !== e); r = !0);
      } catch (t) {
        i = !0, c = t
      } finally {
        try {
          !r && a.return && a.return()
        } finally {
          if (i) throw c
        }
      }
      return n
    }(t, e);
    throw new TypeError("Invalid attempt to destructure non-iterable instance")
  },
  i = require("../common/common"),
  c = (e = i) && e.__esModule ? e : {
    default: e
  },
  f = require("../../fcommon/scripts/utils"),
  a = {
    "0,0": 0,
    "1,0": 1,
    "0,1": 2,
    "1,1": 3
  },
  o = ["2", "3", "5", "6"],
  s = ["1", "4"],
  u = function(t) {
    return t && t.indexOf("机场") > -1 ? "2" : "0"
  },
  l = function(t) {
    return a[t] || 0
  },
  d = function(t) {
    return decodeURIComponent(t || "").replace(/(^\s*)|(\s*$)/g, "")
  },
  h = function(t, e, n) {
    var r = [],
      i = n && 0 !== n.pt,
      c = (n.abModel, i && !e);
    switch (t.type) {
      case "price":
        r = ["newLps.sp", "dst", "ast"], c && (r = ["newLps.sp", "dst", "ast"]);
        break;
      case "timespan":
        r = ["timespanNumber", "newLps.sp", "dst"], c && (r = ["timespanNumber", "newLps.sp", "dst"]);
        break;
      case "intelligence":
        r = ["newLps.sp", "ast"], c && (r = ["newLps.sp", "ast"]), e && (r = ["bff_sort", "ast"]);
        break;
      default:
        r = ["dst", "newLps.sp"], c && (r = ["dst", "newLps.sp"])
    }
    return {
      sequence: [t.order, "asc"],
      orderBy: r
    }
  };
module.exports = {
  handleInnerFlightListRecData: function(t, e, n) {
    var r = e || {},
      i = r.markOutTag,
      c = r.tagType;
    (t || []).forEach((function(t, e) {
      if (i && c && t && t.tags) {
        var r = t.tags.find((function(t) {
          return t.type == c
        }));
        r && (t.rtg = r.content || "", t.rtgt = r.type)
      }
      n && n(t, e)
    }))
  },
  highCabin: o,
  economyCabin: s,
  getSortFilterFlight: function(t) {
    var e = t.list,
      n = t.sortConfig,
      r = t.filterConfig,
      i = t.isHighCabin,
      c = t.isTransfer,
      f = t.firstRender,
      a = t.hsf,
      o = t.avParams;
    if (!e.length) return [];
    var s = e,
      u = !1;
    return r && r.checks && r.checks.length && (s = this.getFilterFlight(s, r, i, c, f), u = !0), s = this.getSortFlight(s, n, r.filterData, i, c, u, f, o), a && (s = this.getSortShareFlight(s, o)), s
  },
  getSortShareFlight: function(t, e) {
    for (var n = [], r = !1, i = 0, c = function(c) {
        var f = t[c];
        if (f.icsf && f.sfd && t.find((function(t) {
            return t.sfd == f.sfd && !t.icsf
          }))) return "continue";
        if (!f.icsf && f.sfd) {
          f.ssl = !1;
          var a = t.filter((function(t) {
            return t.sfd == f.sfd && t.icsf
          }));
          if (a && a.length) {
            var o = "atp";
            e && 0 !== e.pt && (o = "newLps.app"), f.satp = wx.tcUtil.get(a.sort((function(t, e) {
              return wx.tcUtil.get(t, o) - wx.tcUtil.get(e, o)
            }))[0], o), f.sls = a, i += a.length, r = !0
          } else f.satp = 0, f.sls = []
        }
        n.push(f)
      }, f = 0; f < t.length; f++) c(f);
    return this.sfi = {
      sfif: r,
      sfn: i
    }, n
  },
  handleSFTrackData: function(t) {
    var e = !1,
      n = 0,
      r = 0;
    return t && t.length ? (n = t.filter((function(n) {
      var i = t.filter((function(t) {
        return t.sfd == n.sfd && t.icsf
      }));
      return !n.icsf && n.sfd && i && i.length && (r += i.length, e = !0), n.icsf
    })).length, {
      sfif: e,
      sfn: n,
      sfifn: r
    }) : {}
  },
  getPageList: function(t, e) {
    var n = c.default.chunk(t, e);
    return {
      lists: n,
      page: n.length
    }
  },
  getSortFlight: function(t, e) {
    var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
      r = arguments[3],
      i = arguments[4],
      f = arguments[5],
      a = arguments[6],
      o = arguments[7];
    if (!t.length) return [];
    f || (t = this.getSortPrice(t, n.cabins, r, i, a));
    var s = h(e, i, o),
      u = s.sequence,
      l = s.orderBy;
    return c.default.orderBy(t, l, u)
  },
  priceAndTimeSort: function(t, e) {
    var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
      r = arguments[3];
    if (!t.length) return [];
    var i = h(e, n, r),
      f = i.sequence,
      a = i.orderBy;
    return c.default.orderBy(t, a, f)
  },
  getSortPrice: function(t, e, n, r, i) {
    var c = this;
    return t.filter((function(t) {
      return t.isPck || (t.lps && t.lps.length ? (t.newLps = c.getCabinData(t.lps, e, n, r, i), t.atp = t.newLps && t.newLps.atp) : t.atp = c.getGrabPrice(t.ps)), t.atp > 0
    }))
  },
  getGrabPrice: function(t) {
    var e = 0;
    if (t && t.gt && t.gt.gtcs && t.gt.gtcs.length) {
      var n = t.gt.gtcs.find((function(t) {
        return "Y" == t.cc
      }));
      e = n && n.atp
    }
    return e
  },
  getCabinData: function(t, e, n, r, i) {
    if (!t || 0 == t.length) return {};
    var c = {},
      f = (e = e || []).map((function(t) {
        return parseInt(t, 10)
      }));
    if (i) {
      var a = n && f.length ? [2, 12] : r ? [11] : [11, 12];
      c = (c = t.filter((function(t) {
        return a.indexOf(t.lpt || 0) > -1
      }))).length ? c[0] : {}
    } else if (f && f.length)(c = t.filter((function(t) {
      return f.indexOf(t.ccid) > -1
    }))).length && (c = c.sort((function(t, e) {
      return t.atp - e.atp
    }))[0]);
    else {
      var o = [11, 12];
      c = (c = t.filter((function(t) {
        return o.indexOf(t.lpt || 0) > -1
      }))).length ? c[0] : {}
    }
    if (c && c.rts && c.rts.length) {
      var s = !1;
      1 === c.rts.length ? s = 4 == c.rts[0].tt : c.rts.sort((function(t, e) {
        (4 == t.tt || 4 == e.tt) && (s = !0)
      })), c.hastt4 = s, 1 !== c.rts.length || c.rts[0].tr || (c.noLabelBg = !0)
    }
    return c
  },
  getFilterFlight: function(t, e, n, r, i) {
    var c = this;
    t = f.clone(t);
    var a = (e = f.clone(e)) || {},
      o = a.filterName,
      s = void 0 === o ? [] : o,
      u = a.filterData,
      l = void 0 === u ? {} : u,
      d = [];
    return t.forEach((function(t, e) {
      var f = t.fs || [],
        a = !1;
      if (t.isPck || (t.lps && t.lps.length ? (t.newLps = c.getCabinData(t.lps, l.cabins, n, r, i), t.atp = t.newLps && t.newLps.atp) : t.atp = c.getGrabPrice(t.ps)), t.atp) {
        var o = function(e) {
          if (l[e].length) {
            if (a = !1, "flightPrefer" == e) {
              if (t.newLps && t.newLps.fs && t.newLps.fs[0]) {
                var n = t.newLps.fs[0].fcs,
                  r = l[e].indexOf(8) > -1 && l[e].indexOf(9) > -1;
                r && (l[e] = c.delData(8, l[e]), l[e] = c.delData(9, l[e])), (a = l[e].every((function(t) {
                  return n.indexOf(t) > -1
                }))) && r && (a = n.indexOf(8) > -1 || n.indexOf(9) > -1)
              }
            } else if (t.lps && t.lps.length || "cabins" != e) {
              var i = f.findIndex((function(t) {
                var n = t.ft && parseInt(t.ft, 10);
                return s[n - 1] == e
              }));
              i > -1 && (a = f[i].fcs.some((function(t) {
                return l[e].indexOf(t) > -1
              })))
            } else a = !0;
            if (!a) return "break"
          } else a = !0
        };
        for (var u in l) {
          if ("break" === o(u)) break
        }
      }
      a && d.push(t)
    })), d
  },
  setTopKKMHTCFlight: function(e) {
    var n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
      r = 0,
      i = [],
      c = e.filter((function(t, e) {
        return t.icat && (r++, n >= r) ? (i.push(e), !0) : void 0
      })),
      f = e.filter((function(t, e) {
        return -1 == i.indexOf(e)
      }));
    return [].concat(t(c), t(f))
  },
  getKKFtsFilterFlight: function(t, e) {
    t.forEach((function(t) {
      e ? 0 == e.id || t.fts && t.fts.length && -1 !== t.fts.indexOf(e.id) ? t.hiddenItem = !1 : t.hiddenItem = !0 : t.hiddenItem = !1
    }))
  },
  getKKNewServiceFilterFlight: function() {
    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
      e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
      n = (e || []).filter((function(t) {
        return t.check
      }));
    (t || []).forEach((function(t) {
      if (n.length) {
        var e = "",
          r = (t.cfis || []).find((function(t) {
            return n.find((function(n) {
              return n.ft === t.ft ? (e = n, !0) : void 0
            }))
          }));
        if (r) {
          var i = wx.tcUtil.get(e, "fis[0].fc", ""),
            c = -1 !== (r.fcs || []).indexOf(i);
          t.hiddenItem = !c
        } else t.hiddenItem = !0
      } else t.hiddenItem = !1
    }))
  },
  linkageOther: function(t) {
    var e = t.bottomFilter,
      n = t.ft,
      r = t.fc,
      i = t.name,
      c = t.itemChecked,
      f = e || {},
      a = f.list,
      o = void 0 === a ? [] : a,
      s = f.checks,
      u = void 0 === s ? [] : s,
      l = f.filterData,
      d = void 0 === l ? {} : l,
      h = [4, 5, 9, 10].indexOf(n) > -1 ? 50 : n,
      g = o.filter((function(t) {
        return t.ft == h
      })),
      p = g.length ? g[0].ft : 3;
    if (0 == g.length) return e;
    var m = -1,
      v = -1;
    if (50 == h ? (m = o.filter((function(t) {
        return t.ft == p
      }))[0].newfs.findIndex((function(t) {
        return t && t.ft == n
      }))) > -1 && (v = o.filter((function(t) {
        return t.ft == p
      }))[0].newfs[m].fis.findIndex((function(t) {
        return t && t.fc == r
      }))) : v = o.filter((function(t) {
        return t.ft == p
      }))[0].fis.findIndex((function(t) {
        return t && t.fc == r
      })), v > -1) {
      var b = e.list.filter((function(t) {
          return t.ft == p
        }))[0],
        y = 50 == h ? b.newfs[m].fis[v] : b.fis[v];
      return y.checked = c, this.getShowChecks({
        bottomFilter: e,
        fis: y,
        fisIndex: v,
        curChecksObj: u,
        cur: y,
        listIndex: p,
        filterName: i,
        ft: n,
        nindex: m
      }) || e
    }
    return d[i] = d[i].filter((function(t) {
      return t != r
    })), e.checks = e.checks.filter((function(t) {
      return t.ft != n || t.fc != r
    })), e
  },
  getShowChecks: function(t) {
    var e, n = t.bottomFilter,
      r = t.fis,
      i = t.fisIndex,
      c = t.curChecksObj,
      f = t.cur,
      a = t.listIndex,
      o = t.filterName,
      s = t.ft,
      u = t.nindex,
      l = n.checks,
      d = n.filterData,
      h = void 0 === d ? {} : d;
    n.filterData = n.filterData || {}, h = this.getChecks(r, h[o], f.fc), e = this.getChecks(r, c, f, s, u);
    var g = (h = h || []).length;
    n.filterData[o] = h, n.checks = e;
    var p = s && parseInt(s, 10),
      m = n.list.filter((function(t) {
        return t.ft == a
      }))[0],
      v = n.tabs.filter((function(t) {
        return t.type == a
      }))[0];
    return [4, 5, 9, 10].indexOf(p) > -1 && u > -1 ? (wx.tcUtil.get(m, "newfs[" + u + "]") && (m.newfs[u].unChecked = g), n.list.some((function(t) {
      return 50 == t.ft ? (t.newfs.some((function(t) {
        return t.unChecked ? (g = !0, !0) : void 0
      })), !0) : void 0
    })), m && wx.tcUtil.get(m, "newfs[" + u + "]") && (m.newfs[u].fis[i] = r)) : m && (m.unChecked = g, m.fis[i] = r), v && (v.circle = g), n
  },
  getChecks: function(t, e, n, r, i) {
    t.checked ? r ? e.some((function(t) {
      return t.fd == n.fd
    })) || e.push({
      ft: r,
      fd: n.fd,
      fc: n.fc,
      nindex: i
    }) : e && -1 == e.indexOf(n) && e.push(n) : e = this.delData(n, e);
    return e
  },
  delData: function(t, e) {
    var n = e.findIndex((function(e) {
      return t.fd || t.fc ? t.fd == e.fd || t.fc == e : t == e
    }));
    return n > -1 && e.splice(n, 1), e
  },
  clearBottomFilter: function(t, e) {
    var n = t.list,
      r = void 0 === n ? [] : n,
      i = t.tabs,
      c = void 0 === i ? [] : i,
      f = t.filterData,
      a = void 0 === f ? {} : f,
      o = t.filterName,
      s = void 0 === o ? [] : o;
    for (var u in r.length && r.forEach((function(t) {
        if (50 == t.ft) {
          (t.newfs || []).forEach((function(t) {
            t.unChecked = !1;
            var e = t.fis || [];
            e.length && e.forEach((function(t) {
              t.checked = !1
            }))
          }))
        } else {
          var e = t.fis || [];
          t.unChecked = !1, e.length && e.forEach((function(t) {
            t.checked = !1
          }))
        }
      })), c.length && c.forEach((function(t) {
        t.circle = !1
      })), a) a[u] = [];
    return {
      list: r,
      tabs: c,
      checks: [],
      filterData: a,
      filterName: s,
      curIndex: 2 == e ? 1 : 3,
      isClear: 1
    }
  },
  removewBaggage: function(t) {
    return this.linkageOther({
      bottomFilter: t,
      ft: 7,
      fc: "11",
      name: "flightPrefer",
      itemChecked: !1
    })
  },
  updateCabinBottomFilter: function(t, e) {
    var n = this,
      r = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
      i = f.clone(t);
    return e.forEach((function(t) {
      i = n.linkageOther({
        bottomFilter: i,
        ft: 3,
        fc: t,
        name: "cabins",
        itemChecked: r
      })
    })), i
  },
  filterAssignPos: function(t, e, n) {
    return t.filter((function(t) {
      return "c" == n ? t.num == e : "e" != n || t.num != e
    }))
  },
  posSortHandler: function(t) {
    if (0 == t.length) return [];
    var e = wx.tcUtil.uniqueObj(t, "num").map((function(t) {
        return t.num
      })),
      n = t.filter((function(t) {
        return t.tName && "" != t.tName
      }));
    return wx.tcUtil.uniqueObj(n, "num").map((function(t, n) {
      return t.num = e[n], t
    }))
  },
  recParamsHandler: function(t, e, n, r) {
    var i = n || {},
      c = i.pc,
      f = void 0 === c ? "" : c,
      a = i.lp,
      o = void 0 === a ? 0 : a;
    return {
      dac: (e = e || {}).fromCode,
      aac: e.toCode,
      tdate: t.date,
      ftype: 1,
      rdate: "",
      scode: f,
      lprice: o,
      pname: "BOOK1",
      fnum: r,
      cabin: t.cabin,
      rr: t.fromNear && 1 == t.fromNear ? 1 : 0,
      pt: l(e.childticket),
      dc: e.fromcitycode,
      ac: e.tocitycode
    }
  },
  getAirList: function(t) {
    if (t && t.length) {
      var e = t.find((function(t) {
        return 2 == t.ft
      }));
      if (e && e.fis && e.fis.length) return e.fis
    }
    return []
  },
  getDepAirPortList: function(t) {
    var e = [];
    if (t && t.length) {
      var n = t.find((function(t) {
        return 50 == t.ft
      }));
      if (n && n.newfs && n.newfs.length) {
        var r = n.newfs.find((function(t) {
          return 4 == t.ft
        }));
        r && r.fis && r.fis.length && (e = r.fis.map((function(t) {
          return t.fc
        })))
      }
    }
    return e
  },
  collectSearchParams: function(t, e, n, r) {
    var i = e.fromCity,
      c = void 0 === i ? "" : i,
      f = e.fromCode,
      a = void 0 === f ? "" : f,
      o = e.toCity,
      s = void 0 === o ? "" : o,
      u = e.toCode,
      l = void 0 === u ? "" : u,
      d = e.fromcitycode,
      h = e.tocitycode,
      g = e.date,
      p = e.cabin,
      m = e.takeChildOrBaby,
      v = e.ofromcitycode,
      b = void 0 === v ? "" : v,
      y = e.otocitycode,
      k = void 0 === y ? "" : y,
      C = e.lp,
      w = void 0 === C ? 0 : C,
      x = e.frompage,
      P = void 0 === x ? "" : x,
      I = e.transferCode,
      O = void 0 === I ? "" : I,
      L = e.transferAirportCode,
      D = void 0 === L ? "" : L,
      F = e.secDepartDate,
      T = void 0 === F ? "" : F,
      N = e.an,
      A = void 0 === N ? 0 : N,
      B = e.cn,
      S = void 0 === B ? 0 : B,
      q = e.baby,
      E = void 0 === q ? 0 : q,
      M = e.dlvp,
      j = e.rtm,
      R = {
        dcc: d,
        acc: h,
        pt: m,
        ddate: g,
        cabin: p,
        cc: p,
        entrance: 0,
        rtm: void 0 === j ? 0 : j,
        depAirport: null,
        arrAirport: null
      };
    return a && c && (R.depAirport = {
      code: a,
      name: c
    }), l && s && (R.arrAirport = {
      code: l,
      name: s
    }), A && (R.passengerInfo = {
      adultCount: A,
      childCount: S,
      infantCount: E
    }), n && (R.pc = function(t) {
      var e = {
        sd: "",
        ed: ""
      };
      return t.length && (e.sd = t[0].date, e.ed = t[t.length - 1].date), e
    }(n)), "FT" == t && (R.dac = a, R.aac = l, R.odcc = b, R.oacc = k, R.dlp = w, R.dlvp = M), r && r.paging && (R.paging = !0, R.cid = r.cid || ""), "BYXWC" == P && "Dir" == t && (R.entrance = 79), "BYXLCWC" == P && "FT" == t && (R.tf = O, R.tfac = D, R.sdd = T, R.entrance = 79), R
  },
  showPosC: function(t, e) {
    var n = e.filter((function(e) {
      return e.num < t
    }));
    return !!n.length && t - n[n.length - 1].num >= 6
  },
  getHigherCabinListAndEconomyCabinList: function(t, e) {
    var n = [],
      r = e ? o : s,
      i = t.find((function(t) {
        return 3 == t.ft
      }));
    if (i && i.fis && i.fis.length)
      for (var c = 0; c < i.fis.length; c++) {
        var f = i.fis[c];
        r.indexOf(f.fc) > -1 && n.push(f.fc)
      }
    return n
  },
  searchParamsTransfer: function(t) {
    var e = t.fromCode,
      n = t.toCode,
      i = t.fromcitycode,
      c = t.tocitycode,
      a = t.nametype,
      o = t.fromCity,
      s = t.toCity,
      h = t.childticket,
      g = void 0 === h ? "0,0" : h,
      p = t.cabin,
      m = void 0 === p ? 0 : p,
      v = t.RefId,
      b = void 0 === v ? 0 : v,
      y = t.refid,
      k = void 0 === y ? 0 : y,
      C = t.dcn,
      w = t.acn,
      x = t.innerRefid,
      P = f.clone(t),
      I = a && a.split(",") || [u(o), u(s)],
      O = r(I, 2),
      L = O[0],
      D = void 0 === L ? "" : L,
      F = O[1],
      T = void 0 === F ? "" : F;
    return P.takeChildOrBaby = l(g), P.refid = x || b || k || 0, P.cabin = parseInt(m || 0, 10) ? 1 : 0, P.dcn = d(C) || d(o), P.acn = d(w) || d(s), P.fromCity = d(o), P.toCity = d(s), P.fromcitycode = i || e, P.tocitycode = c || n, P.fromCode = "2" == D && e ? e : "", P.toCode = "2" == T && n ? n : "", P.ofromcitycode = i || "", P.otocitycode = c || "", P
  },
  getMinValue: function(t) {
    return Math.min.apply(Math, t)
  },
  calendarListPriceHandler: function(t, e) {
    return e && e.length ? t.map((function(t) {
      var n = function(t, e) {
        var n = t.find((function(t) {
          return t.dd == e
        })) || {};
        return {
          lp: n.lp ? n.lp : 0,
          ms: n.ms ? n.ms : "/",
          hlp: n.hlp ? n.hlp : 0,
          hms: n.hms ? n.hms : "/"
        }
      }(e, t.date);
      return t.price = n.lp, t.ms = n.ms, t.hlp = n.hlp, t.hms = n.hms, t
    })) : t
  },
  getAssignRecData: function(t, e) {
    if (!t || 0 == t.length) return {
      pIndex: -1,
      pData: null
    };
    var n = t.findIndex((function(t) {
      return t && t.name == e
    }));
    return {
      pIndex: n,
      pData: n > -1 ? t[n] : null
    }
  },
  getNearDirTip: function(t, e) {
    var n = "",
      r = Math.abs(parseInt(t, 10) - e);
    return 0 == e ? n = "航线火爆，直飞航班已售罄" : e > t ? n = "您来晚了，直飞价格涨价" + r + "元" : t > e && (n = "恭喜，直飞航班降价" + r + "元"), n
  },
  checkHideRecHandler: function(t, e) {
    if (e.hasFilter) {
      var n = [];
      for (var r in t) r && t[r] && t[r].length && n.push(r);
      return !(!t.cabins || !t.cabins.find((function(t) {
        return 1 != t
      }))) || (1 == n.length && -1 == n.indexOf("cabins") || n.length > 1)
    }
    return !1
  },
  getPriceTrenFlight: function(t) {
    return c.default.orderBy(t, ["atp"], ["asc"]).splice(0, 5).map((function(t) {
      return {
        airline: t.ac,
        fno: t.fn,
        tdate: t.dt,
        adate: t.at,
        aircraft: t.amn,
        aac: t.aac,
        dac: t.dac
      }
    }))
  },
  getRoundTripLow: function(t, e, n, r) {
    var i = [];
    return e && e.length && (i = e.filter((function(e) {
      return e.p < 2 * t && e.p > t
    })).sort((function(t, e) {
      return t.p - e.p
    }))), i.map((function(t) {
      return {
        ac: t.ac,
        dc: t.dc,
        price: t.p,
        d: t.d,
        c: r,
        l: t.l
      }
    })).slice(0, 1)
  },
  showNearRecent: function(t) {
    var e = t.bottomFilter,
      n = t.searchParams;
    return !t.abModel.ljAB || (e.checks = e.checks || [], ((e.checks || []).some((function(t) {
      return 5 == t.fc && 7 == t.ft
    })) && 1 == e.checks.length || 0 == e.checks.length) && "0,0" == n.childticket)
  },
  getMoreTabsData: function(t, e) {
    var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
      r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
      i = arguments[4],
      c = arguments[5],
      f = arguments[6],
      a = arguments[7],
      o = arguments[8],
      s = arguments[9],
      u = e.near,
      l = void 0 === u ? [] : u,
      d = e.recentDirect,
      h = void 0 === d ? [] : d,
      g = e.nearFlight,
      p = e.recentDirectFlight;
    g = g || [], p = p || [];
    var m = [],
      v = [];
    l.length ? m = l.map((function(t) {
      return t.fp
    })).sort((function(t, e) {
      return t - e
    })) : g.length && (m = g.map((function(t) {
      return t.lp
    })).sort((function(t, e) {
      return t - e
    }))), h.length ? v = h.map((function(t) {
      return t.p
    })).sort((function(t, e) {
      return t - e
    })) : p.length && (v = p.map((function(t) {
      return t.lp
    })).sort((function(t, e) {
      return t - e
    }))), i = i || [];
    var b = this.showNearRecent({
        abModel: o,
        searchParams: t,
        bottomFilter: s
      }),
      y = {
        show: 0 != n.length || 0 != r.length || b && (0 != m.length || 0 != v.length),
        dcn: t.dcn,
        acn: t.acn,
        ljP: m.length ? m[0] : 0,
        rdP: v.length ? v[0] : 0,
        date: t.date,
        childTicket: t.childTicket,
        seq: i && i.length ? i : ["kk", "lj", "kt"],
        showNearAndRecent: b && (0 != m.length || 0 != v.length)
      };
    if (c) {
      var k = ["kt", "lj", "kk", "tc"];
      y.seq = k
    }
    if ("A" === f) !(g.length || l.length || r.length) || (g.length || l.length) && r.length || n.length || (y.seq = y.seq.concat(["hc", "hh"]));
    else if ("B" === f && (g.length || l.length || r.length) && !n.length)
      if ((g.length || l.length) && r.length) {
        var C = a.length ? "hc" : "hh";
        y.seq = y.seq.concat([C])
      } else y.seq = y.seq.concat(["hc", "hh"]);
    return y
  },
  getBindProData: function(t) {
    var e = null;
    if (t && t.ProductCategories && t.ProductCategories.length) {
      var r = t.ProductCategories[0];
      if (r && r.Products && r.Products.length) {
        var i = r.Products[0];
        e = {
          show: !1,
          checked: !1,
          expand: !0,
          CategoryName: r.CategoryName,
          CategoryType: r.CategoryType,
          InsuranceType: i.InsuranceType,
          Data: i.Data,
          ProductName: i.ProductName,
          SalePrice: i.SalePrice,
          MarketPrice: i.MarketPrice,
          PointList: i.pointList || [],
          explicitName: "9011" == r.CategoryType ? i.ProductName : r.CategoryName
        }, i.ExtendInfo && i.ExtendInfo.recommendInfo && i.ExtendInfo.recommendInfo.recommendMessage && (e.recommendMessage = n({}, i.ExtendInfo.recommendInfo.recommendMessage))
      }
    }
    return e
  },
  noticeTransferR: function(t) {
    var e = [];
    return t && t.length && (e = t.map((function(t) {
      return t.r = t.r, t.r2 = t.r && t.r.replace(/\<\/?p([^>]*)\>/g, "") || "", t
    }))), e
  },
  getBestLabelByTt: function(t, e, n) {
    var r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "max";
    if (t && e) {
      t = f.clone(t), e = f.clone(e);
      var i = this.filterLpsByCabin(t, e),
        c = i.map((function(t) {
          return (t.bts || []).find((function(t) {
            return t.tt == n
          }))
        })).filter((function(t) {
          return t
        }));
      return c.sort((function(t, e) {
        return t.tr = Number(t.tr || 0), e.tr = Number(e.tr || 0), "min" == r ? t.tr - e.tr : e.tr - t.tr
      })), c[0] || null
    }
  },
  filterLpsByCabin: function(t, e) {
    var n = wx.tcUtil.get(e, "filterData.cabins", []).map(Number);
    return n.length || (n = [1]), (t.lps || []).filter((function(t) {
      return n.indexOf(t.ccid) > -1
    }))
  },
  getAttackTypeByPt: function(t, e) {
    return 21 == t ? {
      24: "上攻返现",
      25: "上攻高价",
      26: "上攻两舱"
    } [e] || "强显溢价返现" : ""
  },
  takeChildBaby: l,
  getHomePassInfo: function() {
    var t = getCurrentPages();
    return t && t[0] && t[0].route.indexOf("page/home/index/index") >= 0 ? wx.tcUtil.get(t, "[0].data.GATselectACBArr", []).map((function(t) {
      return Number(t)
    })) : []
  },
  getNewPassInfo: function(t) {
    var e = t || {},
      n = e.an,
      i = e.cn,
      c = e.baby,
      f = this.getHomePassInfo(),
      a = r(f, 3),
      o = a[0],
      s = a[1],
      u = a[2];
    if (o == n && s == i && u == c) return null;
    return {
      an: o,
      cn: s,
      baby: u,
      childticket: {
        1: "1,0",
        2: "0,1",
        3: "1,1"
      } [s > 0 && u > 0 ? 3 : u > 0 ? 2 : s > 0 ? 1 : 0] || "0,0"
    }
  },
  preloadTrainPkg: function() {
    setTimeout((function() {
      wx.tcfw && wx.tcfw.requireAsync && wx.tcfw.requireAsync({
        path: "/page/mergeTrain/detail/common/common.js"
      })
    }), 500)
  }
};