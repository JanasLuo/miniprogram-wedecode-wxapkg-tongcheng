Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.callPreloadHandle = function(e, t) {
  var n = r(e);
  if ("function" == typeof n) return n(t)
}, exports.getPreloadHandle = r, exports.registerPreload = function(r, n) {
  var o = (0, e.getRouteByNames)(r);
  o && o.path && "function" == typeof n && t.set(o.path, n)
}, exports.registerPreloadByPath = function(e, r) {
  e && "function" == typeof r && (e = n(e), t.set(e, r))
};
var e = require("./routerManager"),
  t = new Map;

function r(e) {
  return e = n(e), t.get(e)
}

function n(e) {
  return "/" !== (e = e.replace(/\/+/g, "/"))[0] && (e = "/" + e), e
}