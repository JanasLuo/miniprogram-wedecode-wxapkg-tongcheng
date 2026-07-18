Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.ajax = function(n) {
  return new Promise((function(o, i) {
    (0, t.getUnionid)((function(t, r, u, a) {
      (0, e.requestData)({
        url: "https://wx.17u.cn/" + n.url,
        header: {
          platform: "WX_MP",
          userToken: a
        },
        method: n.method || "post",
        data: n.data,
        success: function(e) {
          o(e)
        },
        fail: function(e) {
          i(e)
        }
      })
    }), (function(e) {
      i(e)
    }))
  }))
}, exports.go = function() {
  var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
    t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
    n = wx.navigateTo;
  if (t) return void(n = wx.navigateToMiniProgram)({
    path: e,
    appId: t
  });
  0 == e.indexOf("https://") && (e = "/page/home/webview/webview?src=".concat(encodeURIComponent(e))), 0 == e.indexOf("/page/home/index/index") && (n = wx.reLaunch), e && n({
    url: e
  })
};
var e = require("../../../util/util"),
  t = require("../../../util/userInfo");