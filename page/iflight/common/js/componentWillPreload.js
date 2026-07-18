Object.defineProperty(exports, "__esModule", {
  value: !0
});
var a = require("./wxUtils");
exports.default = function(e) {
  return e.isPreload && (e.$preload = function(e) {
    (0, a.wxIFlightGlobalData)("preload", e)
  }, e.$preloadData = function() {
    return (0, a.wxIFlightGlobalData)("preload")
  }, e.$cleanPreloadData = function() {
    (0, a.clearIFlightGlobalData)("preload")
  }), e
};