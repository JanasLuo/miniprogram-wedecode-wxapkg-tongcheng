var t = require("../../../../../@babel/runtime/helpers/typeof");

function e(t) {
  if (Array.isArray(t)) {
    for (var e = 0, a = Array(t.length); e < t.length; e++) a[e] = t[e];
    return a
  }
  return Array.from(t)
}
var a = "function" == typeof Symbol && "symbol" == t(Symbol.iterator) ? function(e) {
    return t(e)
  } : function(e) {
    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : t(e)
  },
  r = function(t, e) {
    if (Array.isArray(t)) return t;
    if (Symbol.iterator in Object(t)) return function(t, e) {
      var a = [],
        r = !0,
        i = !1,
        n = void 0;
      try {
        for (var s, u = t[Symbol.iterator](); !(r = (s = u.next()).done) && (a.push(s.value), !e || a.length !== e); r = !0);
      } catch (t) {
        i = !0, n = t
      } finally {
        try {
          !r && u.return && u.return()
        } finally {
          if (i) throw n
        }
      }
      return a
    }(t, e);
    throw new TypeError("Invalid attempt to destructure non-iterable instance")
  },
  i = 60;
Component({
  properties: {
    tips: {
      type: String,
      value: ""
    },
    range: {
      type: Array,
      value: []
    },
    value: {
      type: null,
      value: [],
      observer: function(t, e) {
        this.resetValueWhenDate(t)
      }
    },
    rangeKey: {
      type: String,
      value: ""
    },
    model: {
      type: String,
      value: ""
    },
    start: {
      type: String,
      value: ""
    },
    end: {
      type: String,
      value: ""
    },
    defaultDay: {
      type: String,
      value: "1"
    }
  },
  data: {
    rangeData: [],
    indicatorStyle: "height:" + i + "px;",
    pvStyle: "width:100%;height:" + i * 5 + "px;"
  },
  methods: {
    change: function(t) {
      var e = t.detail.value;
      if ("date" === this.data.model) {
        var a = this.data.value,
          i = this.data.rangeData;
        if (a[0] !== e[0] || a[1] !== e[1]) {
          var n = this.resetMonthsDays(a, e, i),
            s = r(n, 2);
          e = s[0], i = s[1], this.setData({
            rangeData: i
          })
        }
      }
      this.setData({
        value: e
      })
    },
    resetMonthsDays: function(t, e, a) {
      if (t[0] !== e[0]) {
        var r = this.createMonths(e, a);
        e[1] = r.length < e[1] + 1 ? r.length - 1 : e[1], a[1] = r
      }
      var i = this.createDays(e, a);
      return e[2] = i.length < e[2] + 1 ? i.length - 1 : e[2], a[2] = i, [e, a]
    },
    setConfig: function(t) {
      var e = this;
      "object" === (void 0 === t ? "undefined" : a(t)) && this.pickerMask.setConfig(Object.assign(t, {
        closeTouch: !0,
        closeFn: function() {
          return e.cancle()
        },
        exeCloseFn: !0,
        buttons: [{
          txt: "确定",
          fn: function() {
            return e.finish()
          },
          exefn: !0
        }]
      }))
    },
    cancle: function() {
      var t = this;
      return !this.preventClosePicker && (this.setData({
        rangeData: this.rangeDataBackup
      }, (function() {
        t.setData({
          value: t.valueBackup
        })
      })), !0)
    },
    finish: function() {
      var t = this.data.value;
      if (this.preventClosePicker || !t) return !1;
      if ("date" === this.data.model) {
        var e = this.data.rangeData,
          a = e[1][t[1]].num,
          r = e[2][t[2]].num;
        t = e[0][t[0]].num + "-" + (10 > a ? "0" + a : a) + "-" + (10 > r ? "0" + r : r)
      }
      var i = {
        value: t
      };
      return i = this.userData ? Object.assign(i, this.userData) : i, this.triggerEvent("change", i), !0
    },
    open: function() {
      this.valueBackup = [].concat(e(this.data.value)), this.rangeDataBackup = [].concat(e(this.data.rangeData)), this.pickerMask.showPopMasker()
    },
    createYears: function() {
      for (var t = this.getAvailabelYears(), e = r(t, 2), a = e[0], i = e[1], n = []; i >= a; a++) n.push({
        num: a,
        str: a + "年"
      });
      return n
    },
    getAvailabelYears: function() {
      return [this.customizedStartYear, this.customizedEndYear]
    },
    createMonths: function(t, e) {
      if (0 !== t.length) {
        for (var a = this.getAvailabelMonths(t, e), i = r(a, 2), n = i[0], s = i[1], u = []; s >= n; n++) u.push({
          num: n,
          str: n + "月"
        });
        return u
      }
    },
    getAvailabelMonths: function(t, e) {
      var a = 1,
        r = 12;
      if (e[0][t[0]].num === this.customizedStartYear) {
        var i = this.customizedStartMonth;
        i >= 1 && 12 >= i && (a = i)
      }
      if (e[0][t[0]].num === this.customizedEndYear) {
        var n = this.customizedEndMonth;
        n >= 1 && 12 >= n && (r = n)
      }
      return [a, r]
    },
    createDays: function(t, e) {
      if (0 !== t.length) {
        for (var a = this.getAvailabelDays(t, e), i = r(a, 2), n = i[0], s = i[1], u = []; s >= n; n++) u.push({
          num: n,
          str: n + "日"
        });
        return u
      }
    },
    getAvailabelDays: function(t, e) {
      var a = e[0][t[0]].num,
        r = e[1][t[1]].num,
        i = 1,
        n = this.getDaysLenByYearMonth(a, r);
      if (a === this.customizedStartYear && r === this.customizedStartMonth) {
        var s = this.customizedStartDay;
        s >= 1 && n >= s && (i = s)
      }
      if (a === this.customizedEndYear && r === this.customizedEndMonth) {
        var u = this.customizedEndDay;
        u >= 1 && n >= u && (n = u)
      }
      return [i, n]
    },
    getRangeData: function(t) {
      return "date" === this.data.model ? this.quickDateCreator(t) : this.data.range
    },
    getValue: function(t) {
      return "date" === this.data.model ? this.isWithinStartEnd(t) ? t : this.getToday() : t.length > 0 ? t : Array(this.data.range.length).fill(0)
    },
    isWithinStartEnd: function(t) {
      return this.isValidDate(t) && new Date(t).getTime() >= new Date(this.data.start).getTime() && new Date(t).getTime() <= new Date(this.data.end).getTime()
    },
    transformStringToArray: function(t, e) {
      var a = e || this.data.rangeData,
        r = Number(t.slice(0, 4)),
        i = Number(t.slice(5, 7)),
        n = Number(t.slice(8, 10)),
        s = this.getIdxFromListBuyProperty("num", r, a[0]),
        u = this.getIdxFromListBuyProperty("num", i, a[1]),
        o = this.getIdxFromListBuyProperty("num", n, a[2]);
      return s > -1 && u > -1 && o > -1 ? [s, u, o] : [0, 0, 0]
    },
    getToday: function() {
      var t = this.data.defaultDay,
        e = 864e5,
        a = (new Date).getTime();
      a = "1" === t ? a : "2" === t ? a + e : a - e;
      var r = new Date(a),
        i = r.getFullYear(),
        n = r.getMonth() + 1,
        s = r.getDate();
      return i + "-" + (10 > n ? "0" + n : n) + "-" + (10 > s ? "0" + s : s)
    },
    getIdxFromListBuyProperty: function(t, e, a) {
      return a.findIndex((function(a) {
        return a[t] === e
      }))
    },
    resetValueWhenDate: function(t) {
      var e = this;
      if ("date" === this.data.model && (t = t || this.getValue(t), this.isWithinStartEnd(t))) {
        this.setValidStartEnd();
        var a = this.getRangeData(t),
          r = this.transformStringToArray(t, a);
        this.setData({
          rangeData: a
        }, (function() {
          e.setData({
            value: r
          })
        }))
      }
    },
    scrollStart: function() {
      this.preventClosePicker = !0
    },
    scrollEnd: function() {
      this.preventClosePicker = !1
    },
    quickDateCreator: function(t) {
      var e = Number(t.slice(0, 4)),
        a = Number(t.slice(5, 7)),
        r = Number(t.slice(8, 10)),
        i = this.customizedStartYear,
        n = this.customizedEndYear,
        s = this.creatListByStartEnd(i, n, "年"),
        u = this.customizedStartMonth,
        o = this.customizedEndMonth,
        h = 1,
        c = 12;
      e === i && (h = u), e === n && (c = o);
      var l = this.creatListByStartEnd(h, c, "月"),
        d = this.customizedStartDay,
        m = this.customizedEndDay,
        f = 1,
        g = 31 == r ? 31 : 30;
      return e === i && a === u && (f = d, g = this.getDaysLenByYearMonth(e, a)), e === n && a === o && (g = m), [s, l, this.creatListByStartEnd(f, g, "日")]
    },
    setValidStartEnd: function() {
      if ("date" === this.data.model) {
        var t = this.data.start,
          e = this.data.end;
        t = this.isValidDate(t) ? t : "1900-01-01", e = this.isValidDate(e) ? e : this.getToday(), this.customizedStartYear = Number(t.slice(0, 4)), this.customizedEndYear = Number(e.slice(0, 4)), this.customizedStartMonth = Number(t.slice(5, 7)), this.customizedEndMonth = Number(e.slice(5, 7)), this.customizedStartDay = Number(t.slice(8, 10)), this.customizedEndDay = Number(e.slice(8, 10)), this.setData({
          start: t,
          end: e
        })
      }
    },
    isValidDate: function(t) {
      if (!/\d{4}-\d{2}-\d{2}/.test(t)) return !1;
      var e = Number(t.slice(0, 4)),
        a = Number(t.slice(5, 7)),
        r = Number(t.slice(8, 10));
      return !(1 > a || a > 12) && !(1 > r || r > this.getDaysLenByYearMonth(e, a))
    },
    getDaysLenByYearMonth: function(t, e) {
      var a = 30;
      return [1, 3, 5, 7, 8, 10, 12].indexOf(e) > -1 && (a = 31), 2 === e && (a = t % 4 == 0 ? 29 : 28), a
    },
    creatListByStartEnd: function(t, e, a) {
      for (var r = []; e >= t; t++) r.push({
        num: t,
        str: t + a
      });
      return r
    },
    setUserData: function(t) {
      "[object Object]" === Object.prototype.toString.call(t) && (this.userData = t)
    }
  },
  attached: function() {
    var t = this;
    this.pickerMask = this.selectComponent("#pickerMask"), this.setValidStartEnd();
    var e = this.data.value,
      a = this.getValue(e),
      r = this.getRangeData(a);
    this.setData({
      rangeData: r
    }, (function() {
      t.setData({
        value: "date" === t.data.model ? t.transformStringToArray(a, r) : a
      })
    }))
  }
});