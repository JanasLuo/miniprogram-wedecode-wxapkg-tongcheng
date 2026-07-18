function e(e) {
  for (var o in e) "function" == typeof e[o] && function() {
    var r = e[o];
    e[o] = function() {
      try {
        for (var e = arguments.length, o = Array(e), n = 0; e > n; n++) o[n] = arguments[n];
        return r.apply(this, o)
      } catch (e) {
        console.error(e), (0, t.dot)({
          level: "error",
          status: 500,
          category: "scriptError",
          module: "global",
          content: e
        })
      }
    }
  }();
  return e
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.wrapPageConfig = exports.wrapComponentConfig = exports.dot = void 0;
var t = require("./tool");
exports.dot = t.dot, exports.wrapComponentConfig = function(t) {
  return t.pageLifetimes && e(t.pageLifetimes), t.lifetimes && e(t.lifetimes), t.methods && e(t.methods), e(t)
}, exports.wrapPageConfig = function(t) {
  return e(t)
};