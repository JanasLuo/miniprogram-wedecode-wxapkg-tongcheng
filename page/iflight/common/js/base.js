var t = require("../../../../@babel/runtime/helpers/typeof");

function e(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}

function r(e, r) {
  if (!e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return !r || "object" != t(r) && "function" != typeof r ? e : r
}

function o(e, r) {
  if ("function" != typeof r && null !== r) throw new TypeError("Super expression must either be null or a function, not " + t(r));
  e.prototype = Object.create(r && r.prototype, {
    constructor: {
      value: e,
      enumerable: !1,
      writable: !0,
      configurable: !0
    }
  }), r && (Object.setPrototypeOf ? Object.setPrototypeOf(e, r) : e.__proto__ = r)
}

function i(t, e) {
  if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function")
}

function a(t, e) {
  var r = !0,
    o = !1,
    i = void 0;
  try {
    for (var a, n = Reflect.ownKeys(e)[Symbol.iterator](); !(r = (a = n.next()).done); r = !0) {
      var l = a.value;
      if ("constructor" !== l && "prototype" !== l && "name" !== l) {
        var c = Object.getOwnPropertyDescriptor(e, l);
        Object.defineProperty(t, l, c)
      }
    }
  } catch (t) {
    o = !0, i = t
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
}), exports.BaseTpl = exports.BasePage = void 0, exports.mix = function() {
  for (var t = arguments.length, e = Array(t), r = 0; t > r; r++) e[r] = arguments[r];
  var o = function t() {
      i(this, t);
      var r = !0,
        o = !1,
        n = void 0;
      try {
        for (var l, c = e[Symbol.iterator](); !(r = (l = c.next()).done); r = !0) {
          a(this, new(0, l.value))
        }
      } catch (t) {
        o = !0, n = t
      } finally {
        try {
          !r && c.return && c.return()
        } finally {
          if (o) throw n
        }
      }
    },
    n = !0,
    l = !1,
    c = void 0;
  try {
    for (var s, f = e[Symbol.iterator](); !(n = (s = f.next()).done); n = !0) {
      var u = s.value;
      a(o, u), a(o.prototype, u.prototype)
    }
  } catch (t) {
    l = !0, c = t
  } finally {
    try {
      !n && f.return && f.return()
    } finally {
      if (l) throw c
    }
  }
  return o
};
var n = e(require("utils")),
  l = require("wxUtils"),
  c = require("../store/store"),
  s = e(require("dialog")),
  f = e(require("api")),
  u = require("config"),
  h = require("trace"),
  p = require("unifyTrace"),
  d = require("./preload"),
  g = getApp().iflightGlobalData || {},
  y = function t() {
    i(this, t);
    var e = s.default.cancelFun,
      r = s.default.confirmFun,
      o = s.default.wxShowModal,
      a = s.default.dialogClose;
    this.ifUtils = n.default, this.iflightStore = c.iflightStore, this.ifApi = f.default, this.hostConfig = u.hostConfig, this.wxShowToast = l.wxShowToast, this.wxStorageSync = l.wxStorageSync, this.apiConfig = u.apiConfig, this.ifRouter = u.router, this.ifNavbar = u.navbar, this.ipageAppear = h.ipageAppear, this.imodeAppear = h.imodeAppear, this.iCommonTrace = h.iCommonTrace, this.ifModuleTrace = p.ifModuleTrace, this.ifModuleEvent = p.ifModuleEvent, this.ifPageTrace = p.ifPageTrace, this.ifReport = p.ifReport, this.cancelFun = e, this.confirmFun = r, this.wxShowModal = o, this.dialogClose = a, this.$cleanPreloadData = function() {
      (0, l.clearIFlightGlobalData)("preload")
    }, this.$preload = function(t) {
      (0, l.wxIFlightGlobalData)("preload", t)
    }, this.repBaseEvent = h.repBaseEvent, this.repNetwork = h.repNetwork, this.clickModuleTrace = p.clickModuleTrace
  };
exports.BasePage = function(t) {
  function e(t) {
    i(this, e);
    var o = r(this, (e.__proto__ || Object.getPrototypeOf(e)).call(this, t));
    return o.basePreload = function(t) {
      !(g.preloadList || []).length && (0, d.ifPreload)(t)
    }, o.setIfMock = function(t) {
      try {
        "develop" === wx.getAccountInfoSync().miniProgram.envVersion && (g.ifMock = !g.ifMock, wx.showToast({
          title: (g.ifMock ? "开启" : "关闭") + "mock成功",
          icon: "success",
          duration: 1e3
        }));
        var e = wx.tcUtil.get(t, "target.dataset.page", "");
        if (e) {
          var r = this.iflightStore.getStore("IFREPORT_G");
          this.ifReport({
            pageName: e,
            dataSource: r
          })
        }
      } catch (t) {
        console.log("mock失败")
      }
    }, o.mockLoad = function() {
      try {
        if ("develop" === wx.getAccountInfoSync().miniProgram.envVersion)
          for (var t in this.apiConfig) {
            var e = this.apiConfig[t].split("/"),
              r = g.ifMock ? "http://10.100.172.137:7300/mock/60458221c91d3f0017220f29" : this.hostConfig.host + "/" + e[e.length - 3];
            this.apiConfig[t] = r + "/" + e[e.length - 2] + "/" + e[e.length - 1]
          }
      } catch (t) {
        console.log("mock失败")
      }
    }, o.$preloadData = function() {
      return (0, l.wxIFlightGlobalData)("preload")
    }, o
  }
  return o(e, y), e
}(), exports.BaseTpl = function(t) {
  function e(t) {
    return i(this, e), r(this, (e.__proto__ || Object.getPrototypeOf(e)).call(this, t))
  }
  return o(e, y), e
}();