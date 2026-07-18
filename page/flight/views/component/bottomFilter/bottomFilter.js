function t(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}
var e = t(require("../../book1/book1Common")),
  i = t(require("../../../fcommon/behaviors/careMode"));
(0, t(require("../../../../flightcommon/util/iComponent")).default)({
  behaviors: [i.default],
  properties: {
    bottomFilter: {
      type: Object,
      value: {}
    },
    searchParams: {
      type: Object,
      value: {}
    },
    justDirect: {
      type: Boolean,
      value: !1
    },
    isOneWay: {
      type: Boolean,
      value: !1
    },
    noSharing: {
      type: Boolean,
      value: !1
    },
    pageFrom: {
      type: Number,
      value: 1
    },
    logoV: {
      type: String,
      value: ""
    },
    noDirectKkToDirect: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    isPad: !1,
    scrollTop: 500,
    _filterNoResult: !1
  },
  methods: {
    filterNoResult: function(t) {
      this.setData({
        _filterNoResult: t
      })
    },
    hideFilter: function() {
      this.triggerEvent("click-hide-btn")
    },
    showFilter: function() {
      var t = this.data,
        e = t.bottomFilter;
      !t._filterNoResult && this.triggerEvent("click-save-btn", {
        bottomFilter: e
      })
    },
    clickTab: function(t) {
      var e = t.currentTarget.dataset;
      this.setData({
        "bottomFilter.curIndex": e.index
      })
    },
    onFilter: function(t) {
      this.triggerEvent("onFilter", {
        bottomFilter: t
      })
    },
    clickCheckbox: function(t) {
      var i = t.currentTarget.dataset || {},
        r = i.ftype,
        n = i.fis,
        o = i.cur,
        a = i.index,
        l = i.nindex,
        c = this.data,
        s = c.bottomFilter,
        f = void 0 === s ? {} : s,
        u = c.scrollTop,
        h = void 0 === u ? 500 : u,
        d = c.justDirect,
        m = c.noSharing,
        g = f,
        k = g.checks,
        b = void 0 === k ? [] : k,
        v = g.filterName,
        F = void 0 === v ? [] : v,
        p = g.curIndex,
        C = void 0 === p ? 3 : p;
      if (n[a]) {
        n[a].checked = !n[a].checked;
        var x = r && parseInt(r, 10),
          y = x > 0 && F[x - 1],
          O = {},
          D = n[a].checked;
        f = e.default.getShowChecks({
          bottomFilter: f,
          fis: n[a],
          fisIndex: a,
          curChecksObj: b,
          cur: o,
          listIndex: C,
          filterName: y,
          ft: x,
          nindex: l
        }), O.justDirect = this.linkageOnlyFlyOrSharing(d, x, o, D, 5), O.noSharing = this.linkageOnlyFlyOrSharing(m, x, o, D, 7), f = this.linkageCommon(f, x, o, D), f = this.linkageAirport(f, x, o, D), 1 == this.data.isOneWay && (f = this.exclusionCabins(f, x, n, a), f = this.exclusionHighCabinAndBaggage(f, x, n, a)), O.scrollTop = ++h >= 505 ? 500 : h, O.bottomFilter = f, this.setData(O), this.onFilter(O.bottomFilter)
      }
    },
    delChecks: function(t) {
      var i, r = t.currentTarget.dataset || {},
        n = r.cur,
        o = (r.index, this.data),
        a = o.bottomFilter,
        l = void 0 === a ? {} : a,
        c = o.scrollTop,
        s = void 0 === c ? 500 : c,
        f = o.justDirect,
        u = o.noSharing,
        h = l,
        d = h.checks,
        m = void 0 === d ? [] : d,
        g = h.filterName,
        k = void 0 === g ? [] : g,
        b = n.ft && parseInt(n.ft, 10),
        v = b > 0 && k[b - 1],
        F = [4, 5, 9, 10].indexOf(b) > -1,
        p = F ? 50 : b,
        C = -1,
        x = -1,
        y = [],
        O = l.list.filter((function(t) {
          return t.ft == p
        }));
      if ((i = O.length ? O[0].ft : -1) > -1)
        if (F) {
          var D = l.list.filter((function(t) {
            return t.ft == i
          }))[0].newfs;
          (C = D.findIndex((function(t) {
            return t.ft == n.ft
          }))) > -1 && ((x = (y = D[C].fis).findIndex((function(t) {
            return t.fc == n.fc
          }))) > -1 && (D[C].fis[x].checked = !1))
        } else(x = (y = l.list.filter((function(t) {
          return t.ft == i
        }))[0].fis).findIndex((function(t) {
          return t.fc == n.fc
        }))) > -1 && (l.list.filter((function(t) {
          return t.ft == i
        }))[0].fis[x].checked = !1);
      if (-1 == i || -1 == x || F && -1 == C) this.delCurChecks(m, n);
      else {
        l = e.default.getShowChecks({
          bottomFilter: l,
          fis: y[x],
          fisIndex: x,
          curChecksObj: m,
          cur: n,
          listIndex: i,
          filterName: v,
          ft: b,
          nindex: n.nindex
        });
        var S = {};
        S.justDirect = this.linkageOnlyFlyOrSharing(f, b, n, !1, 5), S.noSharing = this.linkageOnlyFlyOrSharing(u, b, n, !1, 7), l = this.linkageCommon(l, b, n, !1), S.bottomFilter = this.linkageAirport(l, b, n, !1), S.scrollTop = ++s >= 505 ? 500 : s, this.setData(S), this.onFilter(S.bottomFilter)
      }
    },
    delCurChecks: function(t, e) {
      var i = this.data.bottomFilter,
        r = i.filterData,
        n = void 0 === r ? [] : r,
        o = i.filterName,
        a = (void 0 === o ? [] : o)[e.ft - 1];
      n[a] = n[a].filter((function(t) {
        return t != e.fc
      })), this.setData({
        "bottomFilter.checks": t.filter((function(t) {
          return t.fc != e.fc
        })) || [],
        "bottomFilter.filterData": n
      })
    },
    checkUnlimited: function(t) {
      var i = this,
        r = t.currentTarget.dataset || {},
        n = r.list,
        o = r.nindex,
        a = n.fis,
        l = void 0 === a ? [] : a,
        c = n.ft;
      if ((!l || l.length) && n.unChecked) {
        var s = this.data,
          f = s.bottomFilter,
          u = void 0 === f ? {} : f,
          h = s.scrollTop,
          d = void 0 === h ? 500 : h,
          m = (s.justDirect, u),
          g = m.filterName,
          k = void 0 === g ? [] : g,
          b = m.curIndex,
          v = void 0 === b ? 0 : b,
          F = c && parseInt(c, 10),
          p = F > 0 && k[F - 1],
          C = {};
        l.forEach((function(t, r) {
          t.checked = !1, u = e.default.getShowChecks({
            bottomFilter: u,
            fis: t,
            fisIndex: r,
            curChecksObj: u.checks,
            cur: t,
            listIndex: v,
            filterName: p,
            ft: F,
            nindex: o
          }), u = i.linkageCommon(u, F, t, !1), u = i.linkageAirport(u, F, t, !1)
        })), 7 == F && (C.justDirect = !1, C.noSharing = !1), C.bottomFilter = u, C.scrollTop = ++d >= 505 ? 500 : d, this.setData(C), this.onFilter(C.bottomFilter)
      }
    },
    exclusionCabins: function(t, i, r, n) {
      if (r[n].checked && 3 == i) {
        var o = e.default.highCabin.indexOf(r[n].fc) > -1;
        t = e.default.updateCabinBottomFilter(t, e.default[o ? "economyCabin" : "highCabin"], !1)
      }
      return t
    },
    exclusionHighCabinAndBaggage: function(t, i, r, n) {
      return r[n].checked && 3 == i && e.default.highCabin.indexOf(r[n].fc) > -1 && (t = e.default.removewBaggage(t)), t
    },
    linkageOnlyFlyOrSharing: function(t, e, i, r, n) {
      return 7 == e && i.fc == n && (t = r), t
    },
    linkageCommon: function(t, i, r, n) {
      if (!(1 != i && 8 != i || 2 != r.fc && 3 != r.fc || "undefined" != t.isback)) {
        var o = 8 == i ? 1 : 8,
          a = 2 == r.fc ? 3 : 2,
          l = 8 == i ? "flyTimes" : "common";
        t = e.default.linkageOther({
          bottomFilter: t,
          ft: o,
          fc: a,
          name: l,
          itemChecked: n
        })
      }
      return t
    },
    linkageAirport: function(t, i, r, n) {
      if (8 == i && 4 == r.fc || 4 == i && "SHA" == r.fc && "undefined" == t.isback) {
        var o = 8 == i ? 4 : 8,
          a = 4 == r.fc ? "SHA" : 4,
          l = 8 == i ? "flyAirports" : "common";
        t = e.default.linkageOther({
          bottomFilter: t,
          ft: o,
          fc: a,
          name: l,
          itemChecked: n
        })
      }
      return t
    },
    clearCompFilter: function() {
      var t = this.data.bottomFilter,
        i = void 0 === t ? {} : t;
      i = i || {}, i = e.default.clearBottomFilter(i, this.data.pageFrom), this.setData({
        bottomFilter: i,
        justDirect: !1,
        noSharing: !1,
        _filterNoResult: !1
      }), this.triggerEvent("clear-filter")
    },
    chooseOnlyFly: function(t) {
      var i = this.data,
        r = i.justDirect,
        n = i.bottomFilter,
        o = i.noSharing,
        a = (t.currentTarget.dataset || {}).type,
        l = "directAction" == a ? r : "shareAction" == a ? o : r,
        c = {
          bottomFilter: n = e.default.linkageOther({
            bottomFilter: n,
            ft: 7,
            fc: "directAction" == a ? 5 : "shareAction" == a ? 7 : 5,
            name: "flightPrefer",
            itemChecked: !l
          })
        };
      c["directAction" == a ? "justDirect" : "shareAction" == a ? "noSharing" : "justDirect"] = !l, this.setData(c), this.onFilter(n), "directAction" == a && this.triggerEvent("click-just-direct", {
        checked: r
      })
    }
  }
});