var e = require("../../../../@babel/runtime/helpers/interopRequireDefault").default;
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.vm = void 0;
var n = e(require("../../../../util/common")),
  t = {
    getThis: function() {},
    calcCh: function(e, n) {
      var t = "46";
      if (e += "") {
        var i = e.split(",").filter((function(e) {
          return !!e
        }));
        i && i.length > 0 && i.length <= 3 && (3 == i.length && (t = [i[0], i[2], n].join(",")), 1 != i.length && 2 != i.length || (i.push(n), t = i.join(",")))
      } else t = n;
      return t
    },
    calcIf: function(e) {
      return e || "22222222"
    },
    calcOf: function(e) {
      return e || "10000000"
    },
    page: function(e, i) {
      if ("2003" == i) {
        var o = t.if || "22222222",
          r = t.ch || "46",
          u = t.of || "10000000",
          c = t.innerRefid || "";
        c && (e = wx.homeUtil.commonVm.urlAddParams(e, {
          innerRefid: c
        })), n.default.newPage({
          pagename: e,
          productCode: i,
          inf: o,
          ch: r,
          of: u,
          expandfield: {
            inf: o,
            ch: r,
            of: u
          },
          innerRefid: c
        })
      } else n.default.page(e, i)
    },
    getLocationEnabled: function() {
      var e;
      return null !== (e = wx.tcUtil.getSystemInfoSync()) && void 0 !== e && e.locationEnabled ? 2 : 3
    },
    getUserLocationAuth: require("../util/index").getUserLocationAuth,
    getLocationAuth: function() {
      var e = 2;
      return new Promise((function(n) {
        wx.authorize({
          scope: "scope.userLocation",
          success: function() {
            e = 0
          },
          complete: function() {
            n(e)
          }
        }), setTimeout((function() {
          n(e)
        }), 1e4)
      }))
    }
  };
exports.vm = t;