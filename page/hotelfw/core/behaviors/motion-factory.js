exports.__esModule = !0, exports.default = Behavior({
  lifetimes: {
    created: function() {
      var t = this;
      this.__unmotionCb__ = [], this.__detached_handlers___.push((function() {
        t.__unmotionCb__.forEach((function(t) {
          return t()
        })), t.__unmotionCb__.length = 0
      }))
    }
  },
  methods: {
    createProxyApis: function(t) {
      var e = this;
      if ("undefined" == typeof Proxy) return t;
      var n = {},
        r = this;
      return new Proxy(t, {
        get: function(t, i) {
          var o = t[i];
          return e.$utils.isFunction(o) && o._motion ? function(t) {
            var e = o.call(r, t);
            return n[i] || (n[i] = function(t, e) {
              var n = Object.defineProperties({}, Object.getOwnPropertyDescriptors(t));
              return "subscribe,catch,tap".split(",").forEach((function(r) {
                n[r] = t[r].bind(e)
              })), n
            }(e, r)), n[i]
          } : o
        }
      })
    }
  }
});