exports.__esModule = !0;
var e = require("../common/validateStatus.js"),
  t = require("../afterRequest/failResponse.js");
exports.failResponseFormat = function(a) {
  var s = a.statusCode,
    r = a.data;
  return e.validateStatus(s, r) || (a.__isError__ = !0, a.data = t.getFailResponseData(a)), a
};