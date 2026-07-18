Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.Router = void 0, Object.defineProperty(exports, "addRouter", {
  enumerable: !0,
  get: function() {
    return u.addRouter
  }
}), exports.createRouter = function(r, t) {
  return t ? new b : (e || (e = new b), e.bindCtx(r))
}, Object.defineProperty(exports, "getPageData", {
  enumerable: !0,
  get: function() {
    return u.getPageData
  }
}), Object.defineProperty(exports, "registerPreload", {
  enumerable: !0,
  get: function() {
    return i.registerPreload
  }
}), Object.defineProperty(exports, "registerPreloadByPath", {
  enumerable: !0,
  get: function() {
    return i.registerPreloadByPath
  }
});
var e, r = require("../../../../@babel/runtime/helpers/typeof"),
  t = require("../../../../@babel/runtime/helpers/objectSpread2"),
  n = require("../../../../@babel/runtime/helpers/objectWithoutProperties"),
  a = require("../../../../@babel/runtime/helpers/classCallCheck"),
  o = require("../../../../@babel/runtime/helpers/createClass"),
  u = require("./routerManager"),
  i = require("./preload"),
  c = require("../../create-tools/index"),
  s = require("../../create-tools/utils/util"),
  f = require("./event-channel"),
  l = ["name", "query", "params", "url"],
  p = ["name", "path", "search", "isNewRoute", "beforeEnter"],
  h = !1,
  d = 0,
  b = function() {
    function e() {
      a(this, e)
    }
    return o(e, [{
      key: "push",
      value: function(e) {
        return m(this, "push", e)
      }
    }, {
      key: "back",
      value: function(e) {
        return m(this, "back", e)
      }
    }, {
      key: "replace",
      value: function(e) {
        return m(this, "replace", e)
      }
    }, {
      key: "reLaunch",
      value: function(e) {
        return m(this, "reLaunch", e)
      }
    }, {
      key: "switchTab",
      value: function(e) {
        return m(this, "switchTab", e)
      }
    }, {
      key: "preload",
      value: function(e) {
        return m(this, "preload", e)
      }
    }, {
      key: "bindCtx",
      value: function(e) {
        var r = this;
        return new Proxy(r, {
          get: function(t, n, a) {
            var o = t[n];
            return "bindCtx" === n ? o.bind(r) : "function" == typeof o ? o.bind(e) : o
          }
        })
      }
    }]), e
  }();
exports.Router = b;
var v = new f.EventChannel(0);

function m(e, r) {
  var a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
  if ("back" === r) return wx.navigateBack(a);
  var o = "push" === r;
  if (x(), h) return v;
  var s = a.name,
    b = a.query,
    m = a.params,
    C = a.url,
    E = n(a, l),
    q = (0, u.getRouteByNames)(s, C),
    R = q.name,
    j = q.path,
    $ = q.search,
    B = q.isNewRoute,
    D = q.beforeEnter,
    T = n(q, p),
    O = T.business,
    I = void 0 === O ? "" : O,
    S = ++d,
    A = e.$utils.deepCopy(w(e)),
    M = t(t(t(t({}, b || {}), m || {}), k(e, $)), {}, {
      __method__: r,
      __referer__: A.path,
      __routeIndex__: S
    }),
    N = t({
      config: t({
        name: R,
        url: j,
        query: M
      }, E),
      name: R,
      path: j,
      method: r,
      beforeEnter: D
    }, T);
  if (g(N)) return v;
  var L = (0, u.runBeforeEach)(I, N, A, e);
  if (L || !1 === L) return L || v;
  var U = (0, u.runBeforeEnter)(N, A, e, (function() {
    try {
      B && (M.preload = (0, i.callPreloadHandle)(j, M))
    } catch (e) {
      console.error("页面：".concat(j, "\n预加载：onPreload 执行报错"), e)
    }
    if ("preload" === r) return new f.EventChannel(S, M);
    P(o);
    var n, a = _(e, j, M);
    B && (n = (0, c.createEventBus)(), (0, u.setPageData)(S, "event", n), (0, u.setPageData)(S, "referer", A), (0, u.setPageData)(S, "pageParams", M), (0, u.setPageData)(S, "execBeforeEnter", 1));
    var s = E.success,
      l = E.complete,
      p = E.fail;
    return e.$api.setCache("_routeStartTime", Date.now()), wx[{
      push: "navigateTo",
      replace: "redirectTo"
    } [r] || r](t(t({
      url: a
    }, E), {}, {
      success: function(r) {
        I && (0, u.runAfterEach)(I, N, A, e), "function" == typeof s && s(r), x()
      },
      complete: function(r) {
        setTimeout(x, o ? 300 : 0), e.$api.setCache("_routeEndTime", Date.now()), "function" == typeof l && l(r)
      },
      fail: function(e) {
        console.error("页面跳转失败：".concat(a), e), "function" == typeof p && p(e)
      }
    })), I && (0, u.runAfterEnterEach)(I, A, N, M, e), new f.EventChannel(S, M, n)
  }));
  return y(U)
}

function y(e) {
  return e ? (0, s.isPromise)(e) ? f.EventChannel.formPromise(e) : e : v
}

function g(e) {
  try {
    var r = e.config,
      t = e.path,
      n = e.checkRequiredParams;
    if ("function" == typeof n && "release" !== __wxConfig.envVersion) {
      var a = n(r.query);
      return a && wx.showModal({
        title: "路由参数校验",
        content: "目标页面：".concat(t, "\n\n").concat(a),
        showCancel: !1
      }), a
    }
  } catch (e) {}
}

function w(e) {
  if (e && "shadowInstance" !== e.type && e.$route) return e.$route;
  var r = (getCurrentPages() || []).pop() || {};
  return r.$route ? r.$route : {
    name: r.is,
    path: r.is,
    method: "",
    referer: ""
  }
}

function P(e) {
  h = !!e
}

function x() {
  h = !1
}

function _(e, t, n) {
  if (!n || !Object.keys(n).length) return t;
  var a = {};
  return Object.keys(n).sort().forEach((function(e) {
    var t = n[e];
    switch (r(t)) {
      case "boolean":
        a[e] = t ? "true" : "";
        break;
      case "number":
        a[e] = t;
        break;
      case "string":
        a[e] = (0, s.isEncodedStr)(t) ? t : encodeURIComponent(t)
    }
  })), "".concat(t, "?").concat(e.$utils.jsonToQuery(a))
}

function k(e, r) {
  if (r) {
    var t = e.$utils.queryToJson(r);
    return Object.keys(t).forEach((function(r) {
      t[r] = e.$utils.safeDecodeURI(t[r])
    })), t
  }
  return {}
}
wx.onBeforeAppRoute && wx.onBeforeAppRoute((function() {
  wx.tcfw.getShadowInstance().$api.setCache("_routeStartTime", Date.now())
}));