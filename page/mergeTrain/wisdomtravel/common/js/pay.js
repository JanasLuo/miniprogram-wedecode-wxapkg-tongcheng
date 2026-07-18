Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.handleBeforePay = function(n, r) {
  var o = n.serialId,
    i = n.amount,
    u = n.orderType,
    c = n.payMethod,
    p = n.type,
    m = n.ot;
  return new Promise((function(n) {
    (0, e.getPayInfo)({
      serialId: o,
      channel: t.channel,
      amount: i,
      orderType: u,
      payMethod: c
    }, r).then((function(e) {
      var t = {
          status: "error",
          isPay: !1,
          isSuccess: !1,
          message: "",
          promptConfig: [],
          payToken: {},
          code: ""
        },
        r = function(e) {
          var s = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            t = e || {},
            n = t.status,
            r = t.message,
            i = {
              code: s.payStatus || n || "",
              reason: r || "",
              reumber: o
            };
          a.pushEvent("book3_空空支付页", i, "支付拦截曝光", "xcx_1")
        };
      if ((0, s.checkIsSuccess)(e)) {
        var i = e.data,
          u = i.code,
          c = i.data;
        1 === u && c ? 1 === c.payStatus ? (t.status = "paid", t.isPaid = !0, t.message = "订单已支付") : 1 === c.isSuccess ? (t.status = "success", t.isSuccess = !0, t.message = "支付校验通过", t.payToken = c.payToken || {}) : (t.status = "fail", t.message = "支付校验失败", t.promptConfig = c.promptConfig || [], r(t, c)) : (t.message = e.message || "支付失败，请稍后重试", (4 == p || 2 == p || 10 == p || 16 == p || 17 == p) && c.promptConfig && c.promptConfig.buttonList && c.promptConfig.buttonList.length && (t.status = "fail", t.message = "支付校验失败", t.promptConfig = c.promptConfig || []), (4 === p || 4 === m) && r(t, c)), t.code = u
      } else t.message = "请求失败，请稍后重试", (4 === p || 4 === m) && r({
        status: e.code,
        message: e.message || t.message
      }, {});
      n(t)
    }))
  }))
}, exports.wechatPay = function(e) {
  return new Promise((function(s) {
    var t = {
      status: "fail",
      isSuccess: !1
    };
    wx.requestPayment({
      timeStamp: e.timeStamp,
      nonceStr: e.nonceStr,
      package: e.package,
      signType: e.signType,
      paySign: e.paySign,
      success: function(e) {
        "requestPayment:ok" === e.errMsg && (t.status = "successs", t.isSuccess = !0), s(t)
      },
      fail: function(e) {
        "requestPayment:fail cancel" == e.errMsg && (t.status = "cancel"), s(t)
      }
    })
  }))
};
var e = require("./api/pay"),
  s = require("./util.js"),
  t = (require("../../../../../util/regenerator-runtime.js"), require("./config.js")),
  a = require("../../../../mergeTraincommon/script/tUtil");