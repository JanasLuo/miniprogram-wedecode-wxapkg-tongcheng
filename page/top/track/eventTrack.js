require("../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.requestJson = exports.EventTrack = exports.TRACK_SWIPE_COUNT = void 0;
var r = function(e, t) {
    if (Array.isArray(e)) return e;
    if (Symbol.iterator in Object(e)) return function(e, t) {
      var r = [],
        n = !0,
        a = !1,
        i = void 0;
      try {
        for (var u, s = e[Symbol.iterator](); !(n = (u = s.next()).done) && (r.push(u.value), !t || r.length !== t); n = !0);
      } catch (e) {
        a = !0, i = e
      } finally {
        try {
          !n && s.return && s.return()
        } finally {
          if (a) throw i
        }
      }
      return r
    }(e, t);
    throw new TypeError("Invalid attempt to destructure non-iterable instance")
  },
  n = function() {
    function e(e, t) {
      for (var r = 0; r < t.length; r++) {
        var n = t[r];
        n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, n.key, n)
      }
    }
    return function(t, r, n) {
      return r && e(t.prototype, r), n && e(t, n), t
    }
  }(),
  a = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
    }
    return e
  },
  i = require("../utils/page"),
  u = require("../utils/util"),
  s = t(require("../utils/track")),
  o = (t(require("../utils/System")), require("./pages/index")),
  c = require("../stores/index"),
  l = t(require("./tack-events-1779075803649")),
  f = ["exposure", "click", "slide", "staytime"],
  g = (wx.tn.regeneratorRuntime, getApp()),
  d = a({}, o.trackDetail, o.trackOrder, o.trackList, o.trackSearch, o.trackCitySelect),
  y = (exports.TRACK_SWIPE_COUNT = Symbol("track_swipe_count"), exports.EventTrack = function() {
    function t() {
      ! function(e, t) {
        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
      }(this, t)
    }
    return n(t, null, [{
      key: "resetPage",
      value: function() {
        var e = (0, i.getCurrentPageUrl)();
        this._pageParams[e] = null
      }
    }, {
      key: "track",
      value: function(e, t) {
        if (e) try {
          e = e.toString();
          var r = this.getConfig(e);
          if (!r) return;
          var n = d[e],
            u = n ? n.bind(d) : null,
            o = this.getPageParams(),
            c = o.category,
            l = o.commonValue,
            g = "function" == typeof u ? u(t) : t,
            y = JSON.stringify(a({}, l, g));
          s.default.ev({
            pagename: (0, i.getCurrentPageUrlWithArgs)(),
            category: c,
            label: r.l,
            value: y,
            action: f[r.a]
          }, !0)
        } catch (e) {
          console.log("scenery track error", e)
        }
      }
    }, {
      key: "checkEvent",
      value: function(e) {
        try {
          if (!e) return;
          var t = e.mark.trackId;
          if (!t) return;
          var r = e.currentTarget && e.currentTarget.dataset ? e.currentTarget.dataset.track : null;
          t && this.track(t, r)
        } catch (e) {
          console.error("checkEvent error", e)
        }
      }
    }, {
      key: "getConfig",
      value: function(e) {
        return this._eventConfig ? this._eventConfig[e] : null
      }
    }, {
      key: "initConfig",
      value: (o = function(e) {
        return function() {
          var t = e.apply(this, arguments);
          return new Promise((function(e, r) {
            return function n(a, i) {
              try {
                var u = t[a](i),
                  s = u.value
              } catch (e) {
                return void r(e)
              }
              return u.done ? void e(s) : Promise.resolve(s).then((function(e) {
                n("next", e)
              }), (function(e) {
                n("throw", e)
              }))
            }("next")
          }))
        }
      }(e().mark((function t() {
        var r, n;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (!this._unionId) {
                e.next = 2;
                break
              }
              return e.abrupt("return");
            case 2:
              return e.prev = 2, e.next = 5, (0, u.getUnionid)();
            case 5:
              r = e.sent, n = r.unionId, this._unionId = n, e.next = 13;
              break;
            case 10:
              e.prev = 10, e.t0 = e.catch(2), console.error("track initConfig error", e.t0);
            case 13:
            case "end":
              return e.stop()
          }
        }), t, this, [
          [2, 10]
        ])
      }))), function() {
        return o.apply(this, arguments)
      })
    }, {
      key: "getCategory",
      value: function() {
        var e = (0, i.getCurrentPageUrl)(),
          t = "";
        return e.includes("/scenery/detail") ? t = "门票详情页2503" : e.includes("/scenery/order") ? t = "门票下单页2504" : e.includes("/scenery/list") ? t = "门票列表页2506" : e.includes("/scenery/search") ? t = "新版搜索页2509" : e.includes("/scenery/citySelect") && (t = "门票新版城市选择页"), t + "-同程小程序"
      }
    }, {
      key: "getNavBarSubPopAB",
      value: function() {
        var e = this;
        if (!this._abTestResultValue["20250908_WXhotelBubble"]) {
          var t = g.wlGlobalData.abTest_navBarSubPop;
          if (t) t.split(";").forEach((function(t) {
            var n = t.split(":"),
              a = r(n, 2),
              i = a[0],
              u = a[1];
            u && (e._abTestResultValue[i] = u)
          }))
        }
      }
    }, {
      key: "getAllAbTestValue",
      value: function() {
        return this.getNavBarSubPopAB(), this._abTestResultValue
      }
    }, {
      key: "setAbTestValue",
      value: function(e) {
        for (var t in e) this._abTestResultValue[t] || (this._abTestResultValue[t] = e[t])
      }
    }, {
      key: "getPageParams",
      value: function() {
        var e = (0, i.getCurrentPageUrl)();
        if (this.initPageParams(e), this._pageParams[e]) {
          this._pageParams[e].commonValue.POICityId !== this._cityId && (this._pageParams[e].commonValue.POICityId = this._cityId), this._pageParams[e].commonValue.unionId !== this._unionId && (this._pageParams[e].commonValue.unionId = this._unionId);
          var t = (0, c.getListStore)();
          if (e.includes("/scenery/list") && t.cityId) this._pageParams[e].commonValue.selectCityId = t.cityId;
          else if (e.includes("/scenery/search")) {
            var r = getCurrentPages(),
              n = (r[r.length - 1].searchStore || {}).businessType,
              a = "门票";
            2 === n ? a = "日游" : 3 === n && (a = "综合"), this._pageParams[e].commonValue.来源 = a
          }
        }
        return this._pageParams[e]
      }
    }, {
      key: "setCityId",
      value: function(e) {
        this._cityId = e
      }
    }, {
      key: "initPageParams",
      value: function(e) {
        var t = getCurrentPages(),
          r = t[t.length - 1].options,
          n = r.refid,
          a = r.refId,
          i = r.wxrefid,
          u = r.from,
          s = r.ch,
          o = r.if,
          c = r.of,
          l = r.sid,
          f = r.sceneryId,
          d = g.wlGlobalData.trackLocation || {},
          y = d.cityId,
          h = d.cityName,
          v = d.latitude,
          p = d.longitude;
        this._pageParams[e] = {
          category: this.getCategory(),
          commonValue: {
            unionId: this._unionId,
            fromTypeId: u,
            refId: n || a || i || "",
            if: o,
            of: c,
            ch: s,
            POIID: l || f,
            POICityId: this._cityId,
            lbsCityId: y,
            lbsCityName: h,
            latitude: v,
            longitude: p,
            ABTests: this.getAllAbTestValue()
          }
        }
      }
    }]), t;
    var o
  }());
y._eventConfig = l.default, y._pageParams = {}, y._unionId = "", y._cityId = "", y._abTestResultValue = {};
exports.requestJson = function(e) {
  var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 5e3;
  return new Promise((function(r, n) {
    wx.request({
      url: e,
      method: "GET",
      timeout: t,
      success: function(e) {
        r(e.data)
      },
      fail: function(e) {
        n(e)
      }
    })
  }))
};