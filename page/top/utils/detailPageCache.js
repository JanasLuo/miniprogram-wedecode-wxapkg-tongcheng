var e = require("../../../@babel/runtime/helpers/regeneratorRuntime");

function r(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function t(e) {
  return function() {
    var r = e.apply(this, arguments);
    return new Promise((function(e, t) {
      return function n(a, o) {
        try {
          var u = r[a](o),
            i = u.value
        } catch (e) {
          return void t(e)
        }
        return u.done ? void e(i) : Promise.resolve(i).then((function(e) {
          n("next", e)
        }), (function(e) {
          n("throw", e)
        }))
      }("next")
    }))
  }
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.getDetailSceneryInfo = exports.goDetailWithPreload = void 0;
var n, a = Object.assign || function(e) {
    for (var r = 1; r < arguments.length; r++) {
      var t = arguments[r];
      for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n])
    }
    return e
  },
  o = r(require("./api")),
  u = (r(require("./util")), r(require("./navigation"))),
  i = require("./preFetch"),
  c = r(require("./User")),
  s = "scenery_detail_cache",
  l = (exports.goDetailWithPreload = function(e, r) {
    if (e) {
      l(e, "1.0.2"), (0, i.preFetchHotelData)(a({}, r, {
        wxrefid: u.default.getRefid()
      }));
      var t = a({}, r, {
        preloadData: "1"
      });
      u.default.go({
        url: "/page/top/pages/scenery/detail/detail",
        params: t
      })
    }
  }, exports.getDetailSceneryInfo = (n = t(e().mark((function r(t, n, a, o) {
    var i;
    return e().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          if (a) {
            e.next = 4;
            break
          }
          return e.next = 3, l(t, n);
        case 3:
          return e.abrupt("return", e.sent);
        case 4:
          if (!(i = d(t))) {
            e.next = 8;
            break
          }
          return l(t, n, !1, o), e.abrupt("return", i);
        case 8:
          if ("1" === u.default.getOptions().preloadData) {
            e.next = 14;
            break
          }
          return e.next = 13, l(t, n);
        case 13:
          return e.abrupt("return", e.sent);
        case 14:
          return e.next = 16, Promise.race([f(t), l(t, n, !0, o)]);
        case 16:
          return e.abrupt("return", e.sent);
        case 17:
        case "end":
          return e.stop()
      }
    }), r, void 0)
  }))), function(e, r, t, a) {
    return n.apply(this, arguments)
  }), function() {
    var r = t(e().mark((function r(t, n) {
      var a, u, i, s, l, f, d, v, g = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        h = arguments[3];
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return a = getApp(), u = a.wlGlobalData.trackLocation || {}, i = u.longitude, s = u.latitude, i && s || (l = wx.getStorageSync("scenery_location")) && l.longitude && l.latitude && (i = l.longitude, s = l.latitude), e.next = 6, c.default.getUnionid();
          case 6:
            return f = e.sent, d = {
              resourceId: t,
              apiVersion: n,
              unionId: f,
              userBaiduLon: i || "",
              userBaiduLat: s || "",
              localDateTime: wx.tcDate().format("YYYY-MM-DD HH:mm:ss")
            }, e.prev = 8, e.next = 11, o.default.getSceneryBaseInfo({
              params: d
            });
          case 11:
            if (!(v = e.sent) || !v.content) {
              e.next = 16;
              break
            }
            return g ? setTimeout((function() {
              p(t, v.content)
            }), 200) : p(t, v.content), "function" == typeof h && h(v.content), e.abrupt("return", v.content);
          case 16:
            e.next = 21;
            break;
          case 18:
            e.prev = 18, e.t0 = e.catch(8), console.error("fetchSceneryInfo error", e.t0);
          case 21:
            return e.abrupt("return", null);
          case 22:
          case "end":
            return e.stop()
        }
      }), r, void 0, [
        [8, 18]
      ])
    })));
    return function(e, t) {
      return r.apply(this, arguments)
    }
  }()),
  f = function(e) {
    return new Promise((function(r, t) {
      var n = 0,
        a = setInterval((function() {
          var o = d(e);
          return o ? (clearInterval(a), void r(o)) : void(++n >= 200 && (clearInterval(a), t(new Error("等待预加载数据超时timeout"))))
        }), 80)
    }))
  },
  p = function(e, r) {
    try {
      var t = Date.now(),
        n = t - 3e5,
        o = wx.getStorageSync(s) || [];
      Array.isArray(o) || (o = []), o = o.filter((function(r) {
        return r.__sid !== e && r.__cacheTime > n
      })).slice(0, 9);
      var u = a({}, r, {
        __sid: e,
        __cacheTime: t
      });
      o.unshift(u), wx.setStorageSync(s, o)
    } catch (e) {
      console.error("setStorage error", e)
    }
  },
  d = function(e) {
    if (!e) return null;
    try {
      var r = wx.getStorageSync(s) || [];
      if (!Array.isArray(r)) return null;
      var t = Date.now() - 3e5;
      return r.find((function(r) {
        return r && r.__sid === e && r.__cacheTime > t
      }))
    } catch (e) {
      return console.error("getCacheItem error", e), null
    }
  };