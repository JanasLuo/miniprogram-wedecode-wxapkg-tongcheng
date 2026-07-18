function e(e) {
  if (Array.isArray(e)) {
    for (var t = 0, n = Array(e.length); t < e.length; t++) n[t] = e[t];
    return n
  }
  return Array.from(e)
}
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var t = function() {
    function e(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r)
      }
    }
    return function(t, n, r) {
      return n && e(t.prototype, n), r && e(t, r), t
    }
  }(),
  n = function() {
    function n() {
      (function(e, t) {
        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
      })(this, n), this.events = {}
    }
    return t(n, [{
      key: "on",
      value: function(e, t) {
        if ("string" != typeof e) throw new Error("eventName 必须是字符串");
        if ("function" != typeof t) throw new Error("listener 必须是函数");
        this.events[e] || (this.events[e] = []), this.events[e].includes(t) || this.events[e].push(t)
      }
    }, {
      key: "once",
      value: function(e, t) {
        var n = this,
          r = function r() {
            n.off(e, r), t.apply(void 0, arguments)
          };
        r._original = t, this.on(e, r)
      }
    }, {
      key: "off",
      value: function(e, t) {
        this.events[e] && (t ? (this.events[e] = this.events[e].filter((function(e) {
          return e !== t && e._original !== t
        })), 0 === this.events[e].length && delete this.events[e]) : delete this.events[e])
      }
    }, {
      key: "emit",
      value: function(t) {
        if (this.events[t]) {
          for (var n = [].concat(e(this.events[t])), r = arguments.length, i = Array(r > 1 ? r - 1 : 0), o = 1; r > o; o++) i[o - 1] = arguments[o];
          var s = !0,
            a = !1,
            f = void 0;
          try {
            for (var u, l = n[Symbol.iterator](); !(s = (u = l.next()).done); s = !0) {
              var v = u.value;
              try {
                v.apply(void 0, i)
              } catch (e) {
                console.error("EventBus emit " + t + " error:", e)
              }
            }
          } catch (e) {
            a = !0, f = e
          } finally {
            try {
              !s && l.return && l.return()
            } finally {
              if (a) throw f
            }
          }
        }
      }
    }, {
      key: "clear",
      value: function() {
        this.events = {}
      }
    }]), n
  }();
exports.default = new n;