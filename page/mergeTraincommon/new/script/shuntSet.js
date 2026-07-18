function t(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}

function e(t) {
  return function() {
    var e = t.apply(this, arguments);
    return new Promise((function(t, r) {
      return function n(u, i) {
        try {
          var a = e[u](i),
            s = a.value
        } catch (t) {
          return void r(t)
        }
        return a.done ? void t(s) : Promise.resolve(s).then((function(t) {
          n("next", t)
        }), (function(t) {
          n("throw", t)
        }))
      }("next")
    }))
  }
}

function r(t, e) {
  return o[t] = e, e
}

function n(t) {
  return o[t] || ""
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.shuntSet = exports.ShuntKeys = void 0;
var u, i = t(require("./../script/reqService")),
  a = require("./../script/api"),
  s = t(require("../../../../util/regenerator-runtime")),
  o = {},
  c = (u = e(s.default.mark((function t(e) {
    var n, u, o, c;
    return s.default.wrap((function(t) {
      for (;;) switch (t.prev = t.next) {
        case 0:
          return n = Array.isArray(e) ? e : [e], t.next = 3, i.default.apiPost(a.apiList.configuration, {
            keys: n,
            raw: !0
          });
        case 3:
          if (t.t0 = t.sent, t.t0) {
            t.next = 6;
            break
          }
          t.t0 = {};
        case 6:
          for (c in u = t.t0, o = u.iTrainSwitch || {}) r(c, o[c]);
          return t.abrupt("return", o);
        case 10:
        case "end":
          return t.stop()
      }
    }), t, this)
  }))), function(t) {
    return u.apply(this, arguments)
  }),
  f = function() {
    var t = e(s.default.mark((function t(e) {
      return s.default.wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return t.next = 2, c(e);
          case 2:
            return t.t0 = e, t.abrupt("return", t.sent[t.t0]);
          case 4:
          case "end":
            return t.stop()
        }
      }), t, this)
    })));
    return function(e) {
      return t.apply(this, arguments)
    }
  }(),
  p = exports.ShuntKeys = {};
exports.shuntSet = {
  getAbs: c,
  getSingleAbValue: f,
  keys: p,
  getSyncValue: n,
  isSyncValue: function(t) {
    var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "A";
    return n(t) === e
  }
};