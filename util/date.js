Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = function() {
    function e(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r)
      }
    }
    return function(t, n, r) {
      return n && e(t.prototype, n), r && e(t, r), t
    }
  }(),
  t = function(e, t) {
    if (Array.isArray(e)) return e;
    if (Symbol.iterator in Object(e)) return function(e, t) {
      var n = [],
        r = !0,
        i = !1,
        s = void 0;
      try {
        for (var a, u = e[Symbol.iterator](); !(r = (a = u.next()).done) && (n.push(a.value), !t || n.length !== t); r = !0);
      } catch (e) {
        i = !0, s = e
      } finally {
        try {
          !r && u.return && u.return()
        } finally {
          if (i) throw s
        }
      }
      return n
    }(e, t);
    throw new TypeError("Invalid attempt to destructure non-iterable instance")
  },
  n = "millisecond",
  r = "second",
  i = "minute",
  s = "hour",
  a = "day",
  u = "week",
  o = "month",
  c = "quarter",
  h = "year",
  d = function(e, t, n) {
    var r = String(e);
    return !r || r.length >= t ? e : "" + Array(t + 1 - r.length).join(n) + e
  },
  f = function(e, t) {
    var n = 12 * (t.year() - e.year()) + (t.month() - e.month()),
      r = e.clone().add(n, "months"),
      i = void 0;
    return 0 > t - r ? i = (t - r) / (r - e.clone().add(n - 1, "months")) : i = (t - r) / (e.clone().add(n + 1, "months") - r), Number(-(n + i)) || 0
  },
  l = function(e) {
    return 0 > e ? Math.ceil(e) || 0 : Math.floor(e)
  },
  $ = function(e) {
    return {
      M: o,
      y: h,
      w: u,
      d: a,
      h: s,
      m: i,
      s: r,
      ms: n,
      Q: c
    } [e] || String(e || "").toLowerCase().replace(/s$/, "")
  },
  y = function() {
    function y(e) {
      (function(e, t) {
        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
      })(this, y), this.$d = function(e) {
        if (!e) return new Date;
        if (e instanceof Date) return new Date(e);
        if ("string" == typeof e && /^[0-9]+.?[0-9]*$/.test(e)) e *= 1;
        else if ("string" == typeof e && !/Z$/i.test(e)) {
          var n = e.match(/^(\d{4})-?(\d{1,2})-?(\d{0,2})[^0-9]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?.?(\d{1,3})?$/);
          if (n) return new Date(n[1], n[2] - 1, n[3] || 1, n[4] || 0, n[5] || 0, n[6] || 0, n[7] || 0);
          var r = /(\w{3}), (\d{2}) (\w{3}) (\d{4}) (\d{2}):(\d{2}):(\d{2}) GMT/.exec(e);
          if (r) {
            var i = t(r, 8),
              s = i[2],
              a = i[3],
              u = i[4],
              o = i[5],
              c = i[6],
              h = i[7];
            return new Date(Date.UTC(u, {
              Jan: 0,
              Feb: 1,
              Mar: 2,
              Apr: 3,
              May: 4,
              Jun: 5,
              Jul: 6,
              Aug: 7,
              Sep: 8,
              Oct: 9,
              Nov: 10,
              Dec: 11
            } [a], s, o, c, h))
          }
        }
        return new Date(e)
      }(e), this.init()
    }
    return e(y, [{
      key: "init",
      value: function() {
        this.$zone = this.$d.getTimezoneOffset() / 60, this.$zoneStr = d(String(-1 * this.$zone).replace(/^(.)?(\d)/, "$10$200"), 5, "+"), this.$y = this.$d.getFullYear(), this.$M = this.$d.getMonth(), this.$D = this.$d.getDate(), this.$W = this.$d.getDay(), this.$H = this.$d.getHours(), this.$m = this.$d.getMinutes(), this.$s = this.$d.getSeconds(), this.$ms = this.$d.getMilliseconds()
      }
    }, {
      key: "isValid",
      value: function() {
        return !("Invalid Date" === this.$d.toString())
      }
    }, {
      key: "isLeapYear",
      value: function() {
        return this.$y % 4 == 0 && this.$y % 100 != 0 || this.$y % 400 == 0
      }
    }, {
      key: "isSame",
      value: function(e) {
        var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "date",
          n = $(t),
          r = new y(e);
        return this.startOf(n) <= r && r <= this.endOf(t)
      }
    }, {
      key: "isAfter",
      value: function(e, t) {
        var n = $(t);
        return new y(e) < this.startOf(n)
      }
    }, {
      key: "isBefore",
      value: function(e, t) {
        var n = $(t);
        return this.endOf(n) < new y(e)
      }
    }, {
      key: "$g",
      value: function(e, t, n) {
        return function(e) {
          return void 0 === e
        }(e) ? this[t] : this.set(n, e)
      }
    }, {
      key: "year",
      value: function(e) {
        return this.$g(e, "$y", h)
      }
    }, {
      key: "month",
      value: function(e) {
        return this.$g(e, "$M", o)
      }
    }, {
      key: "day",
      value: function(e) {
        return this.$g(e, "$W", a)
      }
    }, {
      key: "date",
      value: function(e) {
        return this.$g(e, "$D", "date")
      }
    }, {
      key: "hour",
      value: function(e) {
        return this.$g(e, "$H", s)
      }
    }, {
      key: "minute",
      value: function(e) {
        return this.$g(e, "$m", i)
      }
    }, {
      key: "second",
      value: function(e) {
        return this.$g(e, "$s", r)
      }
    }, {
      key: "millisecond",
      value: function(e) {
        return this.$g(e, "$ms", n)
      }
    }, {
      key: "unix",
      value: function() {
        return Math.floor(this.valueOf() / 1e3)
      }
    }, {
      key: "valueOf",
      value: function() {
        return this.$d.getTime()
      }
    }, {
      key: "startOf",
      value: function(e) {
        var t = this,
          n = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          c = $(e),
          d = function(e, r) {
            var i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : t.$y,
              s = new y(new Date(i, r, e));
            return n ? s : s.endOf(a)
          },
          f = function(e, r) {
            return new y((new Date)[e].apply(t.toDate(), n ? [0, 0, 0, 0].slice(r) : [23, 59, 59, 999].slice(r)))
          };
        switch (c) {
          case h:
            return n ? d(1, 0) : d(31, 11, this.$y);
          case o:
            return n ? d(1, this.$M) : d(0, this.$M + 1, this.$y);
          case u:
            return n ? d(this.$D - this.$W, this.$M) : d(this.$D + (6 - this.$W), this.$M, this.$y);
          case a:
          case "date":
            return f("setHours", 0);
          case s:
            return f("setMinutes", 1);
          case i:
            return f("setSeconds", 2);
          case r:
            return f("setMilliseconds", 3);
          default:
            return this.clone()
        }
      }
    }, {
      key: "endOf",
      value: function(e) {
        return this.startOf(e, !1)
      }
    }, {
      key: "mSet",
      value: function(e, t) {
        switch ($(e)) {
          case "date":
            this.$d.setDate(t);
            break;
          case o:
            this.$d.setMonth(t);
            break;
          case h:
            this.$d.setFullYear(t)
        }
        return this.init(), this
      }
    }, {
      key: "set",
      value: function(e, t) {
        return function(e) {
          return !Number.isNaN(parseFloat(e)) && Number.isFinite(e)
        }(t) ? this.clone().mSet(e, t) : this
      }
    }, {
      key: "get",
      value: function(e) {
        return this[$(e)]()
      }
    }, {
      key: "add",
      value: function(e, t) {
        var n = t && 1 === t.length ? t : $(t);
        if (["M", o].indexOf(n) > -1) {
          var r = this.set("date", 1).set(o, this.$M + e);
          return r.set("date", Math.min(this.$D, r.daysInMonth()))
        }
        if (["y", h].indexOf(n) > -1) return this.set(h, this.$y + e);
        var c = void 0;
        switch (n) {
          case "m":
          case i:
            c = 6e4;
            break;
          case "h":
          case s:
            c = 36e5;
            break;
          case "d":
          case a:
            c = 864e5;
            break;
          case "w":
          case u:
            c = 6048e5;
            break;
          default:
            c = 1e3
        }
        return 864e5 == c ? this.addDay(e) : new y(this.valueOf() + e * c)
      }
    }, {
      key: "addDay",
      value: function(e) {
        var t = new Date(this.valueOf());
        return t.setDate(t.getDate() + e), new y(t)
      }
    }, {
      key: "subtract",
      value: function(e, t) {
        return this.add(-1 * e, t)
      }
    }, {
      key: "format",
      value: function() {
        var e = this,
          t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "YYYY-MM-DD",
          n = [
            ["日", "一", "二", "三", "四", "五", "六"],
            ["周日", "周一", "周二", "周三", "周四", "周五", "周六"],
            ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"]
          ],
          r = [
            ["一月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "十一月", "十二月"],
            ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"]
          ],
          i = function(e, t, n) {
            var r = 12 > e ? "AM" : "PM";
            return n ? r.toLowerCase() : r
          },
          s = function(t) {
            return d(e.$H % 12 || 12, t, "0")
          };
        return t.replace(/Y{2,4}|y{2,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|S{3}|Z{1,2}/g, (function(t) {
          switch (t) {
            case "YY":
            case "yy":
              return String(e.$y).slice(-2);
            case "YYYY":
            case "yyyy":
              return String(e.$y);
            case "M":
              return String(e.$M + 1);
            case "MM":
              return d(String(e.$M + 1), 2, "0");
            case "MMM":
              return r[e.$M].slice(0, 3);
            case "MMMM":
              return r[e.$M];
            case "D":
              return String(e.$D);
            case "DD":
              return d(String(e.$D), 2, "0");
            case "d":
              return String(e.$W);
            case "dd":
              return n[0][e.$W];
            case "ddd":
              return n[1][e.$W];
            case "dddd":
              return n[2][e.$W];
            case "H":
              return String(e.$H);
            case "HH":
              return d(String(e.$H), 2, "0");
            case "h":
              return s(1);
            case "hh":
              return s(2);
            case "a":
              return i(e.$H, e.$m, !0);
            case "A":
              return i(e.$H, e.$m, !1);
            case "m":
              return String(e.$m);
            case "mm":
              return d(String(e.$m), 2, "0");
            case "s":
              return String(e.$s);
            case "ss":
              return d(String(e.$s), 2, "0");
            case "SSS":
              return d(String(e.$ms), 3, "0");
            case "Z":
              return e.$zoneStr.slice(0, -2) + ":00";
            default:
              return e.$zoneStr
          }
        }))
      }
    }, {
      key: "diff",
      value: function(e, t) {
        var n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          d = $(t),
          v = e instanceof y ? e : new y(e),
          g = this - v,
          m = f(this, v);
        switch (d) {
          case h:
            m /= 12;
            break;
          case o:
            break;
          case c:
            m /= 3;
            break;
          case u:
            m = g / 6048e5;
            break;
          case a:
            m = g / 864e5;
            break;
          case s:
            m = g / 36e5;
            break;
          case i:
            m = g / 6e4;
            break;
          case r:
            m = g / 1e3;
            break;
          default:
            m = g
        }
        return n ? m : l(m)
      }
    }, {
      key: "daysInMonth",
      value: function() {
        return this.endOf(o).$D
      }
    }, {
      key: "clone",
      value: function() {
        return new y(this)
      }
    }, {
      key: "toDate",
      value: function() {
        return new Date(this.$d)
      }
    }, {
      key: "toArray",
      value: function() {
        return [this.$y, this.$M, this.$D, this.$H, this.$m, this.$s, this.$ms]
      }
    }, {
      key: "toJSON",
      value: function() {
        return this.toISOString()
      }
    }, {
      key: "toISOString",
      value: function() {
        return this.toDate().toISOString()
      }
    }, {
      key: "toObject",
      value: function() {
        return {
          years: this.$y,
          months: this.$M,
          date: this.$D,
          hours: this.$H,
          minutes: this.$m,
          seconds: this.$s,
          milliseconds: this.$ms
        }
      }
    }, {
      key: "toString",
      value: function() {
        return this.$d.toUTCString()
      }
    }, {
      key: "getTimezoneDate",
      value: function() {
        var e = this.toDate(),
          t = e.getTime(),
          n = 6e4 * e.getTimezoneOffset();
        return new Date(t + n + 288e5)
      }
    }, {
      key: "alias",
      value: function(e) {
        var t = (new y).startOf("day");
        return this.startOf("day").isSame(t) ? "今天" : this.startOf("day").isSame(t.add(1, "day")) ? "明天" : this.startOf("day").isSame(t.add(2, "day")) ? "后天" : this.format(e ? "ddd" : "dddd")
      }
    }, {
      key: "clearTime",
      value: function() {
        return this.$d.setHours(0), this.$d.setMinutes(0), this.$d.setSeconds(0), this.$d.setMilliseconds(0), this.$d
      }
    }]), y
  }();
exports.default = function(e) {
  return new y(e)
};