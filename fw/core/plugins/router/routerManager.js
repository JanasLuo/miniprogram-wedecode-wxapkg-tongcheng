Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.addRouter = function(e) {
  var r = e.business,
    o = e.afterEach,
    f = e.beforeEach,
    p = e.afterEnterEach,
    _ = e.routes,
    h = e.basePath,
    x = void 0 === h ? "" : h;
  r && f && (c[r] = f), r && o && (i[r] = o), r && p && (s[r] = p), _.forEach((function(e) {
    var o = e.name,
      c = e.path,
      i = e.beforeEnter,
      s = e.checkRequiredParams,
      f = a(e, n),
      p = v(x + c),
      _ = t({
        name: o,
        path: p,
        business: r,
        beforeEnter: i,
        checkRequiredParams: s
      }, f);
    if (u.has(p)) throw new Error("路由".concat(r ? r + "." : "").concat(p, "已存在"));
    u.set(p, _)
  }))
}, exports.beforeEachMap = exports.afterEnterEachMap = exports.afterEachMap = void 0, exports.checkBeforeEnterExec = function(e) {
  if (!x(e.__routeIndex__, "execBeforeEnter")) {
    var r = p(e);
    if (!r) return;
    _(t(t({}, r), {}, {
      method: "replace",
      config: {
        name: r.name || "",
        query: e.options
      }
    }), {
      method: "",
      referer: ""
    }, e, (function() {}))
  }
}, exports.destroyPageInstance = function(e) {
  delete f[e]
}, exports.findRoute = h, exports.getPageData = x, exports.getRoute = p, exports.getRouteByNames = function(a, n) {
  var o = n ? n.split("?") : [],
    c = r(o, 2),
    i = c[0],
    s = c[1],
    f = void 0 === s ? "" : s;
  i = v(i || "");
  var p, _ = e(u.values());
  try {
    for (_.s(); !(p = _.n()).done;) {
      var h = p.value,
        x = a ? h.name === a : h.path === i;
      if (x) return t({
        isNewRoute: x,
        search: f
      }, h)
    }
  } catch (e) {
    _.e(e)
  } finally {
    _.f()
  }
  return {
    name: i,
    path: i,
    search: f
  }
}, exports.mergePageParams = function(e, r) {
  if (null != r) {
    var t = x(r, "pageParams");
    t && Object.assign(e, t)
  }
  return e
}, exports.relationReferer = function(e) {
  var r = "page" === e.__type__;
  if (r) return e.__routeIndex__ = e.data.__routeIndex__, x(e.__routeIndex__, "referer") || d();
  if (!r) {
    var t = e.getCurrentPage();
    if (t) return e.__routeIndex__ = t.__routeIndex__, t.$referer || d()
  }
}, exports.relationRoute = function(e) {
  var r = "page" === e.__type__;
  if (r) return e.__routeIndex__ = e.data.__routeIndex__, h(e);
  if (!r) {
    var t = e.getCurrentPage();
    if (t) return e.__routeIndex__ = t.__routeIndex__, t.$route || h(t)
  }
}, exports.routeMap = void 0, exports.runAfterEach = function(e, r, t, a) {
  try {
    var n = i[e];
    if (n) return n(r, t, a)
  } catch (r) {
    console.error("".concat(e, ": afterEach 执行异常"), r)
  }
}, exports.runAfterEnterEach = function(e, r, t, a, n) {
  try {
    var o = s[e];
    if (o) return o(r, t, a, n)
  } catch (r) {
    console.error("".concat(e, ": afterEnterEach 执行异常"), r)
  }
}, exports.runBeforeEach = function(e, r, t, a) {
  try {
    var n = c[e];
    if (n) return n(r, t, a)
  } catch (r) {
    console.error("".concat(e, ": beforeEach 执行异常"), r)
  }
}, exports.runBeforeEnter = _, exports.setPageData = function(e, r, t) {
  f[e] || (f[e] = new Map), f[e].set(r, t)
}, exports.triggerPageEvent = function(e, r, t) {
  var a = x(e, "event");
  a && a.$emit(r, t)
};
var e = require("../../../../@babel/runtime/helpers/createForOfIteratorHelper"),
  r = require("../../../../@babel/runtime/helpers/slicedToArray"),
  t = require("../../../../@babel/runtime/helpers/objectSpread2"),
  a = require("../../../../@babel/runtime/helpers/objectWithoutProperties"),
  n = ["name", "path", "beforeEnter", "checkRequiredParams"],
  o = ["name"],
  u = new Map;
exports.routeMap = u;
var c = {};
exports.beforeEachMap = c;
var i = {};
exports.afterEachMap = i;
var s = {};
exports.afterEnterEachMap = s;
var f = {};

function p(e) {
  var r = v(e.is || e.route);
  return u.get(r)
}

function _(e, r, t, a) {
  var n = e.beforeEnter;
  return "function" == typeof n ? n(e, r, t, a) : a()
}

function h(e) {
  var r = p(e) || {},
    n = r.name,
    u = a(r, o),
    c = x(e.__routeIndex__, "pageParams") || {},
    i = c.__method__,
    s = c.__referer__;
  return t(t({}, u), {}, {
    path: e.is,
    name: n || e.is,
    method: i || "",
    referer: s || ""
  })
}

function x(e, r) {
  if (f[e]) return f[e].get(r)
}

function d() {
  var e = getCurrentPages() || [],
    r = e[e.length - 2];
  return r && r.$route ? r.$route : r ? {
    name: r.is,
    path: r.is,
    method: "",
    referer: ""
  } : {
    name: "",
    path: "",
    method: "",
    referer: ""
  }
}

function v(e) {
  return (e = (e = String(e || "")).replace(/\/+/g, "/")) && "/" !== e[0] && (e = "/" + e), e.endsWith(".js") && (e = e.slice(0, -3)), e
}