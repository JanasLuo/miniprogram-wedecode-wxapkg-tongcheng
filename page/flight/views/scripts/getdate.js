var t = require("../../../../@babel/runtime/helpers/regeneratorRuntime");
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e, r = function(t, e) {
    if (Array.isArray(t)) return t;
    if (Symbol.iterator in Object(t)) return function(t, e) {
      var r = [],
        n = !0,
        i = !1,
        a = void 0;
      try {
        for (var o, u = t[Symbol.iterator](); !(n = (o = u.next()).done) && (r.push(o.value), !e || r.length !== e); n = !0);
      } catch (t) {
        i = !0, a = t
      } finally {
        try {
          !n && u.return && u.return()
        } finally {
          if (i) throw a
        }
      }
      return r
    }(t, e);
    throw new TypeError("Invalid attempt to destructure non-iterable instance")
  },
  n = function() {
    function t(t, e) {
      for (var r = 0; r < e.length; r++) {
        var n = e[r];
        n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(t, n.key, n)
      }
    }
    return function(e, r, n) {
      return r && t(e.prototype, r), n && t(e, n), e
    }
  }(),
  i = require("../../fcommon/scripts/dataservice"),
  a = (e = i) && e.__esModule ? e : {
    default: e
  },
  o = require("../../fcommon/scripts/api"),
  u = new(function() {
    function e() {
      (function(t, e) {
        if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function")
      })(this, e), this.startCityDate = "", this.nowTimeSpan = 0
    }
    return n(e, [{
      key: "init",
      value: (i = function(t) {
        return function() {
          var e = t.apply(this, arguments);
          return new Promise((function(t, r) {
            return function n(i, a) {
              try {
                var o = e[i](a),
                  u = o.value
              } catch (t) {
                return void r(t)
              }
              return o.done ? void t(u) : Promise.resolve(u).then((function(t) {
                n("next", t)
              }), (function(t) {
                n("throw", t)
              }))
            }("next")
          }))
        }
      }(t().mark((function e(n) {
        var i, u, s, c, f, l, y;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.next = 2, a.default.requestPromise(o.book1UrlApi.gettimes, {
                codes: n || "CN",
                timeout: 3e3
              });
            case 2:
              i = t.sent, u = r(i, 2), s = u[0], c = u[1], s || (f = (c || {}).data, l = ((void 0 === f ? {} : f) || {}).remoteTime, (y = void 0 === l ? "" : l) && (this.startCityDate = wx.tcDate(y).toDate().getTime(), this.nowTimeSpan = (new Date).getTime()));
            case 7:
            case "end":
              return t.stop()
          }
        }), e, this)
      }))), function(t) {
        return i.apply(this, arguments)
      })
    }, {
      key: "getTime",
      value: function() {
        if (this.startCityDate) {
          var t = (new Date).getTime() - this.nowTimeSpan;
          return wx.tcDate(this.startCityDate + t)
        }
        return wx.tcDate()
      }
    }, {
      key: "showTodays",
      value: function() {
        return !!this.startCityDate && wx.tcDate(this.getTime()).format("yyyy-MM-DD") === wx.tcDate().format("yyyy-MM-DD")
      }
    }]), e;
    var i
  }());
exports.default = u;