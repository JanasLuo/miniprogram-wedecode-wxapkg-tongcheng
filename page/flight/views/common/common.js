var t = function(t, n) {
    if (Array.isArray(t)) return t;
    if (Symbol.iterator in Object(t)) return function(t, n) {
      var r = [],
        e = !0,
        c = !1,
        a = void 0;
      try {
        for (var o, i = t[Symbol.iterator](); !(e = (o = i.next()).done) && (r.push(o.value), !n || r.length !== n); e = !0);
      } catch (t) {
        c = !0, a = t
      } finally {
        try {
          !e && i.return && i.return()
        } finally {
          if (c) throw a
        }
      }
      return r
    }(t, n);
    throw new TypeError("Invalid attempt to destructure non-iterable instance")
  },
  n = wx.tcUtil.get,
  r = function(t, n) {
    return wx.tcUtil.get(t, n, "")
  };
module.exports = {
  nearUrlParamsHandler: function(t, r, e, c, a, o, i, f) {
    var u = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : "",
      d = t.fcn,
      l = t.tcn,
      y = t.ntp,
      s = t.fcc,
      h = t.tcc,
      g = t.dcc || n(t, "nf.dcc", ""),
      m = t.acc || n(t, "nf.acc", ""),
      v = t.dac || n(t, "nf.dpc", ""),
      p = t.aac || n(t, "nf.apc", ""),
      C = t.dcn || n(t, "nf.dcn", ""),
      b = t.acn || n(t, "nf.acn", "");
    return {
      fromCode: v,
      toCode: p,
      fromCity: C,
      toCity: b,
      dcn: C,
      acn: b,
      fromcitycode: g,
      tocitycode: m,
      date: r,
      backDate: e,
      childticket: c,
      refid: a,
      fromNear: 1,
      nearType: y,
      nearCity: "NO" == y ? d : l,
      nearCityCode: "NO" == y ? s : h,
      an: o,
      cn: i,
      baby: f,
      strategyId: u
    }
  },
  positionRecommendParamsHandler: function(t, n, r, e) {
    var c = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
      a = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "",
      o = t.dcc,
      i = t.dcn,
      f = t.acc,
      u = t.acn;
    return {
      fromCode: o,
      toCode: f,
      fromCity: i,
      toCity: u,
      dcn: i,
      acn: u,
      fromcitycode: o,
      tocitycode: f,
      date: n,
      backDate: r,
      childticket: e,
      refid: c,
      positionRecommendClicked: 1,
      strategyId: a
    }
  },
  takeChildBaby: function(t) {
    return {
      "0,0": 0,
      "1,0": 1,
      "0,1": 2,
      "1,1": 3
    } [t] || 0
  },
  initNearData: function(t, n) {
    var r = n.hasAirPort,
      e = void 0 === r ? "" : r,
      c = n.fromCity,
      a = n.toCity,
      o = n.dcn,
      i = n.acn,
      f = e && e.split(","),
      u = f && f[0] ? parseInt(f[0], 10) : 0,
      d = f && f[1] ? parseInt(f[1], 10) : 0;
    return t.map((function(t) {
      return 0 == u ? t.fcn = o || c : u > 1 && (t.fcn = c), 0 == d ? t.tcn = i || a : d > 1 && (t.tcn = a), t
    }))
  },
  calendarLinkAge: function(t, n) {
    var r = t.date,
      e = t.backDate,
      c = t.an,
      a = t.cn,
      o = t.baby;
    c = c || 1, a = +a || 0, o = +o || 0;
    try {
      var i = getCurrentPages();
      i[0].route.indexOf("page/home/index/index") >= 0 && (n ? i[0].listSetReturnDate({
        type: 0,
        goDate: r,
        backDate: e
      }) : i[0].listSetHomeDate({
        type: 1,
        fromDate: r,
        toDate: e,
        flightABCArr: [c, a, o]
      }))
    } catch (t) {}
  },
  chunk: function(t, n) {
    return Array.from({
      length: Math.ceil(t.length / n)
    }, (function(r, e) {
      return t.slice(e * n, e * n + n)
    }))
  },
  orderBy: function(n, e, c) {
    return [].concat(function(t) {
      if (Array.isArray(t)) {
        for (var n = 0, r = Array(t.length); n < t.length; n++) r[n] = t[n];
        return r
      }
      return Array.from(t)
    }(n)).sort((function(n, a) {
      return e.reduce((function(e, o, i) {
        if (0 === e) {
          var f = c && "desc" === c[i] ? [r(a, o), r(n, o)] : [r(n, o), r(a, o)],
            u = t(f, 2),
            d = u[0],
            l = u[1];
          e = d > l ? 1 : l > d ? -1 : 0
        }
        return e
      }), 0)
    }))
  },
  getOutNotices: function(t) {
    var n = [];
    if (t) {
      var r = t.sns,
        e = t.cns;
      r && r.length && r.forEach((function(t) {
        t && t.nts && t.nts.length && (n = n.concat(t.nts))
      })), e && e.length && (n = n.concat(e))
    }
    return n
  },
  getNoticeLayerTitle: function(t, n) {
    function r(t, n, r) {
      var e = t;
      return t.length > n && (e = t.substring(0, r) + "..."), e
    }
    return t.length + n.length > 6 ? r(t, 3, 2) + "-" + r(n, 3, 2) : t + "-" + n
  }
};