var e = require("../../../../@babel/runtime/helpers/regeneratorRuntime");
var n = require("../../../mergeTraincommon/script/tUtil");
Page({
  data: {},
  onLoad: function(e) {
    var t = null;
    if (e.payToken) try {
      t = JSON.parse(decodeURIComponent(e.payToken)), this.pay(t)
    } catch (e) {}
    t || n.showToast("支付参数异常", (function() {
      wx.navigateBack()
    })), n.pageEvent()
  },
  pay: function(n) {
    var t = this;
    return function(e) {
      return function() {
        var n = e.apply(this, arguments);
        return new Promise((function(e, t) {
          return function r(o, a) {
            try {
              var i = n[o](a),
                c = i.value
            } catch (e) {
              return void t(e)
            }
            return i.done ? void e(c) : Promise.resolve(c).then((function(e) {
              r("next", e)
            }), (function(e) {
              r("throw", e)
            }))
          }("next")
        }))
      }
    }(e().mark((function r() {
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            t.payment(n).then((function(e) {
              t.backH5(e)
            }));
          case 1:
          case "end":
            return e.stop()
        }
      }), r, t)
    })))()
  },
  payment: function(e) {
    return new Promise((function(n) {
      wx.requestPayment({
        timeStamp: e.timeStamp,
        nonceStr: e.nonceStr,
        package: e.package,
        paySign: e.paySign,
        signType: e.signType || "MD5",
        success: function() {
          n("success")
        },
        fail: function() {
          n("fail")
        }
      })
    }))
  },
  backH5: function(e) {
    var n = this.options,
      t = n.sucUrl,
      r = void 0 === t ? "" : t,
      o = n.failUrl,
      a = void 0 === o ? "" : o,
      i = "";
    if (i = "success" == e ? decodeURIComponent(r) : decodeURIComponent(a)) {
      var c = i + (i.indexOf("?") > -1 ? "&" : "?") + "payResult=" + e;
      return c = '/page/home/webview/webview?needwrap=1&navBg={"frontColor":"#ffffff", "backgroundColor":"#59b76f"}&src=' + encodeURIComponent(c), void wx.redirectTo({
        url: c
      })
    }
    wx.navigateBack()
  }
});