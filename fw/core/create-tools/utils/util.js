Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.createReadOnlyProxy = function(e, t, r) {
  var n = "release" !== __wxConfig.envVersion;
  return new Proxy(e, {
    get: function(e, t) {
      var n = e[t];
      return "function" == typeof n ? n.bind(r) : n
    },
    set: function(e, r, o) {
      if (r in e) return e[r] = o, !0;
      if (n) throw new Error("".concat(t, " is readonly, can't add new property ").concat(r, "."))
    },
    deleteProperty: function() {
      if (n) throw new Error("".concat(t, " is readonly, can't delete property."))
    }
  })
}, exports.isEncodedStr = function(e) {
  return /^[A-Za-z0-9\-_.!~*'()%]+$/.test(e)
}, exports.isPromise = function(e) {
  return e && "[object Promise]" === Object.prototype.toString.call(e)
}, exports.noop = function(e, t, r) {}, exports.safeDecodeURI = function(e) {
  try {
    return decodeURIComponent(e)
  } catch (t) {
    return e
  }
}, exports.sleep = function(e) {
  return new Promise((function(t) {
    return setTimeout(t, e)
  }))
}, exports.sortKeys = function(e) {
  var t = e ? Object.keys(e).sort() : [],
    r = {};
  return t.map((function(t) {
    r[t] = e[t]
  })), r
};