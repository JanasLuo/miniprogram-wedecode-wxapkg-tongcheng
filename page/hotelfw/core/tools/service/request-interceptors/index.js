exports.__esModule = !0;
var e = require("./base.js"),
  r = require("./requestAdapter.js"),
  t = require("./hot-config-merge.js");
exports.addRequestInterceptors = function(s) {
  s.addRequestInterceptor(e.baseInterceptors), s.addRequestInterceptor(t.hotConfigMerge), s.addRequestInterceptor(r.requestAdapter)
};