function t(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}

function e(t) {
  return function() {
    var e = t.apply(this, arguments);
    return new Promise((function(t, r) {
      return function a(o, i) {
        try {
          var n = e[o](i),
            c = n.value
        } catch (t) {
          return void r(t)
        }
        return n.done ? void t(c) : Promise.resolve(c).then((function(t) {
          a("next", t)
        }), (function(t) {
          a("throw", t)
        }))
      }("next")
    }))
  }
}
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var r = function(t, e) {
    if (Array.isArray(t)) return t;
    if (Symbol.iterator in Object(t)) return function(t, e) {
      var r = [],
        a = !0,
        o = !1,
        i = void 0;
      try {
        for (var n, c = t[Symbol.iterator](); !(a = (n = c.next()).done) && (r.push(n.value), !e || r.length !== e); a = !0);
      } catch (t) {
        o = !0, i = t
      } finally {
        try {
          !a && c.return && c.return()
        } finally {
          if (o) throw i
        }
      }
      return r
    }(t, e);
    throw new TypeError("Invalid attempt to destructure non-iterable instance")
  },
  a = t(require("../../../../../../util/regenerator-runtime")),
  o = t(require("../../../../fcommon/scripts/api"));
exports.default = Behavior({
  data: {
    showCollectBase: !1,
    clickLock: !1
  },
  methods: {
    toggleFavorite: function(t) {
      var e = wx.tcUtil.get(t, "currentTarget.dataset", {}),
        r = e.flight,
        a = e.findex,
        o = e.cindex;
      r && (r.isCollected ? this.favoriteDelete(r, a, o) : this.favoriteAdd(r, a, o))
    },
    favoriteAdd: function(t, i, n) {
      var c = this;
      return e(a.default.mark((function e() {
        var s, d, u, l, f, h;
        return a.default.wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (!c.data.clickLock) {
                e.next = 2;
                break
              }
              return e.abrupt("return");
            case 2:
              return c.data.clickLock = !0, s = c.data.searchParams, d = {
                flightNo: t.fn,
                departureCityCode: s.fromcitycode,
                departureAirportCode: t.dac,
                departureTime: t.dt,
                arrivalCityCode: s.tocitycode,
                arrivalAirportCode: t.aac,
                ticketPrice: t.newLps.dps && t.newLps.dps.mdp || t.atp
              }, e.next = 7, c.ds.requestPromise(o.default.common.favoriteAdd, d);
            case 7:
              u = e.sent, l = r(u, 2), l[0], (f = l[1]) && f.data && f.data.success ? (c.updateCollectStatus(i, n, !0), c.favoriteToast(), c.htTrackB1wb(388, {
                fn: t.fn
              })) : (h = wx.tcUtil.get(f, "data.displayMessage", ""), c.failedToast(h)), c.data.clickLock = !1;
            case 11:
            case "end":
              return e.stop()
          }
        }), e, c)
      })))()
    },
    favoriteDelete: function(t, i, n) {
      var c = this;
      return e(a.default.mark((function e() {
        var s, d, u, l;
        return a.default.wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (!c.data.clickLock) {
                e.next = 2;
                break
              }
              return e.abrupt("return");
            case 2:
              return c.data.clickLock = !0, s = {
                flightNo: t.fn,
                departureTime: t.dt
              }, e.next = 6, c.ds.requestPromise(o.default.common.favoriteDelete, s);
            case 6:
              d = e.sent, u = r(d, 2), u[0], (l = u[1]) && l.data && l.data.success ? (c.updateCollectStatus(i, n, !1), c.favoriteHideToast(), wx.showToast({
                title: "已取消收藏",
                mask: !1,
                icon: "none",
                duration: 1500
              }), c.htTrackB1wb(389, {
                fn: t.fn
              })) : c.failedToast(), c.data.clickLock = !1;
            case 10:
            case "end":
              return e.stop()
          }
        }), e, c)
      })))()
    },
    updateCollectStatus: function(t, e, r) {
      wx.tcUtil.get(this.data, "flightListArr[" + t + "][" + e + "]") && this.$setData(function(t, e, r) {
        return e in t ? Object.defineProperty(t, e, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : t[e] = r, t
      }({}, "flightListArr[" + t + "][" + e + "].isCollected", r))
    },
    failedToast: function(t) {
      this.favoriteHideToast(), wx.showToast({
        title: t || "网络超时，请重试",
        mask: !1,
        icon: "none",
        duration: 1500
      })
    },
    favoriteToast: function() {
      var t = this.selectComponent("#collectionCom");
      t && t.showToast && t.showToast()
    },
    favoriteHideToast: function() {
      var t = this.selectComponent("#collectionCom");
      t && t.hideToast && t.hideToast()
    },
    collectionOnShow: function() {
      var t = this.data.searchParams || {},
        e = t.fromcitycode,
        r = t.tocitycode,
        a = t.date;
      this.htTrackB1wb(305, {
        fromcitycode: e,
        tocitycode: r,
        date: a
      })
    },
    collectionOnClick: function() {
      var t = this.data.searchParams || {},
        e = t.fromcitycode,
        r = t.tocitycode,
        a = t.date;
      this.htTrackB1wb(306, {
        fromcitycode: e,
        tocitycode: r,
        date: a
      })
    },
    openCollectGuide: function() {
      var t = this.selectComponent("#collectionCom");
      t && t.openCollectGuide && t.openCollectGuide()
    }
  }
});