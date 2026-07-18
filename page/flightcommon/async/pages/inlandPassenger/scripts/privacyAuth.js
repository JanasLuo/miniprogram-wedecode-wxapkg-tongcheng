Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.showPrivacyAuthorization = void 0;
var e, t = require("../../../../../../util/regenerator-runtime.js"),
  r = (e = t) && e.__esModule ? e : {
    default: e
  };
exports.showPrivacyAuthorization = function() {
  return new Promise(function() {
    var e = function(e) {
      return function() {
        var t = e.apply(this, arguments);
        return new Promise((function(e, r) {
          return function n(o, i) {
            try {
              var u = t[o](i),
                a = u.value
            } catch (e) {
              return void r(e)
            }
            return u.done ? void e(a) : Promise.resolve(a).then((function(e) {
              n("next", e)
            }), (function(e) {
              n("throw", e)
            }))
          }("next")
        }))
      }
    }(r.default.mark((function e(t, n) {
      var o, i, u;
      return r.default.wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return o = !1, e.next = 3, wx.tcCommon.getPrivacyAuthorization(1);
          case 3:
            if (!(i = e.sent) || !i.agree) {
              e.next = 8;
              break
            }
            o = !0, e.next = 12;
            break;
          case 8:
            return e.next = 10, wx.tcCommon.showPrivacyAuthorization(1);
          case 10:
            u = e.sent, o = !(!u || !u.agree);
          case 12:
            t(o);
          case 13:
          case "end":
            return e.stop()
        }
      }), e, void 0)
    })));
    return function(t, r) {
      return e.apply(this, arguments)
    }
  }())
};