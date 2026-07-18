var e = require("../../../../@babel/runtime/helpers/typeof");

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function r(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, r) {
      return function n(o, u) {
        try {
          var i = t[o](u),
            a = i.value
        } catch (e) {
          return void r(e)
        }
        return i.done ? void e(a) : Promise.resolve(a).then((function(e) {
          n("next", e)
        }), (function(e) {
          n("throw", e)
        }))
      }("next")
    }))
  }
}
var n = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
    }
    return e
  },
  o = "function" == typeof Symbol && "symbol" == e(Symbol.iterator) ? function(t) {
    return e(t)
  } : function(t) {
    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : e(t)
  },
  u = require("../../../../util/md5.js"),
  i = t(require("./state.js")),
  a = t(require("./storage.js")),
  c = require("./stateHelper.js"),
  s = t(require("../../../../util/common.js")),
  f = t(require("../../../../util/userInfo.js")),
  l = require("../../../flightcommon/wk/index"),
  g = t(require("../../../../util/regenerator-runtime")),
  d = t(require("../../../flightcommon/tq/tq"));
console.log(a.default), console.log(c.setStateAndLocal);
var p = {
  checkAuth: function(e, t) {
    var r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "加载中...",
      n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "授权失败，请重新授权";
    r && wx.showLoading({
      title: r,
      mask: !0
    }), f.default.getUnionid((function() {
      e && e()
    }), (function() {
      console.log("getUnionid failure"), r && wx.hideLoading(), n && wx.showToast({
        title: n,
        icon: "none",
        duration: 2e3,
        complete: function() {}
      }), t && t()
    }), !0)
  },
  clone: function(e) {
    var t;
    if ("object" == (void 0 === e ? "undefined" : o(e)))
      if (null === e) t = null;
      else if (e instanceof Array) {
      t = [];
      for (var r = 0, n = e.length; n > r; r++) t.push(this.clone(e[r]))
    } else
      for (var u in t = {}, e) t[u] = this.clone(e[u]);
    else t = e;
    return t
  },
  checkAge: function(e, t, r) {
    var n = e.substr(0, 4),
      o = e.substr(4, 2),
      u = e.substr(6, 2),
      i = "valid";
    if (-1 != e.indexOf("-1") && (n = e.substr(0, 4), o = e.substr(5, 2), u = e.substr(8, 2)), 1 > o || o > 12 || 1 > u || u > 31 || 1 > n || "" == o || "" == u || "" == n || (4 == o || 6 == o || 9 == o || 11 == o) && u > 30 ? i = "Invalid" : 2 == o ? (u > 29 || u > 28 && !this.lyear(n)) && (i = "Invalid") : (n > 9999 || 0 > n) && (i = "Invalid"), "valid" == i) {
      var a = new Date(Date.parse(t.replace(/-/g, "/"))),
        c = a.getDate(),
        s = a.getMonth(),
        f = a.getFullYear() - n,
        l = r ? u < parseInt(c) : u <= parseInt(c);
      return o == s + 1 && l || s >= o ? f = f : f -= 1, 0 == f && (f = f), f
    }
  },
  lyear: function(e) {
    return e % 4 == 0 && e % 100 != 0 || e % 400 == 0
  },
  uuid: function(e) {
    var t = this.getCurrentPageUrlWithArgs().traceid;
    return t || p.uuid1(e)
  },
  uuid1: function(e) {
    var t = (new Date).getTime();
    return "undefined" != typeof performance && "function" == typeof performance.now && (t += performance.now()), (e || "xxxxxxxx-xxxx-xxxx-yxxx-xxxxxxxxxxxx").replace(/[xy]/g, (function(e) {
      var r = (t + 16 * Math.random()) % 16 | 0;
      return t = Math.floor(t / 16), ("x" === e ? r : 3 & r | 8).toString(16)
    }))
  },
  getCurrentPageUrlWithArgs: function() {
    var e = getCurrentPages();
    if (e && e.length < 1) return {};
    var t = e[e.length - 1];
    return (t ? t.options : {}) || {}
  },
  formatOptions: function(e) {
    var t = "";
    for (var r in e) t += r + "=" + e[r] + "&";
    return t.slice(0, t.length - 1)
  },
  md5: function(e, t, r) {
    var n = r || "P7LW5I9ZLW15776X",
      o = "";
    return e && (o = t ? (0, u.md5)((0, u.md5)(e).toLocaleUpperCase() + n).toLocaleUpperCase() : (0, u.md5)((0, u.md5)(e) + n)), o
  },
  showToast: function(e, t, r, n) {
    wx.showToast({
      title: e,
      mask: t || !0,
      icon: r || "none",
      duration: n || 1500
    })
  },
  pageTrack: function() {
    var e = getCurrentPages();
    if (!(e && e.length < 1)) {
      var t = e[e.length - 1].route,
        r = i.default.prePageName,
        n = wx.tcUtil.getUser() || {};
      s.default.page(t, "2002", r, "", "", "", n.unionId), i.default.prePageName = t
    }
  },
  getStorageKey: function(e) {
    return e + "_" + (wx.tcUtil.getUser() || {}).unionId
  },
  wk: l.WuKongJS,
  getRefid: function(e) {
    return "319527329" === e ? "477490115" : e || "477490115"
  },
  checkChinese: function(e) {
    return !(!e || (e = e.replace(" ", ""), !/^[\u3400-\u9FFF]+$/.test(e)))
  },
  getDiffTimes: function(e, t) {
    var r = e || (new Date).getTime(),
      n = (t ? new Date(t.replace(/-/g, "/")).getTime() : (new Date).getTime()) - r;
    return n > 0 ? n : 0
  },
  intMToHM: function(e) {
    var t = e % 60;
    return t > 0 ? (e - t) / 60 == 0 ? t + "m" : (e - t) / 60 + "h" + t + "m" : 0 == t ? e / 60 + "h" : void 0
  },
  getAbData: function(e) {
    var t = this;
    return r(g.default.mark((function r() {
      var n;
      return g.default.wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return n = new Promise((function(t, r) {
              f.default.getAbTesting(e, (function(n) {
                if (n) {
                  var o = {};
                  e.forEach((function(e) {
                    o["" + e] = n[e] || "Z"
                  })), t(o)
                } else r(new Error("getABTest error"))
              }))
            })), t.abrupt("return", n.then((function(e) {
              return e
            })).catch((function(e) {
              return null
            })));
          case 2:
          case "end":
            return t.stop()
        }
      }), r, t)
    })))()
  },
  importAsync: function(e) {
    var t = this;
    return r(g.default.mark((function r() {
      var o, u, i, a, c;
      return g.default.wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return o = {
              pkgp: e,
              pkgretry: 0
            }, u = {}, i = Date.now(), t.prev = 1, t.next = 4, require.async(e);
          case 4:
            u = t.sent, a = Date.now(), o = n({}, o, {
              pkgr: 1,
              pkgm: "异步分包加载成功",
              pkgd: a - i
            }), t.next = 13;
            break;
          case 9:
            t.prev = 9, t.t0 = t.catch(1), c = Date.now(), o = n({}, o, {
              pkgr: 0,
              pkgm: t.t0.errMsg || t.t0.message || "异步分包加载失败",
              pkgd: c - i
            });
          case 13:
            return d.default.report(o), t.abrupt("return", u);
          case 15:
          case "end":
            return t.stop()
        }
      }), r, t, [
        [1, 9]
      ])
    })))()
  },
  updateRId: function() {
    var e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
    return (e || !i.default._rid) && (i.default._rid = this.uuid1()), i.default._rid
  }
};
module.exports = p;