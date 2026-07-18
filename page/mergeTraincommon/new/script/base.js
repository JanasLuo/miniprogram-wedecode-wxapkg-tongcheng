var e = require("../../../../@babel/runtime/helpers/typeof");

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function r(t, r) {
  if (!t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return !r || "object" != e(r) && "function" != typeof r ? t : r
}

function o(t, r) {
  if ("function" != typeof r && null !== r) throw new TypeError("Super expression must either be null or a function, not " + e(r));
  t.prototype = Object.create(r && r.prototype, {
    constructor: {
      value: t,
      enumerable: !1,
      writable: !0,
      configurable: !0
    }
  }), r && (Object.setPrototypeOf ? Object.setPrototypeOf(t, r) : t.__proto__ = r)
}

function i(e, t) {
  if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
}

function a(e, t) {
  var r = !0,
    o = !1,
    i = void 0;
  try {
    for (var a, n = Reflect.ownKeys(t)[Symbol.iterator](); !(r = (a = n.next()).done); r = !0) {
      var u = a.value;
      if ("constructor" !== u && "prototype" !== u && "name" !== u) {
        var s = Object.getOwnPropertyDescriptor(t, u);
        Object.defineProperty(e, u, s)
      }
    }
  } catch (e) {
    o = !0, i = e
  } finally {
    try {
      !r && n.return && n.return()
    } finally {
      if (o) throw i
    }
  }
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.tEnum = exports.BaseTpl = exports.BasePage = void 0;
var n = Object.assign || function(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t];
    for (var o in r) Object.prototype.hasOwnProperty.call(r, o) && (e[o] = r[o])
  }
  return e
};
exports.mix = function() {
  for (var e = arguments.length, t = Array(e), r = 0; e > r; r++) t[r] = arguments[r];
  var o = function e() {
      i(this, e);
      var r = !0,
        o = !1,
        n = void 0;
      try {
        for (var u, s = t[Symbol.iterator](); !(r = (u = s.next()).done); r = !0) {
          a(this, new(0, u.value))
        }
      } catch (e) {
        o = !0, n = e
      } finally {
        try {
          !r && s.return && s.return()
        } finally {
          if (o) throw n
        }
      }
    },
    n = !0,
    u = !1,
    s = void 0;
  try {
    for (var l, f = t[Symbol.iterator](); !(n = (l = f.next()).done); n = !0) {
      var c = l.value;
      a(o, c), a(o.prototype, c.prototype)
    }
  } catch (e) {
    u = !0, s = e
  } finally {
    try {
      !n && f.return && f.return()
    } finally {
      if (u) throw s
    }
  }
  return o
};
var u = t(require("./utils")),
  s = require("../store/store"),
  l = require("./api"),
  f = t(require("dialog")),
  c = t(require("./reqService")),
  p = require("unifyTrace"),
  h = require("config"),
  d = function(e) {
    if (e && e.__esModule) return e;
    var t = {};
    if (null != e)
      for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
    return t.default = e, t
  }(require("./enum")),
  y = function e() {
    i(this, e), this.tUtils = u.default, this.trainStore = s.trainStore, this.tApi = l.apiList, this.tWeb = l.webList, this.tGetSessionId = c.default.tGetSessionId, this.$ajax = c.default.tRequest, this.defRequest = c.default.defRequest, this.apiGet = c.default.apiGet, this.apiPost = c.default.apiPost, this.apiReqCache = c.default.apiReqCache, this.cancelablePromise = c.default.cancelablePromise, this.$getWorkTime = c.default.getWorkTime, this.$getServerDate = c.default.getServerDate, this.tPageTrace = p.tPageTrace, this.tModuleTrace = p.tModuleTrace, this.tModuleEvent = p.tModuleEvent, this.navbar = h.navbar, this.tpageAppear = p.tpageAppear, this.tmodeAppear = p.tmodeAppear;
    var t = f.default.cancelFun,
      r = f.default.confirmFun,
      o = f.default.wxShowModal,
      a = f.default.dialogClose;
    this.cancelFun = t, this.confirmFun = r, this.wxShowModal = o, this.dialogClose = a
  };
exports.BasePage = function(e) {
  function t(e) {
    return i(this, t), r(this, (t.__proto__ || Object.getPrototypeOf(t)).call(this, e))
  }
  return o(t, y), t
}(), exports.BaseTpl = function(e) {
  function t(e) {
    return i(this, t), r(this, (t.__proto__ || Object.getPrototypeOf(t)).call(this, e))
  }
  return o(t, y), t
}(), exports.tEnum = n({}, d);