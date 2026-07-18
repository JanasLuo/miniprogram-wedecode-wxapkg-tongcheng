function e(e, t, i) {
  return t in e ? Object.defineProperty(e, t, {
    value: i,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = i, e
}
require("../../../../../../@babel/runtime/helpers/Arrayincludes");
var t = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var i = arguments[t];
      for (var r in i) Object.prototype.hasOwnProperty.call(i, r) && (e[r] = i[r])
    }
    return e
  },
  i = require("../../../../../mergeTraincommon/new/script/enum"),
  r = require("../../collect"),
  n = require("../../../../../mergeTraincommon/script/tUtil.js");
Component({
  properties: {
    listUIAB: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    isIphoneX: wx.tcValidate.isIPhoneX(),
    filterSort: [{
      checked: !0,
      name: "fmtimeps",
      index: 0,
      type: ["出发 早-晚", "出发 晚-早"]
    }, {
      checked: !1,
      index: 0,
      name: "usedtimeps",
      type: ["耗时 短-长", "耗时 长-短"]
    }, {
      checked: !1,
      index: 0,
      name: "price",
      type: ["价格 低-高", "价格 高-低"]
    }],
    checkedIndex: 0,
    filterList: [],
    filter: {
      recList: [],
      fmTime: [],
      arrTime: [],
      fmList: [],
      toList: [],
      trainType: [],
      seatTypes: []
    },
    checkedNum: 0,
    listLen: 0,
    scrollTop: 0,
    scrollIntoView: ""
  },
  detached: function() {
    this.offObserver()
  },
  methods: {
    removeSpaces: function(e) {
      return e ? e.replace(/\s+/g, "") : e
    },
    isEmptyObj: function(e) {
      for (var t in e) return !1;
      return !0
    },
    getRecFilter: function(e) {
      var t = e.showHasTickets,
        r = e.showPayByPoint,
        n = e.filterCd || {},
        s = n.hasIntell,
        a = n.hasFuXing,
        c = n.hasSilent,
        o = n.hasCollected,
        l = n.preCashIn,
        h = n.onlyDirect,
        f = n.hasOlderSeat,
        u = [],
        d = function(e, t) {
          var i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          u.push({
            name: e,
            value: t,
            checked: !1,
            pointType: i
          })
        };
      return t && d("只看有票", "onlySeats", "tickets"), r && d("积分兑换", "payByPoint", "points"), f && d("长者优惠", i.TRAIN_FLAG.ELDER, "olderseat"), s && d("智能动车组", i.TRAIN_FLAG.ZNDCZ), a && d("复兴号", i.TRAIN_FLAG.FUXING, "fuxing"), c && d("静音车厢", i.TRAIN_FLAG.SILENT, "quiet"), o && d("关注车次", "collected", "collected"), l && d("提前兑现", "preCashIn", "preCashIn"), h && d("只看直达", "onlyDirect", "onlyDirect"), u
    },
    getStationFilter: function(e, t) {
      var i = this,
        r = e.fmlist || [],
        n = e.tolist || [];
      t && t.from && r.push({
        name: t.from
      }), t && t.to && n.push({
        name: t.to
      });
      var s = [],
        a = [];
      return r.forEach((function(e) {
        var r = i.removeSpaces(e.name);
        if (!s.find((function(e) {
            return e.showName == r
          }))) {
          var n = !1;
          t && t.from && r == i.removeSpaces(t.from) && (n = !0), s.push({
            showName: r,
            name: e.name,
            checked: n
          })
        }
      })), n.forEach((function(e) {
        var r = i.removeSpaces(e.name);
        if (!a.find((function(e) {
            return e.showName == r
          }))) {
          var n = !1;
          t && t.to && r == i.removeSpaces(t.to) && (n = !0), a.push({
            showName: r,
            name: e.name,
            checked: n
          })
        }
      })), {
        fmList: s,
        toList: a
      }
    },
    getTrainTypeFilter: function(e) {
      var t = [{
        name: "高铁 G/C",
        value: ["G", "C"],
        checked: !1
      }, {
        name: "动车 D",
        value: ["D"],
        checked: !1
      }, {
        name: "普通 K/T/Z",
        value: ["Z", "T", "K"],
        checked: !1
      }, {
        name: "其他(L/Y等)",
        value: ["other"],
        checked: !1
      }];
      return e && (e.onlyHighRail && (t[0].checked = !0, t[1].checked = !0), e.onlySleepSeat && (t[2].checked = !0)), t
    },
    getTimeFilter: function() {
      return [{
        name: "0:00-6:00",
        value: [0, 600],
        checked: !1
      }, {
        name: "6:00-12:00",
        value: [600, 1200],
        checked: !1
      }, {
        name: "12:00-18:00",
        value: [1200, 1800],
        checked: !1
      }, {
        name: "18:00-24:00",
        value: [1800, 2400],
        checked: !1
      }]
    },
    getSeatTypesFilter: function(e) {
      var t = (e.filterCd || {}).seatList,
        i = void 0 === t ? [] : t;
      return i.length ? i.map((function(e) {
        return {
          name: e,
          checked: !1
        }
      })) : []
    },
    assembleFilter: function(e, t) {
      var i = function(e, t, i) {
          var r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          e.push({
            name: t,
            key: i,
            num: r
          })
        },
        r = [],
        n = this.getRecFilter(e);
      n.length && i(r, "推荐筛选", "recList");
      var s = this.getTrainTypeFilter(t);
      s.length && i(r, "列车类型", "trainType", s.filter((function(e) {
        return e.checked
      })).length);
      var a = this.getTimeFilter();
      a.length && i(r, "出发时段", "fmTime");
      var c = this.getTimeFilter();
      c.length && i(r, "到达时段", "arrTime");
      var o = this.getStationFilter(e, t),
        l = o.fmList,
        h = o.toList;
      l.length && i(r, "出发车站", "fmList", l.filter((function(e) {
        return e.checked
      })).length), h.length && i(r, "到达车站", "toList", h.filter((function(e) {
        return e.checked
      })).length);
      var f = this.getSeatTypesFilter(e);
      return f.length && i(r, "座席类型", "seatTypes"), {
        filterList: r,
        filter: {
          recList: n,
          fmList: l,
          toList: h,
          trainType: s,
          fmTime: a,
          arrTime: c,
          seatTypes: f
        }
      }
    },
    init: function(e, t, i) {
      this._hasGDC = t.hasGDC, this._hasStuPreBook = !!t.hasStuPreBook, this._showPayByPoint = t.showPayByPoint, i && (this._filtrateOrder = i.filtrateOrder);
      var r = {};
      "init" == e && this._filtrateOrder && (this.data.filterSort.forEach((function(e) {
        e.checked = "usedtimeps" == e.name
      })), this.setData({
        filterSort: this.data.filterSort
      })), "calendar" == e || "refresh" == e ? r = this.getCheckedFilter() : "reset" == e && (this.cleanFilterSort(), i = null);
      var n = this.assembleFilter(t, i),
        s = n.filterList,
        a = n.filter;
      this.updateFilter(s, a, r), this.setData({
        filterList: s,
        filter: a,
        checkedIndex: 0,
        scrollTop: 0,
        scrollIntoView: ""
      })
    },
    sortTrain: function(t) {
      var i = t.currentTarget.dataset.index,
        r = this.data.filterSort[i];
      r.checked ? this.setData(e({}, "filterSort[" + i + "].index", 1 == r.index ? 0 : 1)) : (this.data.filterSort.forEach((function(e, t) {
        e.checked = t == i, e.index = 0
      })), this.setData({
        filterSort: this.data.filterSort
      })), this.triggerEvent("filterTrainList"), n.pushEvent("lby-filter-click", r.name)
    },
    getFilterPop: function() {
      var e = this;
      this.filterPop || (this.filterPop = this.selectComponent("#filterPop"), this.filterPop && this.filterPop.setConfig({
        zIndex: 108,
        title: "高级筛选",
        closeTouch: !0,
        inherit: !0,
        closeFn: function() {
          return e.closeFilterPop()
        },
        buttonType: "A",
        buttons: [{
          txt: "清空",
          fn: function() {
            return e.cleanFilter()
          },
          exefn: !0
        }, {
          txt: "确定",
          fn: function() {
            return e.confirmFilter()
          }
        }]
      }))
    },
    openFilterPop: function() {
      var e = this;
      n.pushEvent("filter_click"), this.getFilterPop(), this.filterListCopy = JSON.parse(JSON.stringify(this.data.filterList)), this.filterCopy = JSON.parse(JSON.stringify(this.data.filter)), this.filterPop && this.filterPop.show((function() {
        e.setObserver()
      }))
    },
    closeFilterPop: function() {
      (this.filterCopy || this.filterListCopy) && (this.setData({
        filterList: this.filterListCopy,
        filter: this.filterCopy
      }), this.filterCopy = null, this.filterListCopy = null), this.offObserver()
    },
    getFilterListItem: function(e) {
      var t = this.data.filterList,
        i = void 0 === t ? [] : t,
        r = i.findIndex((function(t) {
          return t.key == e
        }));
      return {
        idx: r,
        item: i[r]
      }
    },
    quickFilter: function(t) {
      if ("GDC" == t.key) {
        var i, r = this.getFilterListItem("trainType"),
          s = r.idx,
          a = r.item,
          c = t.checked ? a.num + 2 : a.num - 2;
        this.setData((e(i = {}, "filterList[" + s + "].num", c), e(i, "filter.trainType[0].checked", t.checked), e(i, "filter.trainType[1].checked", t.checked), i)), n.pushEvent("quickfilter-click", {
          type: "GDC",
          checked: t.checked ? 1 : 0
        })
      } else if (["fmList", "toList", "recList"].includes(t.key)) {
        var o, l = this.data.filter[t.key].findIndex((function(e) {
            return e.name == t.name
          })),
          h = this.getFilterListItem(t.key),
          f = h.idx,
          u = h.item,
          d = t.checked ? u.num + 1 : u.num - 1;
        this.setData((e(o = {}, "filterList[" + f + "].num", d), e(o, "filter." + t.key + "[" + l + "].checked", t.checked), o));
        var m = {
          type: {
            fmList: "fromstation",
            toList: "tostation"
          } [t.key] || t.pointType,
          checked: t.checked ? 1 : 0
        };
        "preCashIn" == m.type && this._hasStuPreBook && (m.studentprebook = t.checked ? 1 : 0), n.pushEvent("quickfilter-click", m)
      }
      this.confirmFilter("topFilter")
    },
    selectType: function(e) {
      var t = e.currentTarget.dataset,
        i = t.index,
        r = t.key;
      this.setData({
        checkedIndex: i,
        scrollIntoView: r
      })
    },
    selectCondition: function(t) {
      var i, r = t.currentTarget.dataset,
        n = r.key,
        s = r.index,
        a = !this.data.filter[n][s].checked,
        c = this.getFilterListItem(n),
        o = c.idx,
        l = c.item,
        h = a ? l.num + 1 : l.num - 1;
      this.setData((e(i = {}, "filter." + n + "[" + s + "].checked", a), e(i, "filterList[" + o + "].num", h), i))
    },
    clean: function() {
      this.filterPop && this.filterPop.hide(), this.offObserver(), this.cleanFilterSort(), this.cleanFilter()
    },
    cleanFilterSort: function() {
      var e = this.data.filterSort.map((function(e, t) {
        return e.checked = 0 == t, e.index = 0, e
      }));
      this.setData({
        filterSort: e
      })
    },
    cleanFilter: function() {
      var e = this.data,
        t = e.filter,
        i = e.filterList;
      return i.forEach((function(e) {
        e.num = 0, t[e.key].forEach((function(e) {
          e.checked = !1
        }))
      })), this.setData({
        filterList: i,
        filter: t
      }), !1
    },
    getCheckedFilter: function() {
      var e = this,
        t = {};
      return this.data.filterList.forEach((function(i) {
        t[i.key] = e.getCheckedData(i.key, "name")
      })), t
    },
    updateFilter: function(e, t, i) {
      this.isEmptyObj(i) || e.forEach((function(e) {
        var r = i[e.key] || [],
          n = t[e.key] || [],
          s = 0;
        n.forEach((function(e) {
          e.checked = r.includes(e.name), e.checked && s++
        })), e.num = s
      }))
    },
    confirmFilter: function(e) {
      this.triggerEvent("filterTrainList", {
        from: e || ""
      }), this.filterPop && this.filterPop.hide(), this.offObserver()
    },
    setHxFilter: function(e, t, i) {
      var r = this,
        n = {
          recList: function() {
            var t = r.splitRecFilter(i).onlySeats;
            e.onlySeats = t
          },
          fmTime: function() {
            e.fmTimeList = i
          },
          arrTime: function() {
            e.arrTimeList = i
          },
          trainType: function() {
            e.trainType = i.reduce((function(e, t) {
              return e.concat(t)
            }), [])
          },
          fmList: function() {
            e.fmList = i
          },
          toList: function() {
            e.toList = i
          },
          seatTypes: function() {
            e.seatTypes = i
          }
        };
      n[t] && n[t]()
    },
    getCheckedData: function(e, t) {
      return this.data.filter[e].reduce((function(e, i) {
        return i.checked && e.push(i[t]), e
      }), [])
    },
    getFilterInfo: function() {
      var e = this,
        t = this.data,
        i = t.filter,
        r = t.filterList,
        n = {},
        s = 0,
        a = {
          fmList: "showName",
          toList: "showName",
          seatTypes: "name"
        },
        c = {};
      return r.forEach((function(t) {
        var r = t.key,
          o = e.getCheckedData(r, a[r] || "value");
        s += o.length, n[r] = "recList" != r && o.length == i[r].length ? [] : o, e.setHxFilter(c, r, o)
      })), this.setData({
        checkedNum: s
      }), this.data.checkedNum ? (n.hxFilter = c, n) : null
    },
    splitRecFilter: function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
        i = {
          onlySeats: !1,
          payByPoint: !1,
          collected: !1,
          preCashIn: !1,
          onlyDirect: !1
        },
        r = [];
      return e.forEach((function(e) {
        return void 0 !== i[e] ? void(i[e] = !0) : void r.push(e)
      })), t({}, i, {
        trainTag: r
      })
    },
    filterHandle: function(e) {
      var t = this,
        i = 0,
        n = [],
        s = [],
        a = [],
        c = null,
        o = !1,
        l = this.getFilterInfo();
      return l ? function() {
        c = l.hxFilter || null;
        var h = l.fmList,
          f = void 0 === h ? [] : h,
          u = l.toList,
          d = void 0 === u ? [] : u,
          m = l.fmTime,
          p = void 0 === m ? [] : m,
          v = l.trainType,
          y = void 0 === v ? [] : v,
          k = l.arrTime,
          g = void 0 === k ? [] : k,
          L = l.recList,
          T = void 0 === L ? [] : L,
          F = l.seatTypes,
          S = void 0 === F ? [] : F;
        y = y.reduce((function(e, t) {
          return e.concat(t)
        }), []);
        var D = t.splitRecFilter(T),
          C = D.onlySeats,
          b = D.trainTag,
          x = D.payByPoint,
          I = D.collected,
          P = D.preCashIn,
          N = D.onlyDirect;
        o = N;
        var O = t.data.filter.trainType;
        (f.length || d.length || g.length || p.length || O.some((function(e) {
          return e.checked
        })) || x || I || P || N || C || S.length || b.length) && (i = 1);
        for (var E = function(c, o) {
            var l = e[c];
            if (f.length && !f.includes(t.removeSpaces(l.fmcity))) return a.push(l), "continue";
            if (d.length && !d.includes(t.removeSpaces(l.tocity))) return a.push(l), "continue";
            if (p.length && !t.isFitTime(p, l.fmtimeps)) return a.push(l), "continue";
            if (g.length && !t.isFitTime(g, l.totimeps)) return a.push(l), "continue";
            if (y.length) {
              var h = l.trainno.match(/[A-Za-z]/),
                u = "other";
              if (h && !["L", "Y"].includes(h[0].toUpperCase()) && (u = h[0]), !y.includes(u)) return a.push(l), "continue"
            }
            if (b.length && l.SeatFlag && l.SeatFlag.length && !b.every((function(e) {
                return l.SeatFlag.includes(e)
              }))) return a.push(l), "continue";
            if ((C || S.length) && !(l.ticketstatus || []).some((function(e) {
                return C && S.length ? e.num > 0 && S.includes(e.cn) : C ? e.num > 0 : !S.length || S.includes(e.cn)
              }))) return a.push(l), "continue";
            if (x && "Y" != l.PayByPoint) return a.push(l), "continue";
            var m = r.collectService.isTrainCollected(l.depStationCode, l.arrStationCode, l.fmtime, l.totime, l.trainno, l.depDate);
            return I && !m || P && !l._showPreBookType ? (a.push(l), "continue") : void(i > 0 ? n.push(l) : s.push(l))
          }, w = 0, _ = e.length; _ > w; w++) E(w)
      }() : s = e, {
        _onlyDirect: o,
        _AllFilter: c,
        accurateMatchType: i,
        filterList: s,
        otherList: a,
        accurateList: n
      }
    },
    goFilterData: function(e, t) {
      this.data.listLen != e.length && this.setData({
        listLen: e.length
      });
      var i = this.data.filterSort.find((function(e) {
          return "fmtimeps" == e.name && e.checked
        })),
        r = i && 1 == i.index;
      if (!e.length) return "reset" == t && this.data.checkedNum && this.setData({
        checkedNum: 0
      }), {
        isDescFmtime: r,
        _onlyDirect: !1,
        accurateMatchType: 0,
        accurateMatchNum: 0,
        list: [],
        filterNum: 0,
        otherNum: 0,
        _AllFilter: null
      };
      var s = this.filterHandle(e),
        a = s._onlyDirect,
        c = s._AllFilter,
        o = s.accurateMatchType,
        l = s.filterList,
        h = s.otherList,
        f = s.accurateList;
      if ("init" != t || o > 0 || this._filtrateOrder) {
        var u = this.data.filterSort.filter((function(e) {
          return e.checked
        }))[0];
        this.sortList(f, u), this.sortList(l, u), o > 0 && this.sortList(h, u)
      }
      return (e.length > 4 || this.data.checkedNum) && "filter" != t && n.pushEvent("lby-filter-show"), {
        isDescFmtime: r,
        _onlyDirect: a,
        _AllFilter: c,
        accurateMatchType: o,
        accurateMatchNum: f.length,
        filterNum: l.length,
        otherNum: h.length,
        list: o > 0 ? f.concat(l).concat(h) : l
      }
    },
    isFitTime: function(e, t) {
      for (var i = !1, r = 0; r < e.length; r++)
        if (t >= e[r][0] && t <= e[r][1]) {
          i = !0;
          break
        } return i
    },
    sortList: function(e, t) {
      if (e.length) {
        var i = 0 == t.index,
          r = t.name;
        "fmtimeps" != r && e.sort((function(e, t) {
          return e.fmtimeps - t.fmtimeps
        })), e.sort((function(e, t) {
          return i ? e[r] - t[r] : t[r] - e[r]
        }))
      }
    },
    setObserver: function() {
      var e = this;
      try {
        this.filterObserver = this.createIntersectionObserver({
          observeAll: !0
        }), this.filterObserver && this.filterObserver.relativeTo(".czw", {
          bottom: 1
        }).observe(".detail-title", (function(t) {
          var i = t || {},
            r = i.intersectionRatio,
            n = void 0 === r ? 0 : r,
            s = i.dataset,
            a = (void 0 === s ? {} : s).index || 0;
          n > 0 && a != e.data.checkedIndex && e.setData({
            checkedIndex: a
          })
        }))
      } catch (e) {}
    },
    offObserver: function() {
      this.filterObserver && this.filterObserver.disconnect()
    }
  }
});