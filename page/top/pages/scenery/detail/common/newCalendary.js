var t = require("../../../../../../@babel/runtime/helpers/typeof"),
  e = "function" == typeof Symbol && "symbol" == t(Symbol.iterator) ? function(e) {
    return t(e)
  } : function(e) {
    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : t(e)
  };
module.exports = {
  closeCalendary: function() {
    this.setData({
      showCalendary: !1
    }), this.data.isMountCalendar && this.setData({
      isMountCalendar: !1
    })
  },
  toSelectDate: function(t) {
    var e = this.data,
      a = e.mountCalendarDate,
      n = (e.isMountCalendar, e.calendarType),
      r = e.ticketIndex,
      i = void 0 === r ? null : r,
      s = t.currentTarget.dataset,
      o = s.date,
      l = s.disable,
      d = s.desc;
    if (l && d && "" !== d && wx.showToast({
        title: "该日期" + d,
        icon: "none",
        duration: 2e3
      }), !l && o) {
      var h = {};
      "detailCalendar" !== n && ((h = a[o]).selectDate = o, h.date = o);
      var u = o.split("-"),
        c = (u[1], u[2], this.data.priceLabelList || []);
      "detailCalendar" === n ? this.setData({
        selectDate: o,
        priceLabelList: c
      }) : "sceneCalendar" === n ? this.selectComponent("#dateScenePop").resetCalendar(h) : "detailUnionCalendar" === n ? this.selectComponent("#unionSenePop").resetCalendar(h, i) : "pageCalendar" === n && this.calendarCallback(h), this.setData({
        showCalendary: !1
      })
    }
  },
  initCalendary: function(t) {
    var e = this,
      a = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
    this.initFestivals();
    var n = this.data.monthCount,
      r = void 0 === n ? 4 : n,
      i = JSON.parse(JSON.stringify(this.data.calendarParam)),
      s = (this.format(new Date, "yyyy-MM-dd"), this.parseDate(t));
    i.today = this.initializationDate(new Date), i.startDate = this.format(this.setDateToOne(this.initializationDate(s))), s.setMonth(s.getMonth() + r), i.endDate = this.format(s), this.setData({
      calendarParam: i
    }, (function() {
      e.buildDate(t, a)
    }))
  },
  buildDate: function(t, e) {
    var a = this.data.calendarParam,
      n = "",
      r = [],
      i = "detailCalendar" === this.data.calendarType ? 1 : 3;
    this.setData({
      "calendarParam.dateGrow": i
    }), n = n || this.parseDate(a.startDate);
    var s = this.createDateArr(n, t, e) || [];
    r = this.extendArrWithOutSame(r, s), a.dateGrow = i, this.setData({
      dates: r,
      hasBuildDate: n,
      calendarParam: a
    })
  },
  createDateArr: function(t, a, n) {
    "object" !== (void 0 === t ? "undefined" : e(t)) && (t = this.parseDate(t));
    var r = this.format(t),
      i = this.parseDate(r);
    i = this.setDateToEnd(i.setMonth(i.getMonth() + this.data.calendarParam.dateGrow));
    for (var s = []; i >= t;) s.push(this.createMonthArr(t, a, n));
    return s
  },
  extendArrWithOutSame: function(t, e) {
    t = [].concat(t), e = [].concat(e);
    for (var a = [], n = 0; n < e.length; n++) a.push(e[n].headDate);
    for (n = 0; n < t.length; n++) {
      var r = a.indexOf(t[n].headDate); - 1 !== r && (t[n] = e[r], e[r] = null)
    }
    for (n = 0; n < e.length; n++) e[n] && t.push(e[n]);
    return t
  },
  createMonthArr: function(t, e, a) {
    for (var n = this.data.calendarParam, r = t.getMonth(), i = t.getFullYear(), s = [], o = t.getDay(), l = []; o > 0;) l.push(""), o--;
    for (; t.getMonth() === r;) {
      var d = {};
      0 !== l.length && l.length % 7 == 0 && (s.push(l), l = []);
      var h = 1 === a && (this.getRecentDay(t) || this.getTomorrow(t) || this.getDayAfterTomorrow(t)) || t.getDate(),
        u = t.getTime();
      d.topTxt = this.isHoliday(t) ? "休" : "", d.txt = h, d.festival = "", d.isWeekday = !1, d.date = this.format(t), d.bottomTxt = "", d.times = u, d.price = "", d.disable = !1, d.dateId = "date" + d.date.replace(/-/g, ""), ((e ? this.parseDate(e).getTime() : n.today.getTime()) > u || u > this.parseDate(n.endDate).getTime()) && (d.disable = !0);
      var c = this.getFestival(t);
      c && (d.isWeekday = !0, d.festival = c, d.txt = c), (6 == t.getDay() || 0 == t.getDay()) && (d.isWeekday = !0), (isNaN(d.txt) || d.festival) && (d.small = !0), l.push(d), t.setDate(t.getDate() + 1)
    }
    if (l.length) {
      for (var g = l.length; 7 > g; g++) l.push("");
      s.push(l), l = null
    }
    return {
      month: s,
      headDate: i + "年" + (r + 1) + "月",
      headId: "id" + t.getFullYear() + (t.getMonth() + 1 > 9 ? t.getMonth() + 1 : "0" + (t.getMonth() + 1))
    }
  },
  parseDate: function(t) {
    return new Date(Date.parse(t.replace(/-/g, "/")))
  },
  format: function(t) {
    var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "yyyy-MM-dd";
    "string" == typeof t && (t = this.parseDate(t));
    var a = {
        "M+": t.getMonth() + 1,
        "d+": t.getDate(),
        "h+": t.getHours(),
        "m+": t.getMinutes(),
        "s+": t.getSeconds(),
        "q+": Math.floor((t.getMonth() + 3) / 3),
        S: t.getMilliseconds()
      },
      n = [
        ["日", "一", "二", "三", "四", "五", "六"],
        ["周日", "周一", "周二", "周三", "周四", "周五", "周六"],
        ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"]
      ];
    for (var r in /(y+)/.test(e) && (e = e.replace(RegExp.$1, (t.getFullYear() + "").substr(4 - RegExp.$1.length))), /(w+)/.test(e) && (e = e.replace(RegExp.$1, n[RegExp.$1.length - 1][t.getDay()])), a) new RegExp("(" + r + ")").test(e) && (e = e.replace(RegExp.$1, 1 == RegExp.$1.length ? a[r] : ("00" + a[r]).substr(("" + a[r]).length)));
    return e
  },
  setDateToOne: function(t) {
    return (t = new Date(t)).setDate(1), t
  },
  setDateToEnd: function(t) {
    return (t = new Date(t)).setDate(1), t.setMonth(t.getMonth() + 1), new Date(t.getTime() - 864e5)
  },
  getRecentDay: function(t) {
    return t.getTime() === this.data.calendarParam.today.getTime() ? "今天" : void 0
  },
  getTomorrow: function(t) {
    var e = new Date;
    return t.toLocaleDateString() === new Date(e.getTime() + 864e5).toLocaleDateString() ? "明天" : void 0
  },
  getDayAfterTomorrow: function(t) {
    var e = new Date;
    return t.toLocaleDateString() === new Date(e.getTime() + 1728e5).toLocaleDateString() ? "后天" : void 0
  },
  getFestival: function(t) {
    var e = this.format(t, "yyyy-MM-dd"),
      a = t.getFullYear(),
      n = t.getMonth() + 1,
      r = t.getDate();
    return 2025 === a && 1 === n && 28 === r ? "除夕" : 2025 === a && 1 === n && 29 === r ? "春节" : 1 === n && 1 === r ? "元旦" : 2 === n && 14 === r ? "情人节" : 5 === n && 1 === r ? "五一" : 6 === n && 1 === r ? "儿童节" : 10 === n && 1 === r ? "国庆" : 12 === n && 25 === r ? "圣诞" : this.data.festivals[e] || ""
  },
  isHoliday: function(t) {
    var e = this.format(t, "yyyy-MM-dd");
    return this.data.holidays.includes(e)
  },
  initializationDate: function(t) {
    return t.setHours(0), t.setMinutes(0), t.setSeconds(0), t.setMilliseconds(0), t
  },
  initFestivals: function() {
    this.setData({
      festivals: {},
      holidays: []
    })
  }
};