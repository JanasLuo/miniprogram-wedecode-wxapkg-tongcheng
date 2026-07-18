var e = require("../../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var r = t(require("../../../../../utils/api")),
  n = t(require("../../../../../utils/navigation"));
wx.tn.regeneratorRuntime;
module.exports = {
  getSidNoticeFn: function() {
    var t = this;
    return function(e) {
      return function() {
        var t = e.apply(this, arguments);
        return new Promise((function(e, r) {
          return function n(i, o) {
            try {
              var u = t[i](o),
                a = u.value
            } catch (e) {
              return void r(e)
            }
            return u.done ? void e(a) : Promise.resolve(a).then((function(e) {
              n("next", e)
            }), (function(e) {
              n("throw", e)
            }))
          }("next")
        }))
      }
    }(e().mark((function n() {
      var i;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, r.default.getSidNotice({
              params: {
                resourceId: t.sceneryId
              }
            });
          case 2:
            (i = e.sent) && 200 === i.StateCode && i.Body && i.Body.interception && i.Body.url && t.setData({
              sidNotice: i.Body
            });
          case 4:
          case "end":
            return e.stop()
        }
      }), n, t)
    })))()
  },
  goBannerTips: function() {
    n.default.go({
      url: "/page/home/webview/webview?src=" + encodeURIComponent(this.data.sidNotice.url)
    })
  }
};