Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("./Tracer").default;
exports.payment = function(r) {
  var t = r.fail;
  r.fail = function(r) {
    e.putData({
      event_name: "paymentError",
      log_level: "warn",
      error_msg: r.errMsg,
      target: r.errMsg,
      extend_info: {
        error: r
      }
    }), t && t(r)
  }, wx.requestPayment(r)
};