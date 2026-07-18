exports.__esModule = !0;
var e = require("./responseFormat.js"),
  s = require("./responseHeaders.js"),
  r = require("./responseProfile.js"),
  o = require("./responseXapiLog.js");
exports.addResponseInterceptors = function(p) {
  p.addResponseInterceptor(e.failResponseFormat), p.addResponseInterceptor(s.responseHeaders), p.addResponseInterceptor(r.responseProfile), p.addResponseInterceptor(o.responseXapiLog)
};