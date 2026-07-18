require("../../../../../../../../../../@babel/runtime/helpers/Objectvalues");
var t = require("../../../../../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function e(t) {
  return function() {
    var e = t.apply(this, arguments);
    return new Promise((function(t, a) {
      return function r(o, i) {
        try {
          var n = e[o](i),
            l = n.value
        } catch (t) {
          return void a(t)
        }
        return n.done ? void t(l) : Promise.resolve(l).then((function(t) {
          r("next", t)
        }), (function(t) {
          r("throw", t)
        }))
      }("next")
    }))
  }
}
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var a, r = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var a = arguments[e];
      for (var r in a) Object.prototype.hasOwnProperty.call(a, r) && (t[r] = a[r])
    }
    return t
  },
  o = require("../../../../../../../../utils/util"),
  i = (a = o) && a.__esModule ? a : {
    default: a
  },
  n = require("../../../../../../../../track/eventTrack");
exports.default = {
  showCheckInOutDatePicker: function() {
    var t = this.data,
      e = t.bookDayInfo,
      a = t.hotHotelData,
      r = t.countryId,
      o = a || {},
      i = o.beginDate,
      n = o.endDate;
    this.setData({
      showHotelCalendarPop: !0,
      newCalendarType: 0,
      holidayDesc: e.holidayDesc || {},
      dateBeginEndSelected: [i, n],
      multipleMax: 1 !== r && null !== r ? 30 : 0,
      bookDays: this.generateDateList(6)
    })
  },
  generateDateList: function(t) {
    for (var e = i.default.formatDate(new Date), a = i.default.addMonth(e, t), r = [], o = e; i.default.diffDays(a, o) > 0;) r.push(i.default.formatDate(o)), o = i.default.addDate(o, 1);
    return r
  },
  closeHotelCalendarPop: function() {
    this.setData({
      showHotelCalendarPop: !1
    })
  },
  hotelSetCalendarSelectDate: function(a) {
    var r = this,
      o = this.data,
      l = o.dateBeginEndSelected;
    if (o.hotHotelData, l && l.length > 1 && a.detail && a.detail.length > 1) {
      var s = a.detail;
      if (s[0] === l[0] && s[1] === l[1]) return;
      var c = s[0],
        h = s[1],
        u = i.default.diffDays(h, c);
      return this.setData({
        "hotHotelData.isSelectFilter": !0,
        "hotHotelData.beginDate": c,
        "hotHotelData.endDate": h,
        "hotHotelData.showCheckInDate": i.default.formatDate(c, "MM月dd日"),
        "hotHotelData.showCheckOutDate": i.default.formatDate(h, "MM月dd日"),
        "hotHotelData.checkInDays": u,
        dateBeginEndSelected: null,
        "hotHotelData.loading": !0
      }, e(t().mark((function e() {
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.next = 2, r.getFilterHotelList();
            case 2:
              r.setData({
                "hotHotelData.loading": !1
              });
            case 3:
            case "end":
              return t.stop()
          }
        }), e, r)
      })))), void n.EventTrack.track("100556", {
        "入住间夜数": u
      })
    }
  },
  getFilterHotelList: function() {
    var a = this;
    return e(t().mark((function e() {
      var r, o, i, n, l, s, c, h, u;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return r = a.data.hotHotelData, i = (o = r || {}).beginDate, n = o.endDate, l = o.selectFilter, s = o.traceToken, c = o.lowPrice, h = o.highPrice, u = "", l && Object.values(l).forEach((function(t) {
              t.length && t.forEach((function(t) {
                u += (u ? "," : "") + t.typeId + "_" + t.filterId + "_" + t.name
              }))
            })), t.next = 6, a.fetchHotHotelData("29909", {
              beginDate: i,
              endDate: n,
              filterList: u,
              traceToken: s,
              lowPrice: c,
              highPrice: h
            });
          case 6:
            a.renderAllPriceList(a.cacheFetchPriceList);
          case 7:
          case "end":
            return t.stop()
        }
      }), e, a)
    })))()
  },
  openHotelSortFilter: function() {
    var t = this.data.hotHotelData || {},
      e = t.filterInfo,
      a = t.selectFilter,
      r = this.selectComponent("#hotel-sort-filter-list-popup"),
      o = a && a.sortFilter && a.sortFilter.length && a.sortFilter[0] && a.sortFilter[0];
    r.open({
      title: "排序方式",
      list: e && e.sortFilter || [],
      value: o.filterId,
      formatter: {
        label: "name",
        value: "filterId"
      }
    })
  },
  hotelSortFilterSelect: function(a) {
    var o = this;
    if (a.detail && a.detail.item) {
      var i = (this.data.hotHotelData || {}).selectFilter,
        l = a.detail.item,
        s = r({}, i, {
          sortFilter: [l]
        });
      this.setData({
        "hotHotelData.isSelectFilter": this.getIsSelectFilter(s),
        "hotHotelData.selectFilter": s,
        "hotHotelData.loading": !0
      }, e(t().mark((function e() {
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.next = 2, o.getFilterHotelList();
            case 2:
              o.setData({
                "hotHotelData.loading": !1
              });
            case 3:
            case "end":
              return t.stop()
          }
        }), e, o)
      })))), n.EventTrack.track("100558", {
        "选中内容": l.name || ""
      })
    }
  },
  getIsSelectFilter: function(t) {
    var e = [];
    return Object.values(t).forEach((function(t) {
      t.length && (e = e.concat(t))
    })), e.length || t.lowPrice > 0 || t.highPrice < 1500
  },
  openHotelRegionFilter: function() {
    this.setData({
      showHotelRegionsFilterPop: !0
    })
  },
  regionsSelectedFn: function(a) {
    var r = this,
      o = this.data.hotHotelData || {},
      i = o.selectFilter,
      l = o.filterInfo,
      s = a.detail,
      c = i;
    c.regions = s ? [s] : [], this.setData({
      "hotHotelData.isSelectFilter": this.getIsSelectFilter(c),
      "hotHotelData.selectFilter": c,
      "hotHotelData.loading": !0,
      showHotelRegionsFilterPop: !1
    }, e(t().mark((function e() {
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return t.next = 2, r.getFilterHotelList();
          case 2:
            r.setData({
              "hotHotelData.loading": !1
            });
          case 3:
          case "end":
            return t.stop()
        }
      }), e, r)
    }))));
    var h = "";
    l && l.regions && s && l.regions.forEach((function(t) {
      t.subFilters && t.subFilters.length && t.subFilters.forEach((function(e) {
        e.filterId === s.filterId && (h = t.name)
      }))
    })), n.EventTrack.track("100560", {
      "类型": h,
      "选中内容": s && s.name
    })
  },
  closePopRegionsFilterFn: function() {
    this.setData({
      showHotelRegionsFilterPop: !1
    })
  },
  handleHotelPriceFilter: function() {
    this.setData({
      priceStarFilterPopVisible: !this.data.priceStarFilterPopVisible
    })
  },
  priceStarFilterSelect: function(a) {
    var o = this,
      i = a.detail,
      l = i.selectedStars,
      s = void 0 === l ? [] : l,
      c = i.minValue,
      h = i.maxValue,
      u = (this.data.hotHotelData || {}).selectFilter,
      d = r({}, u, {
        priceStars: s,
        lowPrice: c,
        highPrice: h
      });
    this.setData({
      "hotHotelData.isSelectFilter": this.getIsSelectFilter(d),
      "hotHotelData.selectFilter": d,
      "hotHotelData.lowPrice": c,
      "hotHotelData.highPrice": h,
      "hotHotelData.loading": !0,
      priceStarFilterPopVisible: !1
    }, e(t().mark((function e() {
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return t.next = 2, o.getFilterHotelList();
          case 2:
            o.setData({
              "hotHotelData.loading": !1
            });
          case 3:
          case "end":
            return t.stop()
        }
      }), e, o)
    })))), n.EventTrack.track("100562", {
      "类型": (s && s.length ? "星级" : "") + (c > 0 || 1500 > h ? " 价格" : ""),
      "选中内容": s && s.map((function(t) {
        return t.name
      })).join(",") + " 价格" + c + "-" + h
    })
  },
  setHotelBeginEndDate: function(t, e) {
    return {
      "hotHotelData.beginDate": t,
      "hotHotelData.endDate": e,
      "hotHotelData.showCheckInDate": i.default.formatDate(t, "MM月dd日"),
      "hotHotelData.showCheckOutDate": i.default.formatDate(e, "MM月dd日"),
      "hotHotelData.checkInDays": i.default.diffDays(e, t)
    }
  }
};