Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.createCancelablePromise = function(e) {
  var n = !1,
    t = null,
    r = new Promise((function(r, o) {
      t = o;
      var i = "function" == typeof e ? e() : e;
      Promise.resolve(i).then((function(e) {
        return !n && r(e)
      })).catch((function(e) {
        return !n && o(e)
      }))
    }));
  return r.cancel = function() {
    n || (n = !0, t && t("Promise canceled"))
  }, r
};
exports.promiseWithTimeout = function(e) {
  var n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3,
    t = new Promise((function(e, t) {
      setTimeout((function() {
        t(new Error("timeout"))
      }), n)
    }));
  return Promise.race([e, t])
};