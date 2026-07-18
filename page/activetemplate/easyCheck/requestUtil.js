Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.fetchApi = function(r) {
  var i = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
    u = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "POST";
  return new Promise((function(a, s) {
    (0, n.getUnionid)((function(n, c, l, p) {
      (0, t.requestData)({
        url: o + r,
        method: u,
        header: {
          "Content-Type": "application/json",
          platform: "WX_MP",
          userToken: p
        },
        data: e({}, i),
        success: function(e) {
          var t = e.data;
          a(t)
        },
        fail: function(e) {
          s(e)
        }
      })
    }), (function() {}), !0)
  }))
}, exports.simpleFetchApi = function(e) {
  var n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
    r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "POST";
  return new Promise((function(i, u) {
    (0, t.requestData)({
      url: o + e,
      method: r,
      header: {
        "Content-Type": "application/json"
      },
      data: n,
      success: function(e) {
        var t = e.data;
        i(t)
      },
      fail: function(e) {
        u(e)
      }
    })
  }))
}, exports.urlhost = void 0;
var e = require("../../../@babel/runtime/helpers/objectSpread2"),
  t = require("../../../util/util"),
  n = require("../../../util/userInfo"),
  o = "".concat("https://wx.17u.cn");
exports.urlhost = o;