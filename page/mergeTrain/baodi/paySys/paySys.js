var e = require("../../../../@babel/runtime/helpers/regeneratorRuntime");
var t, n = require("../../../mergeTraincommon/new/script/reqService"),
  a = (t = n) && t.__esModule ? t : {
    default: t
  },
  r = require("../../../mergeTraincommon/new/script/api"),
  i = require("../../../mergeTraincommon/script/tUtil");
require("../../../../util/regenerator-runtime.js");
Page({
  data: {},
  onLoad: function(e) {
    var t = [];
    if (e.args) try {
      t = JSON.parse(decodeURIComponent(e.args))
    } catch (e) {}
    t.length ? this.pay(t) : (i.showToast("支付参数异常", (function() {
      wx.navigateBack()
    })), i.pushEvent("baodiPayError")), i.pageEvent()
  },
  pay: function(t) {
    var n = this;
    return function(e) {
      return function() {
        var t = e.apply(this, arguments);
        return new Promise((function(e, n) {
          return function a(r, i) {
            try {
              var o = t[r](i),
                s = o.value
            } catch (e) {
              return void n(e)
            }
            return o.done ? void e(s) : Promise.resolve(s).then((function(e) {
              a("next", e)
            }), (function(e) {
              a("throw", e)
            }))
          }("next")
        }))
      }
    }(e().mark((function o() {
      var s, c, u, p, f, d, v;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (i.showLoading(), s = {}, !(t.length > 1)) {
              e.next = 12;
              break
            }
            return c = {
              orderInfoList: t,
              payMethod: "1"
            }, e.next = 6, a.default.apiPost(r.apiList.unionPay, c);
          case 6:
            if (e.t0 = e.sent, e.t0) {
              e.next = 9;
              break
            }
            e.t0 = {};
          case 9:
            s = e.t0, e.next = 20;
            break;
          case 12:
            return (u = t[0] || {}).payMethod = "1", e.next = 16, a.default.apiPost(r.apiList.fastPay, u);
          case 16:
            if (e.t1 = e.sent, e.t1) {
              e.next = 19;
              break
            }
            e.t1 = {};
          case 19:
            s = e.t1;
          case 20:
            if (i.hideLoading(), p = "fail", f = s.data || {}, d = f.isSuccess, v = f.payToken, !d || !v) {
              e.next = 30;
              break
            }
            return e.next = 26, n.payment(v);
          case 26:
            p = e.sent, n.backH5({
              status: p
            }), e.next = 31;
            break;
          case 30:
            i.showToast("支付参数异常", (function() {
              n.backH5({
                status: p
              })
            }));
          case 31:
          case "end":
            return e.stop()
        }
      }), o, n)
    })))()
  },
  payment: function(e) {
    return new Promise((function(t) {
      wx.requestPayment({
        timeStamp: e.timeStamp,
        nonceStr: e.nonceStr,
        package: e.package,
        paySign: e.paySign,
        signType: e.signType || "MD5",
        success: function() {
          t("success")
        },
        fail: function() {
          t("fail")
        }
      })
    }))
  },
  backH5: function() {
    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
    if (this.options._userKey) return i.postH5TempData({
      userKey: this.options._userKey,
      data: e
    }), void wx.navigateBack();
    var t = this.options,
      n = t.sucUrl,
      a = void 0 === n ? "" : n,
      r = t.failUrl,
      o = void 0 === r ? "" : r,
      s = "";
    if (s = "success" == e.status ? decodeURIComponent(a) : decodeURIComponent(o)) {
      var c = s + (s.indexOf("?") > -1 ? "&" : "?") + "payResult=" + e.status,
        u = encodeURIComponent;
      return c = "/page/home/webview/webview?newapp=1&needwrap=1&isSocket=TravelTrainH5&src=" + u(c) + '&navBg={"frontColor":"#ffffff", "backgroundColor":"#06c584"}', void wx.redirectTo({
        url: c
      })
    }
    wx.navigateBack()
  }
});