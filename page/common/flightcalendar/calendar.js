var t = require("../../../@babel/runtime/helpers/interopRequireDefault").default,
  a = require("../../../@babel/runtime/helpers/objectSpread2"),
  e = require("../../home/index/store/index"),
  r = t(require("../modules/util")),
  i = require("../calendar/festivals.js"),
  s = getApp(),
  o = "../../../util/",
  n = require(o + "util.js"),
  l = require(o + "common.js"),
  d = (require(o + "api.js"), require(o + "userInfo.js"), {}),
  c = "",
  h = s.globalData.flight;
Page(a(a({
  festivals: a({
    "2025-01-28": "除夕",
    "2025-01-29": "春节",
    "2025-02-12": "元宵",
    "2025-04-04": "清明",
    "2025-05-31": "端午",
    "2025-08-29": "七夕",
    "2025-10-06": "中秋",
    "2025-10-29": "重阳",
    "2025-05-11": "母亲节",
    "2025-06-15": "父亲节"
  }, (0, i.getFestivals)()),
  holidays: ["2025-01-01", "2025-01-28", "2025-01-29", "2025-01-30", "2025-01-31", "2025-02-01", "2025-02-02", "2025-02-03", "2025-02-04", "2025-04-04", "2025-04-05", "2025-04-06", "2025-05-01", "2025-05-02", "2025-05-03", "2025-05-04", "2025-05-05", "2025-05-31", "2025-06-01", "2025-06-02", "2025-10-01", "2025-10-02", "2025-10-03", "2025-10-04", "2025-10-05", "2025-10-06", "2025-10-07", "2025-10-08"],
  workdays: ["2025-01-26", "2025-02-08", "2025-04-27", "2025-09-28", "2025-10-11"],
  data: {
    totalNavHeight: s.globalData.totalNavHeight,
    departure: "",
    departureShort: "",
    departureTimes: 0,
    arrival: "",
    arrivalShort: "",
    arrivalTimes: 0,
    totalPrice: 0,
    animationDateInfo: {},
    showAnimationDate: "",
    calendarType: 0,
    dates: [],
    fromdates: [],
    dateGrow: 3,
    tipsMessage: !1,
    toastHidden: !0,
    toastText: "",
    isPhoneX: !1,
    bottomTxtList: [],
    priceAb: !1,
    goBackTravalAB: !1,
    nHdays: {
      dHash: {},
      mHash: {}
    }
  },
  selfData: {
    scrollid: ""
  },
  tipTimer: !1,
  showTips: function(t) {
    this.tipTimer && clearTimeout(this.tipTimer), this.setData({
      toastHidden: !1,
      toastText: t
    });
    var a = this;
    this.tipTimer = setTimeout((function() {
      a.setData({
        toastHidden: !0
      })
    }), 3e3)
  },
  backCanChooseStart: "",
  lastChooseStart: "",
  getEndCityTime: function() {
    var t = this,
      a = this,
      r = a.data.departure;
    this.lastChooseStart != r && (this.backCanChooseStart = new Date(r.replace(/-/g, "/"))), e.commonVm.requestData({
      url: "https://wx.17u.cn/homemarketapi/flightsearch/queryavailabletime",
      method: "POST",
      canDomainDemotion: !0,
      data: {
        queryType: 1,
        dateTime: r,
        departureCityCode: h.calendarInfo.startport,
        arrivalCityCode: h.calendarInfo.endport
      },
      success: function(e) {
        if ("string" == typeof(e = (e.data || {}).Data || {}) && (e = JSON.parse(e)), e && e.RemoteTime) {
          var i = new Date(e.RemoteTime.replace(/-/g, "/"));
          i.setHours(0, 0, 0, 0), i.getTime() > a.backCanChooseStart.getTime() && (t.backCanChooseStart = i), t.lastChooseStart = r
        }
      }
    })
  },
  clickHandler: function(t) {
    var a = t.currentTarget.dataset;
    if (a && (!a.date || !0 === a.disable || "true" === a.disable || "{}" == JSON.stringify(a))) return !1;
    this.setEV(a.date);
    var e = this.data.goBackTravalAB && this.data.departure && this.data.arrival;
    if (0 == this.data.calendarType || a.times < 1 * this.backCanChooseStart || e) {
      if (this.showTips("请选择返程日期"), h.calendarInfo.departure = a.date, h.calendarInfo.fromprice = a.price, this.setData({
          departure: a.date,
          departureTimes: a.times,
          departureShort: a.date.substr(5),
          selectDate: a.date
        }), this.setData({
          arrival: "",
          arrivalShort: "",
          arrivalTimes: 0,
          totalPrice: 0
        }), "train" == h.calendarInfo.sourceFrom);
      else {
        var r = new Date(a.times);
        r.setDate(r.getDate() - 270), r < n.parseDate(this.data.gostartDate) && (r = n.parseDate(this.data.gostartDate)), this.data.backstartDate = n.format(r, "yyyy-MM-dd");
        var i = 0 == h.calendarInfo.flightActive ? 90 : 365;
        this.data.backlastDate = n.addDay(i, a.date).day
      }
      this.buildCalendar(this.data.departure, 1, 1 == this.data.calendarType)
    } else h.calendarInfo.arrival = a.date, h.calendarInfo.toprice = a.price, this.setData({
      arrival: a.date,
      arrivalTimes: a.times,
      arrivalShort: a.date.substr(5),
      selectDate: a.date,
      totalPrice: h.calendarInfo.toprice
    }), this.data.goBackTravalAB || (h.methods.setCalendar(), wx.navigateBack({
      delta: 1
    }))
  },
  setEV: function(t) {
    try {
      l.ev("page/common/flightcalendar/calendar", 2e3, "日历选择页", "^".concat(0 == this.data.calendarType ? "去程" : "返程", "^项目来源:").concat(["国内", "国际"][this.data.flightActive], "^").concat(t, "^"), "微信同程入口-首页-小程序", "机票")
    } catch (t) {}
  },
  definiteChoice: function() {
    this.data.arrival ? (h.methods.setCalendar(), l.ev("page/common/flightcalendar/calendar", 2e3, "底部确认", "^点击:[确认]", "微信同程入口-首页-小程序", "机票日历选择"), wx.navigateBack({
      delta: 1
    })) : this.showTips("请选择返程日期")
  },
  wxData: {},
  clickTab: function(t) {
    var a = this,
      e = t.currentTarget.dataset,
      r = e.date || this.data.departure,
      i = e.index;
    i != this.data.calendarType && (0 == i && this.data.fromdates.length || 1 == i && this.data.dates.length ? (this.setData({
      calendarType: i,
      selectDate: r || ""
    }), r && r.split && (this.selfData.scrollid = (0 == i ? "aid" : "id") + r.split("-")[0] + r.split("-")[1], wx.nextTick && wx.nextTick((function(t) {
      a.getSelectElement(1)
    })), !wx.nextTick && this.getSelectElement(1), setTimeout((function() {
      a.setData({
        scrollid_delay: a.selfData.scrollid
      }), a.isFirst = !0
    }), this.isFirst ? 0 : 300))) : this.buildCalendar(r, i), l.ev("page/common/flightcalendar/calendar", 2e3, "点击头部tab", "^点击:[".concat(0 == i ? "出发日期" : "返程日期", "]"), "微信同程入口-首页-小程序", "train" == this.data.sourceFrom ? "火车票" : "机票日历选择"))
  },
  buildCalendar: function(t, a, e) {
    var r = this;
    0 == a ? (this.wxData.startBuildDate = this.data.gostartDate, this.wxData.lastBuildDate = this.data.golastDate) : ("train" == this.data.sourceFrom ? this.backCanChooseStart = new Date(this.data.departure.replace(/-/g, "/")) : this.getEndCityTime(), this.wxData.startBuildDate = this.data.backstartDate, this.wxData.lastBuildDate = this.data.backlastDate), this._startDate = this.ParseString(this.wxData.startBuildDate), this._endDate = this.ParseString(this.wxData.lastBuildDate), this.wxData.startBuildDate = this.processUseDate(this.setDateToOne(this.wxData.startBuildDate))[0], this.wxData.lastBuildDate = this.processUseDate(this.setDateToEnd(this.wxData.lastBuildDate))[0], 0 == this.data.fromdates.length && 0 == a ? this.data.fromdates = this.createDateArr() : 1 == a && (this.data.dates = this.createDateArr()), this.setData({
      calendarType: a,
      dates: this.data.dates,
      fromdates: this.data.fromdates,
      selectDate: t || ""
    }), t && t.split && (this.selfData.scrollid = (0 == a ? "aid" : "id") + t.split("-")[0] + t.split("-")[1], wx.nextTick && wx.nextTick((function(t) {
      r.getSelectElement()
    })), !wx.nextTick && this.getSelectElement(), setTimeout((function() {
      r.setData({
        scrollid_delay: r.selfData.scrollid
      }), r.isFirst = !0
    }), this.isFirst ? 0 : 300)), "train" != h.calendarInfo.sourceFrom && (0 == h.calendarInfo.flightActive ? this.flightPrice() : 1 == h.calendarInfo.flightActive && this.iflightPrice())
  },
  onLoad: function(t) {
    var e = this;
    try {
      var r = (s.globalData.flight || {}).calendarInfo || {};
      this.setData({
        renderer: this.renderer,
        halfScreen: r.halfScreen,
        goBackTravalAB: !r.oldVersion,
        isPhoneX: wx.tcValidate.isIPhoneX()
      }), this._useWorklet = "skyline" === this.renderer && !!wx.worklet, this._useWorklet && (this.customRouteContext = wx.router && wx.router.getRouteContext(this) || {}, this.scrollTop = wx.worklet.shared(0), this.startPan = wx.worklet.shared(!1))
    } catch (t) {}
    h = s.globalData.flight;
    setTimeout((function() {
      ! function() {
        var t = "",
          r = "",
          i = Date.parse(h.calendarInfo.departure.replace(/-/g, "/")) || 0,
          s = h.calendarInfo.departure.substr(5);
        if (h.calendarInfo.arrival && (t = Date.parse(h.calendarInfo.arrival.replace(/-/g, "/")), r = n.format(h.calendarInfo.arrival.replace(/-/g, "/"), "MM-dd")), "train" != h.calendarInfo.sourceFrom) {
          var o = n.parseDate(h.calendarInfo.departure);
          o.setDate(o.getDate() - 270), o < n.parseDate(h.calendarInfo.gostartDate) && (o = n.parseDate(h.calendarInfo.gostartDate)), h.calendarInfo.backstartDate = n.format(o, "yyyy-MM-dd");
          var l = 0 == h.calendarInfo.flightActive ? 90 : 365;
          h.calendarInfo.backlastDate = n.addDay(l, h.calendarInfo.departure).day, d = {}, e.showTips("价格为往返总价"), e.getBottomTxt()
        } else h.calendarInfo.backstartDate = h.calendarInfo.gostartDate, h.calendarInfo.backlastDate = h.calendarInfo.golastDate;
        e.setData(a(a({}, h.calendarInfo), {}, {
          arrivalTimes: t,
          departureTimes: i,
          departureShort: s,
          arrivalShort: r,
          goBackTravalAB: !h.calendarInfo.oldVersion
        })), e.getNHdays(), e.buildRecentDay(e.initializationDate(new Date)), 0 == h.calendarInfo.calendarType ? e.buildCalendar(h.calendarInfo.departure, 0) : e.buildCalendar(h.calendarInfo.arrival || h.calendarInfo.departure, 1)
      }()
    }), 200), l.page("page/common/flightcalendar/calendar?from=" + (h.calendarInfo.sourceFrom || "") + "&" + wx.tcUtil.JsonToQuery(t), 2e3)
  },
  onReachBottom: function() {},
  elementInfo: {},
  getSelectElement: function(t) {
    if (this.selfData.scrollid && wx.createSelectorQuery) {
      var a = this;
      wx.createSelectorQuery().select("#" + a.selfData.scrollid).boundingClientRect((function(t) {
        if (t && t.top) {
          var e = t.top - 110 - a.data.totalNavHeight;
          a.data.tipsMessage || (e = t.top - 80 - a.data.totalNavHeight), e = a.pageScrollTop + e
        }
      })).exec()
    }
  },
  buildRecentDay: function(t) {
    t = this.ParseString(this.parseTimes(t));
    var a = new Date(t);
    a.setDate(a.getDate() + 1);
    var e = new Date(t);
    e.setDate(e.getDate() + 2), this.today = t, this.tomorrow = a, this.afterDay = e
  },
  flightPrice: function() {
    var t = 0 != h.calendarInfo.flightActive;
    if (0 != this.data.calendarType || !t) {
      new Date;
      var a, e, r = this;
      a = this.data.departure, e = this.data.backlastDate, n.requestData({
        url: "https://wx.17u.cn/homemarketapi/flightsearch/domreturnbackavailable",
        canDomainDemotion: !0,
        data: {
          departureCityCode: h.calendarInfo.startport,
          arrivalCityCode: h.calendarInfo.endport,
          startDate: a,
          endDate: e
        },
        method: "POST",
        timeout: 8e3,
        success: function(a) {
          if (!(a = (a.data || {}).Data || []).length) return 0 == r.data.calendarType ? r.setData({
            prices1: {},
            totalPrice: ""
          }) : r.setData({
            prices: {},
            totalPrice: ""
          }), !1;
          var e = {};
          if (a.forEach((function(t) {
              e[t.date] = {
                price: t.price,
                lowest: t.lowest
              }
            })), 0 == r.data.calendarType) {
            var i = 0;
            r.data.arrival && e[r.data.arrival] && e[r.data.arrival].price && (i = e[r.data.arrival].price), r.setData({
              showLook: !0,
              prices1: e,
              totalPrice: i
            })
          } else {
            var s = 0;
            r.data.arrival && e[r.data.arrival] && e[r.data.arrival].price && (s = e[r.data.arrival].price), r.setData({
              showLook: !0,
              prices: e,
              prices1: t ? [] : e,
              totalPrice: s
            })
          }
        }
      })
    }
  },
  iflightPrice: function() {
    var t = {
        PEK: "BJS",
        NAY: "BJS",
        XIY: "SIA",
        PVG: "SHA"
      },
      a = this,
      r = {};
    r.startport = t[h.calendarInfo.startport] || h.calendarInfo.startport, r.endport = t[h.calendarInfo.endport] || h.calendarInfo.endport;
    var i = h.calendarInfo.iflightSelectInfo || {},
      s = [],
      o = [];
    if (i && (i.cabinLetter || i.selectACBArr)) {
      var n = i.cabinLetter || "",
        l = i.selectACBArr || [];
      if (n && n.split("|").length > 1 ? s = n.split("|") : n && s.push(n), l && l.length) {
        var d = ["ADT", "CHD", "INF"];
        l.forEach((function(t, a) {
          if (t > 0) {
            var e = {
              passengerType: d[a],
              passengerCount: t
            };
            o.push(e)
          }
        }))
      }
    }
    var c = (r.startport, r.endport),
      u = "",
      D = "";
    0 == this.data.calendarType ? (u = this.data.departure, D = this.data.golastDate) : (u = this.data.departure, D = this.data.backlastDate), c = {
      d: r.startport,
      a: r.endport,
      bd: u,
      ed: D,
      dd: this.data.departure,
      tt: "RT",
      st: 2,
      cabinClasses: s,
      passengers: o
    }, e.commonVm.requestData({
      url: "https://wx.17u.cn/homemarketapi/Calendar/INTLCalendarV2",
      data: c,
      method: "POST",
      canDomainDemotion: !0,
      timeout: 8e3,
      success: function(t) {
        var e = t.data;
        if (!((e = (e || {}).Data) && e.RD && e.RD.length)) return 0 == a.data.calendarType ? a.setData({
          prices1: {},
          totalPrice: ""
        }) : a.setData({
          prices: {},
          totalPrice: ""
        }), !1;
        var r = {};
        if (e.RD.forEach((function(t) {
            t.price = "0" == t.TP ? "" : t.TP, t.monthlowestprice = "1" == t.ML, r[t.DD] = t
          })), 0 == a.data.calendarType) {
          var i = 0;
          a.data.arrival && r[a.data.arrival] && r[a.data.arrival].price && (i = r[a.data.arrival].price), a.setData({
            showLook: !0,
            prices1: r,
            totalPrice: i
          })
        } else {
          var s = 0;
          a.data.arrival && r[a.data.arrival] && r[a.data.arrival].price && (s = r[a.data.arrival].price), a.setData({
            showLook: !0,
            prices: r,
            totalPrice: s
          })
        }
      }
    })
  },
  createDateArr: function() {
    var t = this.ParseString(this.wxData.startBuildDate),
      a = this.ParseString(this.wxData.lastBuildDate),
      e = [];
    for ("train" == this.data.sourceFrom && (c = h.calendarInfo.startGrab ? h.calendarInfo.startGrab : 1 * (c = n.parseDate(this.data.gostartDate)) < 16118496e5 ? new Date("2021/2/12") : c.setDate(c.getDate() + 15)); t <= a;) e.push(this.createMonthArr(t)), t.setMonth(t.getMonth() + 1);
    return e
  },
  createMonthArr: function(t) {
    for (var a = [], e = new Date(t), r = e.getDay(), i = []; r > 0;) i.push(""), r--;
    for (; e.getMonth() === t.getMonth();) {
      var s = {};
      e.getDay(), 0 !== i.length && i.length % 7 == 0 && (a.push(i), i = []);
      var o = e.getTime();
      (o < this._startDate.getTime() || o > this._endDate.getTime()) && (s.disable = !0), s.txt = this.getRecentDay(e) || e.getDate();
      var n = this.getFestival(e),
        l = this.processUseDate(e);
      s.date = l[0], s.className = "", s.topClass = "", s.times = o, this.data.sourceFrom && "train" == this.data.sourceFrom && c <= o && o <= this._endDate.getTime() && (s.disable = !0), 6 != e.getDay() && 0 != e.getDay() || (s.isWeekday = !0), -1 !== this.workdays.indexOf(l[0]) && (s.topTxt = "班", s.isWeekday = !1), -1 !== this.holidays.indexOf(l[0]) && (s.topTxt = "休", s.topClass += " weekday-color", s.isWeekday = !0), n && (this.data.oldVersion ? s.topTxt = n : (s.festival = n, s.txt = n), s.isWeekday = !0, s.topClass += " weekday-color"), this.data.sourceFrom || s.topTxt || 18 != s.txt || 8 != t.getMonth() && (this.data.oldVersion ? s.topTxt = "会员日" : (s.festival = "会员日", s.txt = "会员日"), s.isWeekday = !0, s.topClass += " weekday-color"), d[s.date] && (s.bottomTxt = 0 == d[s.date].price ? "" : "¥" + d[s.date].price, s.monthlowestprice = d[s.date].monthlowestprice), "今天" === s.txt && (s.className += s.disable ? " day-today-disable " : " day-today "), s.disable && (s.topClass = " day-top-disable"), i.push(s), e.setDate(e.getDate() + 1)
    }
    if (i.length) {
      for (var h = i.length; h < 7; h++) i.push("");
      a.push(i), i = null
    }
    return {
      month: a,
      monthValue: wx.tcDate(t).format("YYYYMM"),
      headDate: t.getFullYear() + "年" + (t.getMonth() + 1) + "月",
      headId: "id" + t.getFullYear() + (t.getMonth() + 1 > 9 ? t.getMonth() + 1 : "0" + (t.getMonth() + 1)),
      monthNum: t.getMonth() + 1
    }
  },
  processUseDate: function(t) {
    if (t) {
      var a = t.getFullYear(),
        e = t.getMonth() + 1,
        r = t.getDate();
      return [a + "-" + (e > 9 ? "" : "0") + e + "-" + (r > 9 ? "" : "0") + r, a + "-" + (e > 9 ? "" : "0") + e]
    }
  },
  parseTimes: function(t) {
    return n.isNotEmptyString(t) && (t = this.ParseString(t)), t instanceof Date ? this.processUseDate(t)[0] : void 0
  },
  ParseString: function(t) {
    if (t) {
      var a, e = /(\d{4})-(\d{1,2})-(\d{1,2})(?:\s+(\d{1,2}):(\d{1,2}):(\d{1,2}))?/i,
        r = e.exec(t),
        i = null;
      return a = r && r.length && t ? r.length > 5 && r[6] ? Date.parse(t.replace(e, "$2/$3/$1 $4:$5:$6")) : Date.parse(t.replace(e, "$2/$3/$1")) : Date.parse(t), isNaN(a) || (i = new Date(a)), i
    }
  },
  initializationDate: function(t) {
    return t.setHours(0), t.setMinutes(0), t.setSeconds(0), t.setMilliseconds(0), t
  },
  setDateToOne: function(t) {
    return (t = new Date(t)).setDate(1), t
  },
  setDateToEnd: function(t) {
    return (t = new Date(t)).setDate(1), t.setMonth(t.getMonth() + 1), new Date(t.getTime() - 864e5)
  },
  getHolidays: function(t) {
    return -1 !== this.holidays.indexOf(t)
  },
  getWorkdays: function(t) {
    return -1 !== this.workdays.indexOf(t)
  },
  getRecentDay: function(t) {
    if (("train" == h.calendarInfo.sourceFrom || 0 == h.calendarInfo.flightActive) && t.getTime() === this.today.getTime()) return "今天"
  },
  formateTimeYMD: function(t) {
    return t.getFullYear() + "年" + (t.getMonth() + 1) + "月" + t.getDate() + "日"
  },
  getFestival: function(t) {
    var a = this.processUseDate(t)[0];
    return this.festivals[a] || ""
  },
  pageScrollTop: 0,
  onPageScroll: function(t) {
    this.pageScrollTop = t.scrollTop
  },
  getBottomTxt: function() {
    var t = this;
    n.requestData({
      url: "https://wx.17u.cn/homemarketapi/calendar/flightscroll",
      method: "POST",
      timeout: 8e3,
      canDomainDemotion: !0,
      success: function(a) {
        var e = ((a.data || {}).Data || {}).ScrollMessage || [];
        e.length && (t.setData({
          bottomTxtList: e
        }), l.ev("page/common/flightcalendar/calendar", 2e3, "底部轮播文案", "^操作：曝光^' : '返程日期'}]", "微信同程入口-首页-小程序", "机票日历选择"))
      }
    })
  }
}, r.default.methods), {}, {
  getNHdays: function() {
    var t = this,
      a = this.data,
      r = a.countryName,
      i = a.gostartDate,
      s = a.backlastDate;
    r && (i = wx.tcDate(i).date(1).format(), e.commonVm.ajax4({
      data: {
        method: "holidays",
        countryName: r,
        startDate: i,
        endDate: s
      },
      complete: function(a) {
        var e = {},
          r = {};
        wx.tcUtil.get(a, "data.Data.holidays.list", []).forEach((function(t) {
          var a = t.startDate,
            i = wx.tcDate(a).format("YYYYMM"),
            s = e[a] = e[a] || [];
          s.push(t.activityName), r[i] = r[i] || {}, r[i][a] = s
        })), Object.keys(r).forEach((function(t) {
          var a = [];
          Object.keys(r[t]).forEach((function(e) {
            a.push({
              day: e,
              title: wx.tcDate(e).format("MM月DD日"),
              txt: r[t][e].join(", ")
            })
          })), r[t] = a
        })), t.setData({
          nHdays: {
            dHash: e,
            mHash: r
          }
        }), Object.keys(r).join(",")
      }
    }))
  }
}));