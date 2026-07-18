var n = require("../../../@babel/runtime/helpers/regeneratorRuntime");
var e, r = (e = function(n) {
  return function() {
    var e = n.apply(this, arguments);
    return new Promise((function(n, r) {
      return function t(o, u) {
        try {
          var i = e[o](u),
            c = i.value
        } catch (n) {
          return void r(n)
        }
        return i.done ? void n(c) : Promise.resolve(c).then((function(n) {
          t("next", n)
        }), (function(n) {
          t("throw", n)
        }))
      }("next")
    }))
  }
}(n().mark((function e() {
  return n().wrap((function(n) {
    for (;;) switch (n.prev = n.next) {
      case 0:
      case "end":
        return n.stop()
    }
  }), e, void 0)
}))), function() {
  return e.apply(this, arguments)
});
module.exports = {
  getPullDown: r,
  openMiniProgram: function() {},
  canInterceptBack: function() {},
  jumpInterceptBack: function() {}
};