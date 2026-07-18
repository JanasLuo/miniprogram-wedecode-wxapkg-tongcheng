function t(t) {
  return (0, s.default)(t).format("YYYY-MM-DD")
}

function e(t, e) {
  return (0, s.default)(t).isSame((0, s.default)(e), "day")
}

function a(t, e) {
  return (0, s.default)(t).isBefore((0, s.default)(e), "day")
}

function n(t, e) {
  return (0, s.default)().year(t).month(e).endOf("month").date()
}

function i(t, e) {
  return (0, s.default)().year(t).month(e).startOf("month").day()
}
var r, o = require("../../util/dayjs"),
  s = (r = o) && r.__esModule ? r : {
    default: r
  },
  l = require("../../util/wrapConfig");
Component((0, l.wrapComponentConfig)({
  properties: {
    show: {
      type: Boolean,
      value: !1
    },
    type: {
      type: String,
      value: "single"
    },
    title: {
      type: String,
      value: "选择日期"
    },
    minDate: {
      type: Number,
      value: 0
    },
    maxDate: {
      type: Number,
      value: 0
    },
    defaultDate: {
      type: null,
      value: null
    },
    activeTopText: {
      type: Object,
      value: {
        start: "出发",
        end: "返回"
      }
    },
    showConfirm: {
      type: Boolean,
      value: !1
    },
    color: {
      type: String,
      value: "#06C584"
    },
    dayHeight: {
      type: Number,
      value: 60
    }
  },
  data: {
    weekdays: ["日", "一", "二", "三", "四", "五", "六"],
    months: [],
    selectedStart: "",
    selectedEnd: "",
    currentMonthTitle: "",
    _timer: 0,
    colorLight: "rgba(6, 197, 132, 0.1)",
    popAnimation: null,
    maskAnimation: null,
    animating: !1
  },
  observers: {
    color: function(t) {
      if (t) {
        var e = t.replace("#", ""),
          a = parseInt(e.substring(0, 2), 16),
          n = parseInt(e.substring(2, 4), 16),
          i = parseInt(e.substring(4, 6), 16);
        this.setData({
          colorLight: "rgba(" + a + ", " + n + ", " + i + ", 0.1)"
        })
      }
    },
    show: function(t) {
      t ? (this.showPop(), this.onOpen()) : this.hidePop()
    }
  },
  lifetimes: {
    attached: function() {}
  },
  methods: {
    showPop: function() {
      var t = this;
      setTimeout((function() {
        var e = wx.createAnimation({
            duration: 300,
            timingFunction: "ease"
          }),
          a = wx.createAnimation({
            duration: 300,
            timingFunction: "ease"
          });
        e.opacity(1).step(), a.translateY(0).step(), t.setData({
          animating: !0,
          maskAnimation: e.export(),
          popAnimation: a.export()
        })
      }), 0)
    },
    hidePop: function() {
      var t = this,
        e = wx.createAnimation({
          duration: 300,
          timingFunction: "ease"
        }),
        a = wx.createAnimation({
          duration: 300,
          timingFunction: "ease"
        });
      e.opacity(0).step(), a.translateY("100%").step(), this.setData({
        maskAnimation: e.export(),
        popAnimation: a.export()
      }), setTimeout((function() {
        t.setData({
          animating: !1
        })
      }), 300)
    },
    buildMonths: function() {
      for (var r = (0, s.default)(), o = this.data.minDate ? (0, s.default)(this.data.minDate) : r, l = this.data.maxDate ? (0, s.default)(this.data.maxDate) : r.add(6, "month"), d = [], u = (0, s.default)(o).startOf("month"); u <= (0, s.default)(l) || u.year() === (0, s.default)(l).year() && u.month() === (0, s.default)(l).month();) {
        for (var c = u.year(), h = u.month(), f = n(c, h), m = i(c, h), p = [], y = 0; m > y; y++) p.push({
          day: "",
          dateStr: "",
          empty: !0
        });
        for (var v = 1; f >= v; v++) {
          var g = (0, s.default)().year(c).month(h).date(v),
            D = t(g),
            b = a(g, o) && !e(g, o),
            T = 0 === g.day() || 6 === g.day();
          p.push({
            day: v,
            dateStr: D,
            empty: !1,
            disabled: b,
            isToday: e(g, r),
            isWeekend: T
          })
        }
        if (d.push({
            title: c + "年" + (h + 1) + "月",
            year: c,
            month: h,
            days: p
          }), (u = (0, s.default)().year(c).month(h + 1).startOf("month")).year() > (0, s.default)(l).year() || u.year() === (0, s.default)(l).year() && u.month() > (0, s.default)(l).month()) break
      }
      this.setData({
        months: d,
        currentMonthTitle: d.length ? d[0].title : ""
      })
    },
    initSelection: function() {
      var e = this.data,
        a = e.type,
        n = e.defaultDate;
      if (n)
        if ("range" === a && Array.isArray(n)) {
          var i = n[0] ? t(n[0]) : "",
            r = n[1] ? t(n[1]) : "";
          i && r && i === r ? this.setData({
            selectedStart: i,
            selectedEnd: ""
          }) : this.setData({
            selectedStart: i,
            selectedEnd: r
          })
        } else "single" === a && "number" == typeof n && this.setData({
          selectedStart: t(n),
          selectedEnd: ""
        })
    },
    onOpen: function() {
      var t = this;
      this.buildMonths(), this.initSelection(), setTimeout((function() {
        t.calcCurrentMonth()
      }), 300)
    },
    onScroll: function() {
      var t = this;
      this._scrollTimer || (this._scrollTimer = setTimeout((function() {
        t._scrollTimer = null, t.calcCurrentMonth()
      }), 100))
    },
    calcCurrentMonth: function() {
      var t = this;
      this.createSelectorQuery().selectAll(".cal-month").boundingClientRect().select(".cal-body").boundingClientRect().exec((function(e) {
        if (e && e[0] && e[1]) {
          for (var a = e[0], n = e[1].top, i = t.data.months, r = a.length - 1; r >= 0; r--)
            if (a[r].top <= n + 10) return void(i[r] && t.data.currentMonthTitle !== i[r].title && t.setData({
              currentMonthTitle: i[r].title
            }));
          i[0] && t.data.currentMonthTitle !== i[0].title && t.setData({
            currentMonthTitle: i[0].title
          })
        }
      }))
    },
    onClose: function() {
      this.triggerEvent("update", {
        show: !1
      })
    },
    preventBubble: function() {},
    onDayTap: function(t) {
      var e = this,
        a = t.currentTarget.dataset,
        n = a.datestr;
      if (!a.disabled && n) {
        var i = this.data,
          r = i.type,
          o = i.selectedStart,
          s = i.selectedEnd;
        if ("single" === r) return this.setData({
          selectedStart: n,
          selectedEnd: ""
        }), void this.doConfirm(n);
        if (!o || s) return void this.setData({
          selectedStart: n,
          selectedEnd: ""
        });
        if (o > n) return void this.setData({
          selectedStart: n,
          selectedEnd: ""
        });
        if (n !== o && (this.setData({
            selectedEnd: n
          }), !this.data.showConfirm)) {
          var l = setTimeout((function() {
            e.doConfirm([e.data.selectedStart, e.data.selectedEnd]), clearTimeout(l)
          }), 800);
          this.setData({
            _timer: l
          })
        }
      }
    },
    onConfirmTap: function() {
      var t = this.data,
        e = t.type,
        a = t.selectedStart,
        n = t.selectedEnd;
      "single" === e ? a && this.doConfirm(a) : a && n && this.doConfirm([a, n])
    },
    doConfirm: function(t) {
      this.triggerEvent("confirm", {
        date: t
      }), this.triggerEvent("update", {
        show: !1
      })
    },
    getDayClass: function(t, e, a, n, i) {
      var r = "cal-day";
      return e && (r += " cal-day--disabled"), a && (r += " cal-day--start"), n && (r += " cal-day--end"), i && (r += " cal-day--middle"), r
    }
  }
}));