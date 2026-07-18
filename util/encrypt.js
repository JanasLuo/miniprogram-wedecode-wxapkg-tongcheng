var e, r = require("./regenerator-runtime"),
  t = (e = r) && e.__esModule ? e : {
    default: e
  },
  n = !1,
  u = function() {
    var e = function(e) {
      return function() {
        var r = e.apply(this, arguments);
        return new Promise((function(e, t) {
          return function n(u, a) {
            try {
              var o = r[u](a),
                i = o.value
            } catch (e) {
              return void t(e)
            }
            return o.done ? void e(i) : Promise.resolve(i).then((function(e) {
              n("next", e)
            }), (function(e) {
              n("throw", e)
            }))
          }("next")
        }))
      }
    }(t.default.mark((function e() {
      var r, u = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
        a = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return t.default.wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, wx.tcfw.requireAsync({
              path: "page/home/subPackages/finger/fw-utils/encrypt.js",
              priority: 1
            });
          case 2:
            return r = e.sent.encryptData, n || (n = !0, wx.removeStorage({
              key: "aes-round-key"
            })), e.abrupt("return", r(u, a));
          case 5:
          case "end":
            return e.stop()
        }
      }), e, this)
    })));
    return function() {
      return e.apply(this, arguments)
    }
  }();
module.exports = {
  encryptData: u
};