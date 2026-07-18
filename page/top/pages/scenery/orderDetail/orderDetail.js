var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");
var r, n, t = require("../../../utils/navigation"),
  i = (r = t) && r.__esModule ? r : {
    default: r
  },
  o = require("../../../utils/config"),
  u = require("../../../utils/proxy.js").$Page;
wx.tn.regeneratorRuntime;
u({
  onLoad: (n = function(e) {
    return function() {
      var r = e.apply(this, arguments);
      return new Promise((function(e, n) {
        return function t(i, o) {
          try {
            var u = r[i](o),
              a = u.value
          } catch (e) {
            return void n(e)
          }
          return u.done ? void e(a) : Promise.resolve(a).then((function(e) {
            t("next", e)
          }), (function(e) {
            t("throw", e)
          }))
        }("next")
      }))
    }
  }(e().mark((function r(n) {
    var t, u, a;
    return e().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          t = Object.keys(n).map((function(e) {
            return e + "=" + n[e]
          })).join("&"), u = o.mobile + "scenery_2/#/pages/orderDetail/orderDetail?" + t, a = "/page/home/webview/webview?src=" + encodeURIComponent(u) + "&needSectoken=1&hideShare=1&isRdUserId=1", i.default.redirectTo({
            url: a
          });
        case 4:
        case "end":
          return e.stop()
      }
    }), r, this)
  }))), function(e) {
    return n.apply(this, arguments)
  })
});