var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");
var t, r = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
    }
    return e
  },
  n = require("../../../utils/api"),
  o = (t = n) && t.__esModule ? t : {
    default: t
  };
wx.tn.regeneratorRuntime;
module.exports = {
  list: [],
  getList: function() {
    var t = this;
    return function(e) {
      return function() {
        var t = e.apply(this, arguments);
        return new Promise((function(e, r) {
          return function n(o, u) {
            try {
              var a = t[o](u),
                i = a.value
            } catch (e) {
              return void r(e)
            }
            return a.done ? void e(i) : Promise.resolve(i).then((function(e) {
              n("next", e)
            }), (function(e) {
              n("throw", e)
            }))
          }("next")
        }))
      }
    }(e().mark((function n() {
      var u, a;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (t.list.length) {
              e.next = 12;
              break
            }
            return e.prev = 1, e.next = 4, o.default.getCountryCode({
              method: "GET"
            });
          case 4:
            u = e.sent, a = u.Body, t.list = a.map((function(e) {
              return r({}, e, {
                label: "+" + e.countryCode + " " + e.nameShort
              })
            })), e.next = 12;
            break;
          case 9:
            e.prev = 9, e.t0 = e.catch(1), console.log(e.t0);
          case 12:
            return e.abrupt("return", t.list);
          case 13:
          case "end":
            return e.stop()
        }
      }), n, t, [
        [1, 9]
      ])
    })))()
  }
};