require("../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../@babel/runtime/helpers/typeof");
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var t = function(e, t) {
    if (Array.isArray(e)) return e;
    if (Symbol.iterator in Object(e)) return function(e, t) {
      var r = [],
        n = !0,
        o = !1,
        i = void 0;
      try {
        for (var a, u = e[Symbol.iterator](); !(n = (a = u.next()).done) && (r.push(a.value), !t || r.length !== t); n = !0);
      } catch (e) {
        o = !0, i = e
      } finally {
        try {
          !n && u.return && u.return()
        } finally {
          if (o) throw i
        }
      }
      return r
    }(e, t);
    throw new TypeError("Invalid attempt to destructure non-iterable instance")
  },
  r = "function" == typeof Symbol && "symbol" == e(Symbol.iterator) ? function(t) {
    return e(t)
  } : function(t) {
    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : e(t)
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
  }();
exports.observable = function(e) {
  return new o(e)
}, exports.createStoreBindings = function(e, t) {
  var r = t.store,
    n = t.fields,
    o = void 0 === n ? {} : n,
    i = t.actions,
    a = void 0 === i ? [] : i;
  a.forEach((function(t) {
    "function" == typeof r[t] && (e[t] = function() {
      return r[t].apply(r, arguments)
    })
  }));
  var u = function() {
      var t = {};
      return Object.keys(o).forEach((function(n) {
        try {
          "function" == typeof o[n] ? t[n] = o[n].call(e) : "string" == typeof o[n] ? t[n] = r[o[n]] : void 0 !== o[n] && (t[n] = o[n])
        } catch (e) {
          console.error("Error computing field " + n + ":", e), t[n] = null
        }
      })), t
    },
    c = u();
  e.setData && Object.keys(c).length > 0 && e.setData(c);
  var s = r.subscribe((function() {
      if (e.setData) {
        var t = u();
        Object.keys(t).some((function(r) {
          return JSON.stringify(t[r]) !== JSON.stringify(e.data[r])
        })) && e.setData(t)
      }
    })),
    f = {
      destroy: function() {
        s(), a.forEach((function(t) {
          delete e[t]
        }))
      },
      destroyStoreBindings: function() {
        this.destroy()
      },
      updateStoreBindings: function() {
        ! function() {
          if (e.setData) {
            var t = u();
            Object.keys(t).some((function(r) {
              return JSON.stringify(t[r]) !== JSON.stringify(e.data[r])
            })) && e.setData(t)
          }
        }()
      }
    },
    l = e.onUnload;
  return e.onUnload = function() {
    if (f.destroy(), l) {
      for (var e = arguments.length, t = Array(e), r = 0; e > r; r++) t[r] = arguments[r];
      l.apply(this, t)
    }
  }, f
}, exports.computed = function(e) {
  return {
    get: e,
    enumerable: !0,
    configurable: !0
  }
};
var o = function() {
  function e(t) {
    return function(e, t) {
      if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
    }(this, e), this._data = t, this._observers = [], this._computedCache = new Map, this._computedDeps = new Map, this._proxy = this._createProxy(t), this._proxy
  }
  return n(e, [{
    key: "_createProxy",
    value: function(e) {
      var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
        n = this;
      return new Proxy(e, {
        get: function(e, o) {
          if ("" === t && "function" == typeof n[o]) return n[o].bind(n);
          var i = e[o],
            a = t ? t + "." + o : o;
          if ("function" == typeof i) return function() {
            n._invalidateComputedCache(a);
            for (var e = arguments.length, t = Array(e), r = 0; e > r; r++) t[r] = arguments[r];
            var o = i.apply(n._proxy, t);
            return n._notify(), o
          };
          if (i && "object" === (void 0 === i ? "undefined" : r(i)) && !Array.isArray(i) && !(i instanceof Promise) && !(i instanceof Date) && !(i instanceof RegExp) && !(i instanceof Error)) return n._createProxy(i, a);
          var u = Object.getOwnPropertyDescriptor(e, o) || Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e), o);
          if (u && u.get) {
            if (n._computedCache.has(a)) return n._computedCache.get(a);
            var c = u.get.call(n._proxy);
            return n._computedCache.set(a, c), c
          }
          return i
        },
        set: function(e, r, o) {
          var i = e[r];
          if (e[r] = o, i !== o) {
            var a = t ? t + "." + r : r;
            n._invalidateComputedCache(a), n._notify()
          }
          return !0
        }
      })
    }
  }, {
    key: "_invalidateComputedCache",
    value: function(e) {
      var r = !0,
        n = !1,
        o = void 0;
      try {
        for (var i, a = this._computedCache[Symbol.iterator](); !(r = (i = a.next()).done); r = !0) {
          var u = t(i.value, 1)[0];
          (u.includes(e) || e.includes(u)) && this._computedCache.delete(u)
        }
      } catch (e) {
        n = !0, o = e
      } finally {
        try {
          !r && a.return && a.return()
        } finally {
          if (n) throw o
        }
      }
    }
  }, {
    key: "_notify",
    value: function() {
      var e = this;
      this._notifyTimer || (this._notifyTimer = setTimeout((function() {
        e._observers.forEach((function(e) {
          try {
            e()
          } catch (e) {
            console.error("Observer callback error:", e)
          }
        })), e._notifyTimer = null
      }), 0))
    }
  }, {
    key: "subscribe",
    value: function(e) {
      var t = this;
      return this._observers.push(e),
        function() {
          var r = t._observers.indexOf(e);
          r > -1 && t._observers.splice(r, 1)
        }
    }
  }, {
    key: "destroy",
    value: function() {
      this._observers = [], this._computedCache.clear(), this._computedDeps.clear(), this._notifyTimer && (clearTimeout(this._notifyTimer), this._notifyTimer = null)
    }
  }]), e
}();