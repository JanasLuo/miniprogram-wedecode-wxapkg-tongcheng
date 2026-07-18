require("../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../../@babel/runtime/helpers/typeof");

function t(e, t) {
  if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
}

function r(e, t) {
  var r = !0,
    o = !1,
    n = void 0;
  try {
    for (var i, a = Reflect.ownKeys(t)[Symbol.iterator](); !(r = (i = a.next()).done); r = !0) {
      var s = i.value;
      if ("constructor" !== s && "prototype" !== s && "name" !== s) {
        var u = Object.getOwnPropertyDescriptor(t, s);
        Object.defineProperty(e, s, u)
      }
    }
  } catch (e) {
    o = !0, n = e
  } finally {
    try {
      !r && a.return && a.return()
    } finally {
      if (o) throw n
    }
  }
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.proxyObserver = exports.createComponent = exports.tPage = exports.BasePage = void 0, exports.mix = function() {
  for (var e = arguments.length, o = Array(e), n = 0; e > n; n++) o[n] = arguments[n];
  var i = function e() {
      t(this, e);
      var n = !0,
        i = !1,
        a = void 0;
      try {
        for (var s, u = o[Symbol.iterator](); !(n = (s = u.next()).done); n = !0) {
          r(this, new(0, s.value))
        }
      } catch (e) {
        i = !0, a = e
      } finally {
        try {
          !n && u.return && u.return()
        } finally {
          if (i) throw a
        }
      }
    },
    a = !0,
    s = !1,
    u = void 0;
  try {
    for (var l, c = o[Symbol.iterator](); !(a = (l = c.next()).done); a = !0) {
      var f = l.value;
      r(i, f), r(i.prototype, f.prototype)
    }
  } catch (e) {
    s = !0, u = e
  } finally {
    try {
      !a && c.return && c.return()
    } finally {
      if (s) throw u
    }
  }
  return i
};
var o, n = function(e) {
    if (e && e.__esModule) return e;
    var t = {};
    if (null != e)
      for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
    return t.default = e, t
  }(require("../../../flightcommon/tq/tq")),
  i = require("./api"),
  a = require("./reqService"),
  s = (o = a) && o.__esModule ? o : {
    default: o
  },
  u = require("./eventBus"),
  l = ["onLoad", "onShow", "onReady", "onHide", "onUnload", "onReachBottom", "onPullDownRefresh"],
  c = function e() {
    t(this, e), this.tApi = i.apiList, this.tWeb = i.webList, this.apiGet = s.default.apiGet, this.apiPost = s.default.apiPost, this.cancelablePromise = s.default.cancelablePromise, this.$getWorkTime = s.default.getWorkTime, this.$getServerDate = s.default.getServerDate
  };
exports.BasePage = function(r) {
  function o(r) {
    return t(this, o),
      function(t, r) {
        if (!t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
        return !r || "object" != e(r) && "function" != typeof r ? t : r
      }(this, (o.__proto__ || Object.getPrototypeOf(o)).call(this, r))
  }
  return function(t, r) {
    if ("function" != typeof r && null !== r) throw new TypeError("Super expression must either be null or a function, not " + e(r));
    t.prototype = Object.create(r && r.prototype, {
      constructor: {
        value: t,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }
    }), r && (Object.setPrototypeOf ? Object.setPrototypeOf(t, r) : t.__proto__ = r)
  }(o, c), o
}(), exports.tPage = function(e) {
  (function(e) {
    l.forEach((function(t) {
      var r = e[t];
      e[t] = function(e) {
        return n[t] && n[t](e), r && r.call(this, e)
      }
    }))
  })(e), (0, u.proxyEvents)(e, "page"), Page(e)
}, exports.createComponent = function(e) {
  (0, u.proxyEvents)(e, "component"), Component(e)
}, exports.proxyObserver = function(e) {
  var t = {},
    r = function(r) {
      var o = e.observers[r];
      r.split(",").forEach((function(e) {
        "**" != (e = e.trim()) && (e.includes("**") && (e = e.split(".")[0]), t[e] || (t[e] = {
          type: null,
          value: null
        }))
      })), e.observers[r] = function() {
        for (var e = arguments.length, t = Array(e), n = 0; e > n; n++) t[n] = arguments[n];
        o.apply(this, t), this.triggerEvent("triggerWatch", {
          key: r,
          args: t
        })
      }
    };
  for (var o in e.observers) r(o);
  return e.properties = t, e
};