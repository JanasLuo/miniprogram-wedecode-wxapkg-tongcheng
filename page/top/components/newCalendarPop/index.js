function e(e) {
  if (Array.isArray(e)) {
    for (var t = 0, a = Array(e.length); t < e.length; t++) a[t] = e[t];
    return a
  }
  return Array.from(e)
}
require("../../../../@babel/runtime/helpers/Arrayincludes");
var t = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var a = arguments[t];
      for (var n in a) Object.prototype.hasOwnProperty.call(a, n) && (e[n] = a[n])
    }
    return e
  },
  a = function(e, t) {
    if (Array.isArray(e)) return e;
    if (Symbol.iterator in Object(e)) return function(e, t) {
      var a = [],
        n = !0,
        r = !1,
        i = void 0;
      try {
        for (var o, s = e[Symbol.iterator](); !(n = (o = s.next()).done) && (a.push(o.value), !t || a.length !== t); n = !0);
      } catch (e) {
        r = !0, i = e
      } finally {
        try {
          !n && s.return && s.return()
        } finally {
          if (r) throw i
        }
      }
      return a
    }(e, t);
    throw new TypeError("Invalid attempt to destructure non-iterable instance")
  },
  n = require("../../utils/proxy").$Component,
  r = require("../../utils/util"),
  i = 864e5,
  o = 7;
