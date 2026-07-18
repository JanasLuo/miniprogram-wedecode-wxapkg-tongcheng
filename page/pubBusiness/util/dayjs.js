var t = require("../../../@babel/runtime/helpers/typeof"),
  e = "function" == typeof Symbol && "symbol" == t(Symbol.iterator) ? function(e) {
    return t(e)
  } : function(e) {
    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : t(e)
  };
! function(t, n) {
  "object" == ("undefined" == typeof exports ? "undefined" : e(exports)) && "undefined" != typeof module ? module.exports = n() : "function" == typeof define && define.amd ? define(n) : (t = "undefined" != typeof globalThis ? globalThis : t || self).dayjs = n()
}(void 0, (function() {
  var t = 6e4,
    n = 36e5,
    r = "millisecond",
    i = "second",
    s = "minute",
    u = "hour",
    a = "day",
    o = "week",
    c = "month",
    f = "quarter",
    h = "year",
    d = "date",
    l = "Invalid Date",
    $ = /^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/,
    y = /\[([^\]]+)]|Y{1,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g,
    m = {
      name: "en",
      weekdays: "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"),
      months: "January_February_March_April_May_June_July_August_September_October_November_December".split("_"),
      ordinal: function(t) {
        var e = ["th", "st", "nd", "rd"],
          n = t % 100;
        return "[" + t + (e[(n - 20) % 10] || e[n] || e[0]) + "]"
      }
    },
    M = function(t, e, n) {
      var r = String(t);
      return !r || r.length >= e ? t : "" + Array(e + 1 - r.length).join(n) + t
    },
    v = {
      s: M,
      z: function(t) {
        var e = -t.utcOffset(),
          n = Math.abs(e),
          r = Math.floor(n / 60),
          i = n % 60;
        return (0 >= e ? "+" : "-") + M(r, 2, "0") + ":" + M(i, 2, "0")
      },
      m: function t(e, n) {
        if (e.date() < n.date()) return -t(n, e);
        var r = 12 * (n.year() - e.year()) + (n.month() - e.month()),
          i = e.clone().add(r, c),
          s = 0 > n - i,
          u = e.clone().add(r + (s ? -1 : 1), c);
        return +(-(r + (n - i) / (s ? i - u : u - i)) || 0)
      },
      a: function(t) {
        return 0 > t ? Math.ceil(t) || 0 : Math.floor(t)
      },
      p: function(t) {
        return {
          M: c,
          y: h,
          w: o,
          d: a,
          D: d,
          h: u,
          m: s,
          s: i,
          ms: r,
          Q: f
        } [t] || String(t || "").toLowerCase().replace(/s$/, "")
      },
      u: function(t) {
        return void 0 === t
      }
    },
    p = "en",
    g = {};
  g[p] = m;
  var D = "$isDayjsObject",
    S = function(t) {
      return t instanceof _ || !(!t || !t[D])
    },
    b = function t(e, n, r) {
      var i;
      if (!e) return p;
      if ("string" == typeof e) {
        var s = e.toLowerCase();
        g[s] && (i = s), n && (g[s] = n, i = s);
        var u = e.split("-");
        if (!i && u.length > 1) return t(u[0])
      } else {
        var a = e.name;
        g[a] = e, i = a
      }
      return !r && i && (p = i), i || !r && p
    },
    w = function(t, n) {
      if (S(t)) return t.clone();
      var r = "object" == (void 0 === n ? "undefined" : e(n)) ? n : {};
      return r.date = t, r.args = arguments, new _(r)
    },
    O = v;
  O.l = b, O.i = S, O.w = function(t, e) {
    return w(t, {
      locale: e.$L,
      utc: e.$u,
      x: e.$x,
      $offset: e.$offset
    })
  };
  var _ = function() {
      function e(t) {
        this.$L = b(t.locale, null, !0), this.parse(t), this.$x = this.$x || t.x || {}, this[D] = !0
      }
      var m = e.prototype;
      return m.parse = function(t) {
        this.$d = function(t) {
          var e = t.date,
            n = t.utc;
          if (null === e) return new Date(NaN);
          if (O.u(e)) return new Date;
          if (e instanceof Date) return new Date(e);
          if ("string" == typeof e && !/Z$/i.test(e)) {
            var r = e.match($);
            if (r) {
              var i = r[2] - 1 || 0,
                s = (r[7] || "0").substring(0, 3);
              return n ? new Date(Date.UTC(r[1], i, r[3] || 1, r[4] || 0, r[5] || 0, r[6] || 0, s)) : new Date(r[1], i, r[3] || 1, r[4] || 0, r[5] || 0, r[6] || 0, s)
            }
          }
          return new Date(e)
        }(t), this.init()
      }, m.init = function() {
        var t = this.$d;
        this.$y = t.getFullYear(), this.$M = t.getMonth(), this.$D = t.getDate(), this.$W = t.getDay(), this.$H = t.getHours(), this.$m = t.getMinutes(), this.$s = t.getSeconds(), this.$ms = t.getMilliseconds()
      }, m.$utils = function() {
        return O
      }, m.isValid = function() {
        return !(this.$d.toString() === l)
      }, m.isSame = function(t, e) {
        var n = w(t);
        return this.startOf(e) <= n && n <= this.endOf(e)
      }, m.isAfter = function(t, e) {
        return w(t) < this.startOf(e)
      }, m.isBefore = function(t, e) {
        return this.endOf(e) < w(t)
      }, m.$g = function(t, e, n) {
        return O.u(t) ? this[e] : this.set(n, t)
      }, m.unix = function() {
        return Math.floor(this.valueOf() / 1e3)
      }, m.valueOf = function() {
        return this.$d.getTime()
      }, m.startOf = function(t, e) {
        var n = this,
          r = !!O.u(e) || e,
          f = O.p(t),
          l = function(t, e) {
            var i = O.w(n.$u ? Date.UTC(n.$y, e, t) : new Date(n.$y, e, t), n);
            return r ? i : i.endOf(a)
          },
          $ = function(t, e) {
            return O.w(n.toDate()[t].apply(n.toDate("s"), (r ? [0, 0, 0, 0] : [23, 59, 59, 999]).slice(e)), n)
          },
          y = this.$W,
          m = this.$M,
          M = this.$D,
          v = "set" + (this.$u ? "UTC" : "");
        switch (f) {
          case h:
            return r ? l(1, 0) : l(31, 11);
          case c:
            return r ? l(1, m) : l(0, m + 1);
          case o:
            var p = this.$locale().weekStart || 0,
              g = (p > y ? y + 7 : y) - p;
            return l(r ? M - g : M + (6 - g), m);
          case a:
          case d:
            return $(v + "Hours", 0);
          case u:
            return $(v + "Minutes", 1);
          case s:
            return $(v + "Seconds", 2);
          case i:
            return $(v + "Milliseconds", 3);
          default:
            return this.clone()
        }
      }, m.endOf = function(t) {
        return this.startOf(t, !1)
      }, m.$set = function(t, e) {
        var n, o = O.p(t),
          f = "set" + (this.$u ? "UTC" : ""),
          l = (n = {}, n[a] = f + "Date", n[d] = f + "Date", n[c] = f + "Month", n[h] = f + "FullYear", n[u] = f + "Hours", n[s] = f + "Minutes", n[i] = f + "Seconds", n[r] = f + "Milliseconds", n)[o],
          $ = o === a ? this.$D + (e - this.$W) : e;
        if (o === c || o === h) {
          var y = this.clone().set(d, 1);
          y.$d[l]($), y.init(), this.$d = y.set(d, Math.min(this.$D, y.daysInMonth())).$d
        } else l && this.$d[l]($);
        return this.init(), this
      }, m.set = function(t, e) {
        return this.clone().$set(t, e)
      }, m.get = function(t) {
        return this[O.p(t)]()
      }, m.add = function(e, r) {
        var f, d = this;
        e = Number(e);
        var l = O.p(r),
          $ = function(t) {
            var n = w(d);
            return O.w(n.date(n.date() + Math.round(t * e)), d)
          };
        if (l === c) return this.set(c, this.$M + e);
        if (l === h) return this.set(h, this.$y + e);
        if (l === a) return $(1);
        if (l === o) return $(7);
        var y = (f = {}, f[s] = t, f[u] = n, f[i] = 1e3, f)[l] || 1,
          m = this.$d.getTime() + e * y;
        return O.w(m, this)
      }, m.subtract = function(t, e) {
        return this.add(-1 * t, e)
      }, m.format = function(t) {
        var e = this,
          n = this.$locale();
        if (!this.isValid()) return n.invalidDate || l;
        var r = t || "YYYY-MM-DDTHH:mm:ssZ",
          i = O.z(this),
          s = this.$H,
          u = this.$m,
          a = this.$M,
          o = n.weekdays,
          c = n.months,
          f = n.meridiem,
          h = function(t, n, i, s) {
            return t && (t[n] || t(e, r)) || i[n].slice(0, s)
          },
          d = function(t) {
            return O.s(s % 12 || 12, t, "0")
          },
          $ = f || function(t, e, n) {
            var r = 12 > t ? "AM" : "PM";
            return n ? r.toLowerCase() : r
          };
        return r.replace(y, (function(t, r) {
          return r || function(t) {
            switch (t) {
              case "YY":
                return String(e.$y).slice(-2);
              case "YYYY":
                return O.s(e.$y, 4, "0");
              case "M":
                return a + 1;
              case "MM":
                return O.s(a + 1, 2, "0");
              case "MMM":
                return h(n.monthsShort, a, c, 3);
              case "MMMM":
                return h(c, a);
              case "D":
                return e.$D;
              case "DD":
                return O.s(e.$D, 2, "0");
              case "d":
                return String(e.$W);
              case "dd":
                return h(n.weekdaysMin, e.$W, o, 2);
              case "ddd":
                return h(n.weekdaysShort, e.$W, o, 3);
              case "dddd":
                return o[e.$W];
              case "H":
                return String(s);
              case "HH":
                return O.s(s, 2, "0");
              case "h":
                return d(1);
              case "hh":
                return d(2);
              case "a":
                return $(s, u, !0);
              case "A":
                return $(s, u, !1);
              case "m":
                return String(u);
              case "mm":
                return O.s(u, 2, "0");
              case "s":
                return String(e.$s);
              case "ss":
                return O.s(e.$s, 2, "0");
              case "SSS":
                return O.s(e.$ms, 3, "0");
              case "Z":
                return i
            }
            return null
          }(t) || i.replace(":", "")
        }))
      }, m.utcOffset = function() {
        return 15 * -Math.round(this.$d.getTimezoneOffset() / 15)
      }, m.diff = function(e, r, d) {
        var l, $ = this,
          y = O.p(r),
          m = w(e),
          M = (m.utcOffset() - this.utcOffset()) * t,
          v = this - m,
          p = function() {
            return O.m($, m)
          };
        switch (y) {
          case h:
            l = p() / 12;
            break;
          case c:
            l = p();
            break;
          case f:
            l = p() / 3;
            break;
          case o:
            l = (v - M) / 6048e5;
            break;
          case a:
            l = (v - M) / 864e5;
            break;
          case u:
            l = v / n;
            break;
          case s:
            l = v / t;
            break;
          case i:
            l = v / 1e3;
            break;
          default:
            l = v
        }
        return d ? l : O.a(l)
      }, m.daysInMonth = function() {
        return this.endOf(c).$D
      }, m.$locale = function() {
        return g[this.$L]
      }, m.locale = function(t, e) {
        if (!t) return this.$L;
        var n = this.clone(),
          r = b(t, e, !0);
        return r && (n.$L = r), n
      }, m.clone = function() {
        return O.w(this.$d, this)
      }, m.toDate = function() {
        return new Date(this.valueOf())
      }, m.toJSON = function() {
        return this.isValid() ? this.toISOString() : null
      }, m.toISOString = function() {
        return this.$d.toISOString()
      }, m.toString = function() {
        return this.$d.toUTCString()
      }, e
    }(),
    k = _.prototype;
  return w.prototype = k, [
    ["$ms", r],
    ["$s", i],
    ["$m", s],
    ["$H", u],
    ["$W", a],
    ["$M", c],
    ["$y", h],
    ["$D", d]
  ].forEach((function(t) {
    k[t[1]] = function(e) {
      return this.$g(e, t[0], t[1])
    }
  })), w.extend = function(t, e) {
    return t.$i || (t(e, _, w), t.$i = !0), w
  }, w.locale = b, w.isDayjs = S, w.unix = function(t) {
    return w(1e3 * t)
  }, w.en = g[p], w.Ls = g, w.p = {}, w
}));