var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");
var t, r = require("../../../utils/api"),
  n = (t = r) && t.__esModule ? t : {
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
          return function n(u, i) {
            try {
              var o = t[u](i),
                a = o.value
            } catch (e) {
              return void r(e)
            }
            return o.done ? void e(a) : Promise.resolve(a).then((function(e) {
              n("next", e)
            }), (function(e) {
              n("throw", e)
            }))
          }("next")
        }))
      }
    }(e().mark((function r() {
      var u, i;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (t.list.length) {
              e.next = 12;
              break
            }
            return e.prev = 1, e.next = 4, n.default.getCountryFirstLetter({
              method: "GET"
            });
          case 4:
            u = e.sent, i = u.Body, t.list = i, e.next = 12;
            break;
          case 9:
            e.prev = 9, e.t0 = e.catch(1), console.log(e.t0);
          case 12:
            return e.abrupt("return", t.list);
          case 13:
          case "end":
            return e.stop()
        }
      }), r, t, [
        [1, 9]
      ])
    })))()
  }
};