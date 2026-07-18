var e = require("../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function a(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, a) {
      return function r(n, i) {
        try {
          var u = t[n](i),
            o = u.value
        } catch (e) {
          return void a(e)
        }
        return u.done ? void e(o) : Promise.resolve(o).then((function(e) {
          r("next", e)
        }), (function(e) {
          r("throw", e)
        }))
      }("next")
    }))
  }
}

function r() {
  var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
    t = "";
  return Object.keys(e).forEach((function(a) {
    t += e[a] ? a + ":" + e[a] + "^" : a + "^"
  })), t
}
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var n = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var a = arguments[t];
      for (var r in a) Object.prototype.hasOwnProperty.call(a, r) && (e[r] = a[r])
    }
    return e
  },
  i = function() {
    function e(e, t) {
      for (var a = 0; a < t.length; a++) {
        var r = t[a];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r)
      }
    }
    return function(t, a, r) {
      return a && e(t.prototype, a), r && e(t, r), t
    }
  }(),
  u = t(require("../../../util/common")),
  o = t(require("./navigation")),
  l = t(require("./User")),
  c = t(require("./page")),
  d = (wx.tn.regeneratorRuntime, getApp()),
  s = {},
  f = function() {
    function t() {
      ! function(e, t) {
        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
      }(this, t)
    }
    return i(t, null, [{
      key: "setCommonData",
      value: function(e) {
        var t = e.key,
          a = e.val;
        s[t] = a
      }
    }, {
      key: "ev",
      value: (p = a(e().mark((function a(r) {
        var i, l = r.pagename,
          c = r.productCode,
          d = void 0 === c ? 2003 : c,
          s = r.label,
          f = r.value,
          p = r.category,
          g = r.action,
          v = r.expandfield,
          h = r.rpagename,
          y = r.pagestate,
          m = r.pagedetail,
          b = r.innerRefid,
          w = r.eventid,
          x = r.orgpagename,
          k = r.immediately,
          O = r.getData,
          C = r.leadlabel,
          P = r.rid,
          N = r.rname,
          I = r.rcity,
          j = r.orderid,
          D = r.ch,
          L = r.of,
          q = r.inf,
          G = r.abtestkey,
          M = r.rcityid,
          U = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (i = o.default.getCurrentUrl.call(this), l = l || i, o.default.getLastPage().route && o.default.getLastPage().route.indexOf("page/home/ordernew/indents/projects/projects") >= 0 && !b && (b = "2000009925"), -1 == l.indexOf("wxrefid") && b && (l += "&wxrefid=" + b), D = D ? o.default.getNewCh.call(this, D) : o.default.readCh.call(this), q = o.default.getIf.call(this), L = o.default.getOf.call(this), f = f || "^", U) {
                e.next = 14;
                break
              }
              return e.t0 = f, e.next = 12, t.publicTrackData(i, f);
            case 12:
              e.t1 = e.sent, f = e.t0 + e.t1;
            case 14:
              u.default.ev(l, d, s, f, p || "微信同程入口-小程序", g, JSON.stringify(n({}, v, {
                ch: D,
                of: L,
                inf: q
              })), h, y, m, b, w, x, k, O, C, P, N, I, j, D, L, q, G, M);
            case 15:
            case "end":
              return e.stop()
          }
        }), a, this)
      }))), function(e) {
        return p.apply(this, arguments)
      })
    }, {
      key: "detailEv",
      value: function() {
        var n = a(e().mark((function a(n) {
          var i = n.pagename,
            u = n.label,
            o = void 0 === u ? "景点详情页" : u,
            l = n.value,
            d = void 0 === l ? {} : l,
            s = n.action,
            f = n.ch;
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                t.ev({
                  pagename: i || c.default.getCurrentPageUrlWithArgs(),
                  productCode: 2003,
                  label: o,
                  value: "^" + r(d),
                  action: s,
                  ch: f
                });
              case 1:
              case "end":
                return e.stop()
            }
          }), a, this)
        })));
        return function(e) {
          return n.apply(this, arguments)
        }
      }()
    }, {
      key: "page",
      value: function() {
        var r = a(e().mark((function a(r) {
          var i, l = r.pagename,
            c = r.productCode,
            d = void 0 === c ? 2003 : c,
            s = r.orgpagename,
            f = r.resourceid,
            p = r.serialid,
            g = r.prepayid,
            v = r.unionid,
            h = r.innerRefid,
            y = r.expandfield,
            m = r.adaid,
            b = r.rpagename,
            w = r.pagestate,
            x = r.pagedetail,
            k = r.immediately,
            O = r.getData,
            C = r.category,
            P = r.action,
            N = r.label,
            I = r.leadlabel,
            j = r.value,
            D = r.rname,
            L = r.rcity,
            q = r.ch,
            G = r.of,
            M = r.inf,
            U = r.abtestkey,
            R = r.rcityid,
            S = r.hotelImmediately;
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                return i = o.default.getCurrentUrl.call(this), l = l || i, o.default.getLastPage().route && o.default.getLastPage().route.indexOf("page/home/ordernew/indents/projects/projects") >= 0 && !h && (h = "2000009925"), h = h || "2000009925", -1 == l.indexOf("wxrefid") && h && (l += "&wxrefid=" + h), q = o.default.readCh.call(this), M = o.default.getIf.call(this), G = o.default.getOf.call(this), j = j || "^", e.t0 = j, e.next = 12, t.publicTrackData(i, j);
              case 12:
                e.t1 = e.sent, j = e.t0 + e.t1, u.default.page(l, d, s, f, p, g, v, h, JSON.stringify(n({}, y, {
                  ch: q,
                  of: G,
                  inf: M
                })), m, b, w, x, k, O, C, P, N, I, j, D, L, q, G, M, U, R, S);
              case 15:
              case "end":
                return e.stop()
            }
          }), a, this)
        })));
        return function(e) {
          return r.apply(this, arguments)
        }
      }()
    }, {
      key: "publicTrackData",
      value: (f = a(e().mark((function t(a, n) {
        var i, u, o, c, f, p, g, v, h, y, m, b, w, x, k, O, C, P;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return i = l.default.getUserIsLocal(a), u = "用户本异地:" + i + "^", e.next = 4, l.default.getNewMember();
            case 4:
              return o = e.sent, c = o ? "BG新老客:" + (o.isSceneryNew ? "新客" : "老客") + "^集团新老客:" + (o.isGroupNew ? "新客" : "老客") + "^" : "BG新老客:^集团新老客:^", e.next = 8, l.default.getPOILocal(a);
            case 8:
              return f = e.sent, p = "POI本异地:" + f + "^", g = /unionid/i.test(n) ? "" : "unionId:" + l.default.unionId + "^", v = r(s), h = {
                isNewMember: o && o.isSceneryNew,
                isNewLocal: i || "未知"
              }, d.wlGlobalData.localMember = h, y = d.wlGlobalData.trackLocation || {}, m = y.cityName, b = void 0 === m ? "" : m, w = y.cityId, x = void 0 === w ? "" : w, k = y.latitude, O = void 0 === k ? "" : k, C = y.longitude, P = r({
                lbsCityId: x,
                lbsCityName: b,
                latitude: O,
                longitude: void 0 === C ? "" : C
              }), e.abrupt("return", u + p + c + g + v + P);
            case 17:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), function(e, t) {
        return f.apply(this, arguments)
      })
    }]), t;
    var f, p
  }();
exports.default = f;