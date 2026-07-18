var e = require("../../../../../../@babel/runtime/helpers/typeof");

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function r(e) {
  return "Storage" === n.default[e].mode ? l.default.localStore.get(s + e) || n.default[e].value : "Memory" === n.default[e].mode ? (wx.$HxStore || (wx.$HxStore = {}), wx.$HxStore.hasOwnProperty(e) || (wx.$HxStore[e] = n.default[e].value), wx.$HxStore[e]) : void 0
}

function o(e, t) {
  n.default.hasOwnProperty(e) ? "Storage" === n.default[e].mode ? l.default.localStore.set(s + e, t) : "Memory" === n.default[e].mode ? (wx.$HxStore || (wx.$HxStore = {}), wx.$HxStore[e] = t) : console.error("error: 使用 storeGetters.set(key, val) 方法报错，请检查 mode 类型定义是否正确 ") : console.error("error: 使用 storeGetters.set(key, val) 方法报错，请检查 " + e + " 字段是否已在 store/index.js 定义")
}
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var u = "function" == typeof Symbol && "symbol" == e(Symbol.iterator) ? function(t) {
    return e(t)
  } : function(t) {
    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : e(t)
  },
  l = t(require("../common")),
  a = t(require("./eventBus")),
  n = t(require("./index")),
  s = "hx_cache_used_",
  f = {
    get: function(e) {
      return e ? r(e) : function(e) {
        var t = {};
        for (var o in e) t[o] = r(o);
        return t
      }(n.default)
    },
    set: function(e, t) {
      var r = e.split(".");
      if (r.length > 1)
        if ("object" === u(n.default[r[0]].value)) {
          var f = null;
          "Storage" === n.default[r[0]].mode ? (f = l.default.localStore.get(s + r[0]) || n.default[r[0]].value)[r[1]] = t : "Memory" === n.default[r[0]].mode && ((f = wx.$HxStore && wx.$HxStore.hasOwnProperty(r[0]) ? wx.$HxStore[r[0]] : n.default[r[0]].value)[r[1]] = t), o(r[0], f)
        } else console.error("error: 使用 storeGetters.set(key, val) 方法报错，请检查 " + r[0] + " 是否是 object");
      else o(e, t), n.default.hasOwnProperty(e) && a.default.emit("events_storeGetters_" + e, {
        result: t
      })
    },
    watch: function(e, t) {
      e && (a.default.remove("events_storeGetters_" + e, f), a.default.on("events_storeGetters_" + e, f, (function(e) {
        t && t(e)
      })))
    },
    cache_tag: s
  };
exports.default = f;