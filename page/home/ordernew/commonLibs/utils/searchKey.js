Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.searchKeyFromAPI = void 0;
var r = require("./utils");
exports.searchKeyFromAPI = function(e) {
  var i = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  if (i && i.SearchTrigger && i.SearchTrigger.length > 0) {
    var t = i.SearchTrigger.find((function(r) {
      return r.Keyword === e
    }));
    return !(!t || !t.Link || ((0, r.openUrl)(t.Link), 0))
  }
  return !1
};