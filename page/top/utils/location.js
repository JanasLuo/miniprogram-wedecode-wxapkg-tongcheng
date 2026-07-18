var e = require("../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function r(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, r) {
      return function n(a, i) {
        try {
          var u = t[a](i),
            o = u.value
        } catch (e) {
          return void r(e)
        }
        return u.done ? void e(o) : Promise.resolve(o).then((function(e) {
          n("next", e)
        }), (function(e) {
          n("throw", e)
        }))
      }("next")
    }))
  }
}

function n(e) {
  if (!e) return "";
  var t = e.split(",");
  return t.length > 1 && t[1] || "1"
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.startLocation = exports.getLocationInfo = exports.getCityNameById = exports.getCityByQuery = exports.DEFAULT_LOCATION = void 0;
exports.getCityByQuery = (a = r(e().mark((function t() {
  var r, n, a, o, s, d = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
  return e().wrap((function(e) {
    for (;;) switch (e.prev = e.next) {
      case 0:
        if (r = "", n = "", e.prev = 2, a = c.default.getOptions(), !(o = a.cityId)) {
          e.next = 11;
          break
        }
        if (r = String(o || ""), d) {
          e.next = 11;
          break
        }
        return e.next = 10, i(r);
      case 10:
        n = e.sent;
      case 11:
        if (r) {
          e.next = 16;
          break
        }
        return e.next = 14, u();
      case 14:
        (s = e.sent) && s.longitude && (r = s.cityId, n = s.cityName);
      case 16:
        e.next = 21;
        break;
      case 18:
        e.prev = 18, e.t0 = e.catch(2), console.log("getCityByQuery error", e.t0);
      case 21:
        return r || (r = l.id, n = l.name), e.abrupt("return", {
          id: r,
          name: n
        });
      case 23:
      case "end":
        return e.stop()
    }
  }), t, this, [
    [2, 18]
  ])
}))), function() {
  return a.apply(this, arguments)
});
var a, i = exports.getCityNameById = function() {
    var t = r(e().mark((function t(r) {
      var n;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, s.default.getCityInfoV2({
              params: {
                ids: r
              }
            });
          case 2:
            if (!((n = e.sent) && n.Body && n.Body[0])) {
              e.next = 7;
              break
            }
            return e.abrupt("return", n.Body[0].name);
          case 7:
            return e.abrupt("return", "");
          case 8:
          case "end":
            return e.stop()
        }
      }), t, this)
    })));
    return function(e) {
      return t.apply(this, arguments)
    }
  }(),
  u = exports.getLocationInfo = function() {
    var t = r(e().mark((function t() {
      var r, a, i, u, c, s, d, p, l, y, x, m, g, h, v, b, w, I = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3e5,
        k = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (!((r = wx.getStorageSync(f)) && r.time && Date.now() - r.time < I)) {
              e.next = 3;
              break
            }
            return e.abrupt("return", r);
          case 3:
            if (!((a = wx.getStorageSync("commonLocationCache")) && a.data && a.data.Id && a.times && Date.now() - a.times < I)) {
              e.next = 7;
              break
            }
            return i = a.data, u = i.Id, c = i.Name, s = i.longitude, d = i.latitude, p = i.detail, l = i.Pid_path, e.abrupt("return", {
              cityId: u,
              cityName: c,
              longitude: s,
              latitude: d,
              countryId: n(l),
              address: p ? p.formatted_addresses : "",
              time: a.times
            });
          case 7:
            return y = null, e.next = 10, o(k);
          case 10:
            return (x = e.sent) && x.Id && (m = x.Id, g = x.Name, h = x.longitude, v = x.latitude, b = x.detail, w = x.Pid_path, y = {
              cityId: m,
              cityName: g,
              longitude: h,
              latitude: v,
              countryId: n(w),
              address: b ? b.formatted_addresses : "",
              time: Date.now()
            }, wx.setStorageSync(f, y)), e.abrupt("return", y);
          case 13:
          case "end":
            return e.stop()
        }
      }), t, this)
    })));
    return function() {
      return t.apply(this, arguments)
    }
  }(),
  o = exports.startLocation = function() {
    var t = r(e().mark((function t() {
      var r = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (r) {
              e.next = 6;
              break
            }
            return e.next = 3, (0, p.getLocationAuth)(!0);
          case 3:
            if (e.sent) {
              e.next = 6;
              break
            }
            return e.abrupt("return", null);
          case 6:
            return e.abrupt("return", new Promise((function(e) {
              d.default.location({
                type: "gcj02",
                cache: 3600,
                showPrivacy: !1,
                timeout: 2,
                callback: function(t) {
                  e(t)
                }
              })
            })));
          case 7:
          case "end":
            return e.stop()
        }
      }), t, this)
    })));
    return function() {
      return t.apply(this, arguments)
    }
  }(),
  c = t(require("./navigation")),
  s = t(require("./api")),
  d = t(require("../../../util/location")),
  p = require("./proxy"),
  f = (wx.tn.regeneratorRuntime, "scenery_location"),
  l = exports.DEFAULT_LOCATION = {
    id: "53",
    name: "北京",
    success: !1,
    isMiniCache: !1
  };