var e = require("../../../../@babel/runtime/helpers/regeneratorRuntime");

function r(e) {
  return function() {
    var r = e.apply(this, arguments);
    return new Promise((function(e, t) {
      return function n(i, u) {
        try {
          var a = r[i](u),
            o = a.value
        } catch (e) {
          return void t(e)
        }
        return a.done ? void e(o) : Promise.resolve(o).then((function(e) {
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
}), exports.apiPost = exports.apiGet = exports.apiList = void 0;
var t = require("../../new/script/api");
Object.defineProperty(exports, "apiList", {
  enumerable: !0,
  get: function() {
    return t.apiList
  }
});
var n, i = require("../../new/script/reqService"),
  u = (n = i) && n.__esModule ? n : {
    default: n
  };
exports.apiGet = function(t) {
  return n = r(e().mark((function r(n) {
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, u.default.apiGet(t, n);
          case 2:
            return e.abrupt("return", e.sent);
          case 3:
          case "end":
            return e.stop()
        }
      }), r, void 0)
    }))),
    function(e) {
      return n.apply(this, arguments)
    };
  var n
}, exports.apiPost = function(t) {
  return n = r(e().mark((function r(n) {
      var i;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, u.default.apiPost(t, n);
          case 2:
            return i = e.sent, e.abrupt("return", i);
          case 4:
          case "end":
            return e.stop()
        }
      }), r, void 0)
    }))),
    function(e) {
      return n.apply(this, arguments)
    };
  var n
};