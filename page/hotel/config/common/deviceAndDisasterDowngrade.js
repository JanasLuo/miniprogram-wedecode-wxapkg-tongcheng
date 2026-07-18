function e() {
  for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
  var n = i().$utils,
    o = n.get(e, "[1]") || {},
    r = o.codeflagChannel || o.codeflag,
    a = o.groupOrderId || o.campaignId || o.hasAdvanceCoupon || o.fromAdCoupon;
  return !r && !a
}

function t() {
  for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
  var n = i().$utils,
    o = n.get(e, "[2]");
  return !0 === n.get(o, "[0]")
}

function n(e) {
  return void 0 === e && (e = 0), g(this, void 0, void 0, (function() {
    var t, n, a, l, s, c, g, m;
    return d(this, (function(d) {
      switch (d.label) {
        case 0:
          return t = i(), n = wx.elong_utils, a = u(), l = n.get(a, "hotel.devDowngrade", null), s = n.get(a, "hotel_isdowngrade", null), c = n.get(a, f[0], null), l || s || c ? [2, !0] : v || "none" === t.$basicState.networkType ? [2, r(e)] : [4, n.to(w || (w = o((new h).getIfSwicthToH5(), 500)))];
        case 1:
          return g = d.sent(), m = g[0], g[1] || (v = !0, w = null), t.xlog("lib", {
            key: "initDowngradeStatus",
            value: {
              hotel_isdowngrade: n.get(a, "hotel_isdowngrade", null),
              hotel_devDowngrade: n.get(a, "hotel.devDowngrade", null),
              hotel_H5PageSwitch: m
            }
          }), null != m && 0 === e && n.set(a, f[e], m), [2, r(e)]
      }
    }))
  }))
}

function o(e, t) {
  return new Promise((function(n) {
    var o = null;
    e.then((function(e) {
      clearTimeout(o), n(e)
    })), o = setTimeout(n, t)
  }))
}

function r(e) {
  return void 0 === e && (e = 0), i().$utils.get(u(), f[e], !1)
}

function a(e, t, n, o, r) {
  void 0 === e && (e = "hotel-sky-list"), void 0 === t && (t = {}), void 0 === n && (n = []), void 0 === o && (o = "replace");
  var a = i(),
    u = a.$utils,
    l = ["asyncBehaviors", "__beforeEnterStatus__", "isPreload", "preload", "traceToken", "sugActInfo", "hotelName", "starLevel", "trafficInfo", "totalCommentCount", "commentDes", "commentScore", "commentPhrase", "picUrl", "tags", "hotelAddress", "businessAreaName", "nearestAreaPosition", "facilityItems", "saleData"],
    s = function() {
      var e = "";
      if (!u.isObject(t)) return e;
      var n = u.cloneJson(t);
      return Object.keys(n).forEach((function(e) {
        ("" === n[e] || /undefined|null|NaN/gi.test(e) || l.indexOf(e) > -1) && delete n[e]
      })), u.deepForEach(n, (function(e, t, n) {
        u.isString(e) && !u.isEncodedStr(e) && (n[t] = encodeURIComponent(e))
      })), u.JsonToQuery(c({}, n, {
        ref: "wxqbh5",
        noWxxcxHome: 1,
        noBackAPI: 1
      }))
    }(),
    g = u.JsonToQuery({
      dg: n.map((function(e) {
        return +e
      })).join(",")
    }),
    d = {
      "hotel-list": "#/list",
      "hotel-sky-list": "#/list",
      "hotel-detail": "#/detail",
      "hotel-sky-detail": "#/detail",
      "hotel-listmap": "#/hotelMap",
      "hotel-sky-orderdetail": "#/orderdetail"
    } [e] || "hotel-sky-list",
    h = "https://x.elong.com/wxhotelh5/?" + g + d,
    f = {
      name: "hotel-webview",
      query: {
        url: encodeURIComponent(h + "?" + s),
        hideShare: "1",
        from: "el"
      },
      complete: function() {
        r && r()
      }
    };
  return o && "unknown" !== o || (o = "replace"), a.xlog && a.xlog("lib", {
    key: "downgradeSucc",
    value: {
      h5Params: s,
      h5Search: g,
      h5Path: d,
      h5FullPath: h,
      routerMethod: o,
      query: f.query
    }
  }), a.$router[o](f)
}

function i() {
  return wx.tn.getShadowInstance()
}

function u() {
  return getApp().globalData
}

