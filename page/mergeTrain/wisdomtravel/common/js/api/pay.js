Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.getPayInfo = function(t) {
  var o = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  return (0, e.post)(r.apiHost + "/smarttravelbff/pay/beforePay", t, o)
};
var e = require("../http/index"),
  r = require("../config");