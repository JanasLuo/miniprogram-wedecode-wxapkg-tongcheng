Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.bindAllCtx = function(e) {
  Reflect.ownKeys(e).forEach((function(t) {
    try {
      "function" == typeof e[t].bindCtx && (e[t] = e[t].bindCtx(e))
    } catch (e) {}
  }))
}, exports.callMethodAlongPrototypeChain = function e(n, o, i, u) {
  if (null == o || o === Object.prototype) return;
  var c = e(n, r(o), i, u);
  if (t(o, i) && "function" == typeof o[i]) {
    var a = o[i].apply(n, u);
    if (null != a) return a
  }
  return c
}, exports.fixWxExparserNodeId = function(e) {
  e.__wxExparserNodeId__ || (e.__wxExparserNodeId__ = "skyline_".concat(Math.random().toString(32).slice(2)))
}, exports.getAllKeys = function(e) {
  var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
    r = new Set;
  return i(e, (function(e) {
    n(e).forEach((function(e) {
      t.includes(e) || r.add(e)
    }))
  })), Array.from(r)
}, exports.getPageId = function(e) {
  if (e.__pageId__) return e.__pageId__;
  e.getPageId || (e.getPageId = function() {
    return "pageId:" + this.__wxWebviewId__
  });
  try {
    e.__pageId__ = e.getPageId(), e.getPageId = o
  } catch (e) {}
  return e.__pageId__
}, exports.getPrototypeOf = r, exports.getValuesByProtoKey = function(e, t) {
  var n;
  return i(e, (function(e) {
    n = Object.assign({}, e[t] || {}, n || {})
  })), n
}, exports.hasOwn = t, exports.needCopy = function(t, n) {
  return !(e.RESERVED_NO_COPY.includes(t) || n && n[Symbol.for("nocopy")])
}, exports.ownKeys = n, require("../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../constant");

function t(e, t) {
  return e && e.hasOwnProperty(t)
}

function n(e) {
  return Reflect.ownKeys(e)
}

function r(e) {
  return Reflect.getPrototypeOf(e)
}

function o() {
  return this.__pageId__
}

function i(e, t) {
  for (var n = e; n && n !== Object.prototype;) t && t(n), n = r(n)
}