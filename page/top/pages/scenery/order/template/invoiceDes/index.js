var e = require("../../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var n = t(require("../../../../../utils/api")),
  r = require("../../../../../utils/config"),
  o = t(require("../../../../../utils/navigation"));
wx.tn.regeneratorRuntime;
module.exports = {
  getHealthInfoFn: function() {
    var t = this;
    return function(e) {
      return function() {
        var t = e.apply(this, arguments);
        return new Promise((function(e, n) {
          return function r(o, i) {
            try {
              var a = t[o](i),
                u = a.value
            } catch (e) {
              return void n(e)
            }
            return a.done ? void e(u) : Promise.resolve(u).then((function(e) {
              r("next", e)
            }), (function(e) {
              r("throw", e)
            }))
          }("next")
        }))
      }
    }(e().mark((function r() {
      var o;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, n.default.getLocalhealthCode({
              params: {
                sceneryId: t.sceneryId
              }
            });
          case 2:
            (o = e.sent) && 200 === o.StateCode && o.Body && t.setData({
              healthInfo: o.Body
            });
          case 4:
          case "end":
            return e.stop()
        }
      }), r, t)
    })))()
  },
  openNoticeCon: function() {
    this.setData({
      textPopVisible: !0,
      textPopObj: {
        title: "预订提示",
        content: this.data.healthInfo.noticeContent,
        btnText: "知道了"
      }
    })
  },
  handleTo: function(e) {
    var t = e.currentTarget.dataset.type,
      n = r.mobile + "ticketfun/" + t;
    "toService" === t && (n = "https://privacy-policy-w.elong.com/privacyApp/link/latest/customVersionHtml?appkey=hzjiVJQi6UHS&customPolicyId=15");
    var i = "/page/home/webview/webview?src=" + encodeURIComponent(n) + "&hideShare=1&isRdUserld=1";
    o.default.go({
      url: i
    })
  }
};