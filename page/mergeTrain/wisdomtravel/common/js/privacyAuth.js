var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");

function r(e) {
  return function() {
    var r = e.apply(this, arguments);
    return new Promise((function(e, t) {
      return function n(i, o) {
        try {
          var a = r[i](o),
            u = a.value
        } catch (e) {
          return void t(e)
        }
        return a.done ? void e(u) : Promise.resolve(u).then((function(e) {
          n("next", e)
        }), (function(e) {
          n("throw", e)
        }))
      }("next")
    }))
  }
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.showPrivacyAuthorization = void 0;
var t, n = require("../../../../mergeTraincommon/new/script/api"),
  i = require("../../../../mergeTraincommon/new/script/reqService"),
  o = (t = i) && t.__esModule ? t : {
    default: t
  },
  a = (require("../../../../../util/regenerator-runtime.js"), "AuthorizationPop");
exports.showPrivacyAuthorization = function() {
  var t, i = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
  return new Promise((t = r(e().mark((function r(t, u) {
    var s, c, v, m;
    return e().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          return s = !0, e.next = 3, wx.tcCommon.getPrivacyAuthorization(1);
        case 3:
          if (!(c = e.sent) || !c.agree) {
            e.next = 8;
            break
          }
          s = !0, e.next = 23;
          break;
        case 8:
          return e.next = 10, o.default.apiGet(n.apiList.getUnionIdAbTest, {
            keyNames: a
          });
        case 10:
          if (!(v = e.sent) || !v[a]) {
            e.next = 22;
            break
          }
          if (!i) {
            e.next = 19;
            break
          }
          return e.next = 15, wx.tcCommon.showPrivacyAuthorization(1);
        case 15:
          m = e.sent, s = !(!m || !m.agree), e.next = 20;
          break;
        case 19:
          s = !1;
        case 20:
          e.next = 23;
          break;
        case 22:
          s = !0;
        case 23:
          t(s);
        case 24:
        case "end":
          return e.stop()
      }
    }), r, void 0)
  }))), function(e, r) {
    return t.apply(this, arguments)
  }))
};