n({
  behaviors: [],
  properties: {
    bookDays: {
      type: Array,
      value: []
    },
    holidayDesc: {
      type: Object,
      value: {}
    },
    type: {
      type: Number,
      value: 0
    },
    dateSelected: {
      type: String,
      value: ""
    },
    dateBeginEndSelected: {
      type: Array,
      value: []
    },
    calendarDes: {
      type: Object,
      value: {}
    },
    fromType: {
      type: String,
      value: ""
    },
    sceneProps: {
      type: Object,
      value: {}
    },
    isMain: {
      type: Boolean,
      value: !1
    },
    countryId: {
      type: Number,
      value: 1
    },
    multipleMax: {
      type: Number,
      value: 0
    }
  },
  data: {
    hasYuYueQiang: !1,
    hasUncertain: !1,
    calendarData: [],
    months: [],
    currentMonth: "",
    scrollHeight: 400,
    scrollIntoView: "",
    startEndDateSelected: [],
    selectedDateObj: {}
  },
  lifetimes: {
    attached: function() {
      this.initComponent()
    },
    detached: function() {
      this.cleanupObservers()
    }
  },
  observers: {
    dateBeginEndSelected: function(e, t) {
      e.length > 1 && this.setData({
        startEndDateSelected: e
      })
    }
  },
  methods: {
    initComponent: function() {
      this.processCalendarData(), this.calcScrollHeight(), this.initScrollMounthObserver(), this.initScrollPosition()
    },
    initScrollPosition: function() {
      var e = this.data,
        t = e.dateSelected,
        n = e.calendarData,
        r = e.months;
      if (n.length && r.length) {
        var i = this.findYearMonthIndex(n, t),
          o = a(i, 2),
          s = o[0],
          l = o[1];
        if (!t || -1 === l) return this.setData({
          currentMonth: r[0]
        });
        var c = this.findItemByDateRobust(n, t),
          u = {
            currentMonth: s,
            scrollIntoView: "monthModuleView" + l
          };
        c && (u.selectedDateObj = c), this.setData(u)
      }
    },
    processCalendarData: function() {
      var e = this.data,
        t = e.bookDays,
        a = e.type,
        n = this.getValidDateRange(t, a),
        r = this.generateMonthMap(n);
      this.setData({
        hasYuYueQiang: 1 === a && t.some((function(e) {
          return 1 === e.precastType
        })),
        hasUncertain: 1 === a && t.some((function(e) {
          return 1001 === e.uncertainTravelDay || 1002 === e.uncertainTravelDay
        })),
        calendarData: this.buildCalendarStructure(r),
        months: this.extractMonthHeaders(r)
      }), console.log("calendarData", this.data.calendarData)
    },
    getValidDateRange: function(e, t) {
      var a = this.getFirstDate(e, t),
        n = this.getLastDate(e, t),
        r = this.getStartDate(a),
        i = this.calculateEndDate(r, n);
      return this.generateFullDateRange(r, i)
    },
    getFirstDate: function(e, t) {
      return 0 === t ? e[0] : e[0].buildDate
    },
    getLastDate: function(e, t) {
      return 0 === t ? e[e.length - 1] : e[e.length - 1].buildDate
    },
    getStartDate: function(e) {
      var t = new Date(e);
      if (1 === t.getDate()) return t;
      var a = new Date(t);
      return a.setDate(t.getDate() - t.getDay()), a.getMonth() === t.getMonth() ? a : new Date(t.getFullYear(), t.getMonth(), 1)
    },
    getEndDate: function(e) {
      var t = new Date(e);
      t.setHours(23, 59, 59);
      var a = new Date(t);
      if (a.setDate(t.getDate() + 1), a.getMonth() !== t.getMonth()) return new Date(t);
      var n = new Date(t);
      return n.setDate(t.getDate() + (6 - t.getDay())), n.getMonth() === t.getMonth() ? n : new Date(t.getFullYear(), t.getMonth() + 1, 0)
    },
    calculateEndDate: function(e, t) {
      var a = new Date(new Date(e).setMonth(e.getMonth() + 2, 0));
      return new Date(Math.max(this.getEndDate(t).getTime(), this.getEndDate(a).getTime()))
    },
    generateFullDateRange: function(e, t) {
      for (var a = [], n = new Date(e); t >= n;) a.push(new wx.tcDate(n).format("YYYY-MM-DD")), n = new Date(n.getTime() + i);
      return a
    },
    generateMonthMap: function(e) {
      return e.reduce((function(e, t) {
        var a = t.slice(0, 7);
        return e[a] = (e[a] || []).concat(t), e
      }), {})
    },
    buildCalendarStructure: function(e) {
      var t = this;
      return Object.keys(e).map((function(n) {
        var r = e[n].map((function(e) {
            return t.createDateObject(e)
          })),
          i = n.split("-"),
          o = a(i, 2),
          s = o[0],
          l = o[1];
        return {
          header: s + "年" + parseInt(l) + "月",
          yearMonthStr: s + "-" + l,
          weeks: t.buildWeeksStructure(r)
        }
      }))
    },
    buildWeeksStructure: function(t) {
      var a = [],
        n = [];
      if (t.length > 0 && 0 !== t[0].weekday) {
        var r, i = t[0].weekday;
        (r = n).push.apply(r, e(Array(i).fill({
          date: "",
          day: 0,
          weekday: -1,
          isBook: !1
        })))
      }
      var o = !0,
        s = !1,
        l = void 0;
      try {
        for (var c, u = t[Symbol.iterator](); !(o = (c = u.next()).done); o = !0) {
          var h = c.value;
          0 === h.weekday && n.length > 0 && (this.completeWeek(n), a.push(n), n = []), n.push(h)
        }
      } catch (e) {
        s = !0, l = e
      } finally {
        try {
          !o && u.return && u.return()
        } finally {
          if (s) throw l
        }
      }
      return n.length > 0 && (this.completeWeek(n), a.push(n)), a
    },
    createDateObject: function(e) {
      var a = new Date(e),
        n = this.data.dateBeginEndSelected,
        r = void 0 === n ? [] : n,
        i = r[0] || "",
        o = r[1] || "",
        s = !1;
      return i && o && a.getTime() < new Date(o).getTime() && a.getTime() > new Date(i).getTime() && (s = !0), t({
        date: e,
        day: a.getDate(),
        weekday: a.getDay(),
        isBook: this.checkBookStatus(e),
        isWeekend: [0, 6].includes(a.getDay()),
        dayTag: 1 === this.data.countryId ? this.generateDayTag(a) : "",
        holiday: this.data.holidayDesc[e] || "",
        isBeginDate: e === i,
        isEndDate: e === o,
        isBeginEndBetween: s
      }, this.getAdditionalTicketData(e))
    },
    checkBookStatus: function(e) {
      var t = this.data,
        a = t.bookDays;
      return 0 === t.type ? a.includes(e) : a.some((function(t) {
        return t.buildDate === e
      }))
    },
    generateDayTag: function(e) {
      var t = this,
        a = new Date,
        n = new Date(Date.UTC(a.getUTCFullYear(), a.getUTCMonth(), a.getUTCDate())),
        r = new Date(Date.UTC(e.getUTCFullYear(), e.getUTCMonth(), e.getUTCDate())),
        o = [{
          days: 0,
          label: "今天"
        }, {
          days: 1,
          label: "明天"
        }, {
          days: 2,
          label: "后天"
        }].find((function(e) {
          var a = new Date(n.getTime() + e.days * i);
          return t.getUTCDateStr(r) === t.getUTCDateStr(a)
        }));
      return o ? o.label : ""
    },
    getAdditionalTicketData: function(e) {
      if (1 !== this.data.type) return {};
      var t = this.data.bookDays.find((function(t) {
        return t.buildDate === e
      })) || {};
      return {
        price: t.price,
        precastType: t.precastType || 0,
        stockDesc: t.priceStockDescShow || 0,
        disabled: !!t.disabled,
        disabledDesc: t.disabledDesc || "",
        standByTicket: t.standByTicket || 0,
        allStandByDay: t.allStandByDay || 0,
        lowestPriceMark: t.lowestPriceMark || 0,
        uncertainTravelDay: t.uncertainTravelDay || 0
      }
    },
    extractMonthHeaders: function(e) {
      return Object.keys(e).map((function(e) {
        return parseInt(e.split("-")[1], 10)
      }))
    },
    completeWeek: function(e) {
      for (; e.length < o;) e.push({
        date: "",
        day: 0,
        weekday: -1,
        isBook: !1
      });
      return e
    },
    handleSelectDate: function(t) {
      var a = t.currentTarget.dataset,
        n = a.day,
        i = a.didx,
        o = a.widx,
        s = a.index;
      if (n.isBook) {
        var l = this.data,
          c = l.dateBeginEndSelected,
          u = l.startEndDateSelected,
          h = l.multipleMax,
          d = l.calendarData;
        if (c.length > 1) {
          if (1 !== u.length) u = [n.date], d[s] && d[s].weeks && d[s].weeks[o] && d[s].weeks[o][i] && (d.forEach((function(e) {
            e.weeks.forEach((function(e) {
              e.forEach((function(e) {
                e.isBeginDate = !1, e.isEndDate = !1, e.isBeginEndBetween = !1
              }))
            }))
          })), d[s].weeks[o][i].isBeginDate = !0);
          else if (n.date === u[0]) u = [];
          else {
            var g = [].concat(e(u || []), [n.date]);
            if (0 !== h && r.diffDays(g[1], g[0]) > h) return void wx.showToast({
              title: "连选不可超过" + h + "天",
              icon: "none"
            });
            u = g.sort((function(e, t) {
              return +e.replace(/-/g, "") - +t.replace(/-/g, "")
            })), this.triggerEvent("closeCalendarPop"), this.triggerEvent("setCalendarSelectDate", u)
          }
          return void this.setData({
            startEndDateSelected: u,
            calendarData: d
          })
        }
        this.setData({
          selectedDateObj: n
        }), this.triggerEvent("closeCalendarPop"), this.triggerEvent("setCalendarSelectDate", n.date)
      }
    },
    handleMonthTab: function(e) {
      var t = e.currentTarget.dataset,
        a = t.index,
        n = t.month;
      this.setData({
        currentMonth: n,
        scrollIntoView: "monthModuleView" + a
      })
    },
    closeCalendarPop: function() {
      this.triggerEvent("closeCalendarPop")
    },
    getUTCDateStr: function(e) {
      return e.getUTCFullYear() + "-" + String(e.getUTCMonth() + 1).padStart(2, "0") + "-" + String(e.getUTCDate()).padStart(2, "0")
    },
    calcScrollHeight: function() {
      var e = this,
        t = wx.createSelectorQuery().in(this);
      t.select(".newCalendarContainerBox").boundingClientRect(), t.select(".newCalendarHeaderBox").boundingClientRect(), t.select(".newCalendarYuYueQiangBox").boundingClientRect(), t.select(".newCalendarMonthListBox").boundingClientRect(), t.select(".newCalendarWeekListBox").boundingClientRect(), t.exec((function(t) {
        var n = a(t, 5),
          r = n[0],
          i = n[1],
          o = n[2],
          s = n[3],
          l = n[4],
          c = i.height + l.height;
        o && o.height && (c += o.height), s && s.height && (c += s.height), e.setData({
          scrollHeight: r.height - c
        })
      }))
    },
    findYearMonthIndex: function(e, t) {
      var n = t.match(/^(\d{4})-(\d{1,2})/);
      if (!n) return [-1, -1];
      var r = a(n, 3),
        i = r[1],
        o = r[2].padStart(2, "0"),
        s = i + "-" + o;
      return [parseInt(o, 10), e.findIndex((function(e) {
        return e.yearMonthStr === s
      }))]
    },
    initScrollMounthObserver: function() {
      var e = this;
      this.resetMonthIntersectionRatio();
      var t = this.createIntersectionObserver({
        thresholds: [0, .5, 1],
        observeAll: !0
      });
      t.relativeTo(".newCalendarContainer").observe(".month-module", (function(t) {
        var a = parseInt(t.dataset.index);
        e.mounthIntersectionRatioArr[a] = t.intersectionRatio, e.monthChangeLoading || e.setActiveMonthTabIndex()
      })), this.observer = t
    },
    resetMonthIntersectionRatio: function() {
      var e = this,
        t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0;
      this.mounthIntersectionRatioArr = [], t >= 0 && (this.mounthIntersectionRatioArr[t] = 1), this.monthChangeLoading = !0, this.monthChangeLoadingTimeout && clearTimeout(this.monthChangeLoadingTimeout), this.monthChangeLoadingTimeout = setTimeout((function() {
        e.monthChangeLoading = !1
      }), 1e3)
    },
    getSelectMonthIndex: function() {
      var e = this.data,
        t = e.months,
        a = e.dateSelected;
      return a && t && t.length ? t.findIndex((function(e) {
        return e === parseInt(a.substring(5, 7))
      })) : 0
    },
    setActiveMonthTabIndex: function() {
      var e = 0,
        t = 0;
      this.mounthIntersectionRatioArr.forEach((function(a, n) {
        a > t && (t = a, e = n)
      })), this.setData({
        currentMonth: this.data.months[e]
      })
    },
    cleanupObservers: function() {
      this.observer && this.observer.disconnect(), this.observer = null
    },
    findItemByDateRobust: function(e, t) {
      if (!Array.isArray(e) || !t) return null;
      var a = !0,
        n = !1,
        r = void 0;
      try {
        for (var i, o = e[Symbol.iterator](); !(a = (i = o.next()).done); a = !0) {
          var s = i.value;
          if (s && Array.isArray(s.weeks)) {
            var l = !0,
              c = !1,
              u = void 0;
            try {
              for (var h, d = s.weeks[Symbol.iterator](); !(l = (h = d.next()).done); l = !0) {
                var g = h.value;
                if (Array.isArray(g)) {
                  var D = !0,
                    f = !1,
                    y = void 0;
                  try {
                    for (var v, p = g[Symbol.iterator](); !(D = (v = p.next()).done); D = !0) {
                      var b = v.value;
                      if (b && b.date === t) return b
                    }
                  } catch (e) {
                    f = !0, y = e
                  } finally {
                    try {
                      !D && p.return && p.return()
                    } finally {
                      if (f) throw y
                    }
                  }
                }
              }
            } catch (e) {
              c = !0, u = e
            } finally {
              try {
                !l && d.return && d.return()
              } finally {
                if (c) throw u
              }
            }
          }
        }
      } catch (e) {
        n = !0, r = e
      } finally {
        try {
          !a && o.return && o.return()
        } finally {
          if (n) throw r
        }
      }
      return null
    }
  }
});