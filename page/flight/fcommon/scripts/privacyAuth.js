function t(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}

function e(t) {
  return function() {
    var e = t.apply(this, arguments);
    return new Promise((function(t, r) {
      return function n(u, a) {
        try {
          var o = e[u](a),
            i = o.value
        } catch (t) {
          return void r(t)
        }
        return o.done ? void t(i) : Promise.resolve(i).then((function(t) {
          n("next", t)
        }), (function(t) {
          n("throw", t)
        }))
      }("next")
    }))
  }
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.getPrivacyAuthStatus = exports.showPrivacyAuthorization = void 0;
var r, n = t(require("../../../../util/regenerator-runtime"));
t(require("./utils.js")), exports.showPrivacyAuthorization = function() {
  return new Promise((t = e(n.default.mark((function t(e, r) {
    var u, a, o;
    return n.default.wrap((function(t) {
      for (;;) switch (t.prev = t.next) {
        case 0:
          return u = {
            next: 0,
            agree: !1
          }, t.next = 3, wx.tcCommon.getPrivacyAuthorization(1);
        case 3:
          if (!(a = t.sent) || !a.agree) {
            t.next = 8;
            break
          }
          u = {
            next: 1
          }, t.next = 12;
          break;
        case 8:
          return t.next = 10, wx.tcCommon.showPrivacyAuthorization(1);
        case 10:
          o = t.sent, u.agree = !(!o || !o.agree);
        case 12:
          e(u);
        case 13:
        case "end":
          return t.stop()
      }
    }), t, void 0)
  }))), function(e, r) {
    return t.apply(this, arguments)
  }));
  var t
}, exports.getPrivacyAuthStatus = (r = e(n.default.mark((function t() {
  return n.default.wrap((function(t) {
    for (;;) switch (t.prev = t.next) {
      case 0:
        return t.abrupt("return", new Promise(function() {
          var t = e(n.default.mark((function t(e, r) {
            var u, a;
            return n.default.wrap((function(t) {
              for (;;) switch (t.prev = t.next) {
                case 0:
                  return u = {
                    status: 0
                  }, t.next = 3, wx.tcCommon.getPrivacyAuthorization(1);
                case 3:
                  (a = t.sent) && a.agree || (u.status = 1), e(u);
                case 6:
                case "end":
                  return t.stop()
              }
            }), t, void 0)
          })));
          return function(e, r) {
            return t.apply(this, arguments)
          }
        }()));
      case 1:
      case "end":
        return t.stop()
    }
  }), t, void 0)
}))), function() {
  return r.apply(this, arguments)
});