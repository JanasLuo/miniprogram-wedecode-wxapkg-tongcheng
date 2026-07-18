Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.callPlugins = function(e, r) {
  for (var n = arguments.length, t = new Array(n > 2 ? n - 2 : 0), o = 2; o < n; o++) t[o - 2] = arguments[o];
  var s = i(e);
  s && s.forEach((function(n) {
    try {
      Array.isArray(n) ? n.push([r, t]) : n && "function" == typeof n[r] && n[r].apply(e, t)
    } catch (e) {
      console.error("插件事件执行失败", e)
    }
  }))
}, exports.initPlugins = function(i, s) {
  s && s.size && !i[n] && (i[n] = 1, s.forEach((function(n) {
    try {
      ! function n(i, s) {
        var c = i[r] || new Map;
        if (i[r] = c, "function" == typeof t[s]) {
          var l = t[s](i),
            a = c.get(s);
          l ? (c.set(s, l), Array.isArray(a) && a.forEach((function(r) {
            var n = e(r, 2),
              t = n[0],
              o = n[1];
            l[t] && l[t].apply(i, o)
          }))) : c.delete(s)
        } else if (o[s] && !c.has(s)) {
          c.set(s, []);
          var u = function(e, r) {
            var n = e.path;
            return e.promise || (e.promise = r.$utils.requireAsync(n)), e
          }(o[s], i);
          u.promise.then((function() {
            "detached" !== i.__status__ ? t[s] ? n(i, s) : (c.delete(s), console.error("异步插件加载成功，但未找到对应实现：", s)) : c.delete(s)
          })).catch((function() {
            c.delete(s), console.warn("异步插件加载失败：", s)
          })).finally((function() {
            delete u.promise
          }))
        } else console.error("框架插件未找到", s)
      }(i, n)
    } catch (e) {
      console.error("插件初始化失败", n, e)
    }
  })))
}, exports.registerAsyncPlugin = function(e, r) {
  o[e] || (o[e] = {
    path: r
  })
}, exports.registerPlugin = function(e, r) {
  t[e] && t[e] !== r && console.warn("[plugins] 基础插件被覆盖了", e), t[e] = r
};
var e = require("../../../@babel/runtime/helpers/slicedToArray"),
  r = Symbol("plugins"),
  n = Symbol("pluginInit"),
  t = {},
  o = {};

function i(e) {
  return e[r]
}