function l(e, t, n, o) {
  var r = i(),
    a = r.$utils,
    u = e.pageConf,
    l = u.__config,
    s = void 0 === l ? {} : l,
    g = u.__pageName,
    d = e.method,
    h = e.config,
    f = void 0 === h ? {} : h,
    m = e.name,
    p = Object.keys(s.ab || {}) || [],
    v = f.query || f.params || {},
    w = s.canSwitch;
  try {
    if (a.isFunction(w) && !1 === w.call(r, v)) return o && o();
    var y = void 0,
      _ = s.abBefore;
    if (a.isFunction(_) && (y = _(v)), p.length && !y) y = p.map((function(e) {
      var t, n = s.ab[e] || "";
      return r.abGroup(e).branchSync(((t = {})[n] = 1, t))
    })).filter((function(e) {
      return !!e
    })).length > 0;
    else y = !0;
    if (y && g) {
      if (d) return v.isSkyline = !0, r.$router[d](c({}, f, {
        name: g || m
      }));
      if (!t && !n && !o) return g
    }
  } catch (e) {
    console.error("@@@ switchPageError", e), r.xlog("switchPageError", e)
  }
  return o && o()
}
var s, c = function() {
    return wx.tn.tsCommon.__assign.apply("", arguments)
  },
  g = function() {
    return wx.tn.tsCommon.__awaiter.apply("", arguments)
  },
  d = function() {
    return wx.tn.tsCommon.__generator.apply("", arguments)
  },
  h = require("../../../../util/hotelSwicth").HotelSwicth,
  f = (wx.tn.regeneratorRuntime, ["hotel.H5PageSwitch", "hotel_isdowngrade"]),
  m = require("../../../hotelfw/core/common/getEnterOpts").getEnterOpts,
  p = [{
    pageName: ["hotel-sky-list"],
    rules: [e, t],
    rulesType: 0
  }, {
    pageName: ["hotel-sky-detail"],
    rules: [e, t],
    rulesType: 0
  }, {
    pageName: ["hotel-sky-orderdetail"],
    rules: [e, t],
    rulesType: 0
  }],
  v = !1,
  w = null;
module.exports = {
  isSkyShaLong: function() {
    return null != s ? s : s = !!i().$utils.get(m(), "key_app_launch_query.isWXShaLong")
  },
  calcRoutePageName: function e(t, n) {
    try {
      var o = wx.tn.findRouteConfig(t);
      if (o && o.pageConf) {
        var r = l(c({}, o, {
          config: {
            query: n
          }
        }));
        if (r) return e(r, n)
      }
    } catch (e) {}
    return t
  },
  getDowngradeStatusAsync: r,
  downgradeStatusKeys: f,
  gotoH5: a,
  switchPage: l,
  createPageConfig: function(e, t) {
    return {
      __switchPage: 1,
      __pageName: e,
      __config: t
    }
  },
  downgradeBeforeEnter: function(e, t, o, r) {
    return g(this, void 0, void 0, (function() {
      var u, s, c, g, h, f, m, v, w, y, _;
      return d(this, (function(d) {
        switch (d.label) {
          case 0:
            return u = i().$utils, s = u.to(n(0)), c = u.to(n(1)), [4, s];
          case 1:
            return g = d.sent()[0], h = void 0 !== g && g, [4, c];
          case 2:
            return f = d.sent()[0], m = [h, void 0 !== f && f], v = u.get(e, "config.query", u.get(e, "config.params", {})), w = u.get(e, "name", ""), y = function(e, t, n) {
              void 0 === e && (e = ""), void 0 === t && (t = {}), void 0 === n && (n = []);
              var o = i().$utils,
                r = !1;
              return /true/gi.test(n) ? (p.forEach((function(a) {
                var i = a.pageName.includes(e);
                if (i) {
                  var u = a.rulesType || 0,
                    l = a.rules.map((function(r) {
                      return o.isFunction(r) && r(e, t, n) || !1
                    })),
                    s = 0 === u ? /true/gi.test(l) : !/false/gi.test(l);
                  r = i && s
                }
              })), r) : r
            }(w, v, m), _ = u.get(e, "method", "replace"), i().$api.setCache("_downgradeTime", Date.now()), u.get(e, "pageConf.__switchPage") && !y ? [2, l(e, t, o, r)] : y && "preload" !== _ ? [2, a(w, v, m, _)] : [2, r && r()]
        }
      }))
    }))
  }
};