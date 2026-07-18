var e, t = function(e, t) {
    if (Array.isArray(e)) return e;
    if (Symbol.iterator in Object(e)) return function(e, t) {
      var r = [],
        a = !0,
        n = !1,
        o = void 0;
      try {
        for (var i, l = e[Symbol.iterator](); !(a = (i = l.next()).done) && (r.push(i.value), !t || r.length !== t); a = !0);
      } catch (e) {
        n = !0, o = e
      } finally {
        try {
          !a && l.return && l.return()
        } finally {
          if (n) throw o
        }
      }
      return r
    }(e, t);
    throw new TypeError("Invalid attempt to destructure non-iterable instance")
  },
  r = require("../../../flightcommon/tq/tq"),
  a = require("../../../flight/fcommon/scripts/api"),
  n = require("./commonscript"),
  o = require("dataservice"),
  i = (e = o) && e.__esModule ? e : {
    default: e
  },
  l = [];
module.exports = {
  fPreload: function(e) {
    var o = getApp();
    l.length && (l.map((function(e) {
      e.__request ? e.__request.abort && e.__request.abort() : e.__hasAbort = !0
    })), l = []);
    var c = (0, n.calendarListHandler)(e.DepartureDate),
      d = e.NameType.split(","),
      u = t(d, 2),
      p = u[0],
      s = u[1],
      f = {
        dcc: e.DepartureCityCode,
        acc: e.ArrivalCityCode,
        ddate: e.DepartureDate,
        pt: e.IsBaby || 0,
        cabin: e.cabin,
        entrance: 11,
        pc: {
          sd: c[0].date || "",
          ed: c[c.length - 1].date || ""
        },
        depAirport: null,
        arrAirport: null
      },
      h = 2 == p ? e.Departure : "",
      m = 2 == p ? e.DepartureName : "",
      b = 2 == s ? e.Arrival : "",
      y = 2 == s ? e.ArrivalName : "";
    h && m && (f.depAirport = {
      code: h,
      name: m
    }), b && y && (f.arrAirport = {
      code: b,
      name: y
    });
    var g = "000";
    e.an && (g = e.an.toString() + e.cn.toString() + e.baby.toString(), f.passengerInfo = {
      adultCount: e.an,
      childCount: e.cn,
      infantCount: e.baby
    }), o.flightGlobalData.cachePreload = null, i.default._setToken(f, (function(e, t) {
      var n = {
        __hasAbort: !1,
        url: a.book1UrlApi.fetchPreList,
        data: e,
        noMonitor: !1,
        header: t,
        projectId: 1,
        timeout: 8e3,
        method: "POST",
        $strategy: {
          none: !0
        },
        success: function(e) {
          if (e.data && 200 === e.statusCode) {
            var r = e.data.body || {};
            if ("{}" == JSON.stringify(r)) return;
            var a = r.dd && r.dd.replace(/-/g, "/") || "",
              n = r.d + h + r.a + b + f.pt + g + new Date(a).getTime();
            o.flightGlobalData.cachePreload = {
              preloadTime: (new Date).getTime() + (r.cto || 6e4),
              preloadData: e.data,
              preloadKey: n,
              preloadTracerid: t && t.tctracerid || ""
            }
          }
        },
        fail: function() {
          o.flightGlobalData.cachePreload = null
        },
        complate: function() {}
      };
      (0, r.request)(n), l.push(n)
    }))
  }
};