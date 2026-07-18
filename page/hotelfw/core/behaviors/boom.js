exports.__esModule = !0, exports.default = Behavior({
  methods: {
    $onBoom: function(t, n) {
      this.$$on("boom." + t, n),
        function(t) {
          var n = t.getCurrentPage();
          if (n && !n[o]) {
            n[o] = 1;
            var e = new Map;
            n.$on("$onBoom", (function(o, t, i) {
              var a = n.__status__;
              if ("detached" !== a)
                if ("hide" === a) {
                  var c = e.get(o) || [];
                  e.set(o, i ? [t] : c.concat([t]))
                } else n.$$emit.apply(n, ["boom." + o].concat(t))
            }));
            var i = n.onShow;
            n.onShow = function() {
              i && i.call(n), e.forEach((function(o, t) {
                o.forEach((function(o) {
                  return n.$$emit.apply(n, ["boom." + t].concat(o))
                }))
              })), e.clear()
            }
          }
        }(this)
    },
    $emitBoom: function(o) {
      for (var t = [], n = 1; n < arguments.length; n++) t[n - 1] = arguments[n];
      this.$emit("$onBoom", o, t)
    },
    $emitBoomOnce: function(o) {
      for (var t = [], n = 1; n < arguments.length; n++) t[n - 1] = arguments[n];
      this.$emit("$onBoom", o, t, 1)
    }
  }
});
var o = Symbol("initBoom");