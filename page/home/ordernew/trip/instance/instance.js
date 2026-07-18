Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.appendDep = function(t, r, u) {
  return a("data.isFilterPage") ? (e.push(t), e.length - 1) : (n.push(t), n.length - 1)
}, exports.clearEmptyInstance = function() {
  r = null
}, exports.clearInstance = function(t) {
  var r = a("data.isFilterPage"),
    u = r ? e : n,
    o = u[t];
  if (!o) return;
  var c = f(o.data.order.journeyCardUniqueKey);
  delete i[c], u[t] = null, r ? e = u : n = u
}, exports.clearKey2IndexMap = function() {
  i = {}
}, exports.getIndexForKey = function(t) {
  return i[t]
}, exports.getRootIns = a, exports.mapKey2Index = function(t, n) {
  i[f(t)] = n
}, exports.notify = function(t, n, e) {
  s(e).forEach((function(e) {
    e && l(e, t, n)
  }))
}, exports.notifyEmpty = function(t, n) {
  r && l(r, t, n)
}, exports.obtainDep = function(t) {
  return s(t)
}, exports.setEmptyIns = function(t) {
  r = t
}, exports.setRootIns = function(t) {
  u = t
};
var t = require("../../../../../@babel/runtime/helpers/typeof"),
  n = [],
  e = [],
  r = null,
  u = {},
  o = Array.isArray,
  i = {};

function a(n) {
  return n ? function(n, e) {
    for (var r = 0, i = (e = function(n, e) {
        if (o(n)) return !1;
        var r = t(n);
        return "number" == r || "boolean" == r || null == n || (/^\w*$/.test(n) || !/\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/.test(n) || null != e && n in Object(e))
      }(e, u) ? [e] : o(e) ? e : function(t) {
        var n = [],
          e = /[\'\"\&\\]/g;
        return /^\./.test(t) && n.push(""), t.replace(/[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, (function(t, r, u, o) {
          n.push(u ? o.replace(e, "") : r || t)
        })), n
      }(e)).length; null != n && r < i;) n = n[c(e[r++])];
    return r && r == i ? n : ""
  }(u, n) : u
}

function c(t) {
  if ("string" == typeof t) return t;
  var n = t + "";
  return "0" == n && 1 / t == -1 / 0 ? "-0" : n
}

function s(t) {
  var r = a("data.isFilterPage") ? e : n;
  return null == t ? r : (t = Array.isArray(t) ? t : [t]).reduce((function(t, n) {
    return t.concat(null != r[n] ? r[n] : [])
  }), [])
}

function l(t, n, e) {
  var r = (t || {})[n];
  "function" == typeof r && r.call(t, e)
}

function f(t) {
  return (a("data.isFilterPage") ? "filter_" : "") + t
}