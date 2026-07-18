function e(e) {
  return function(r, t, s) {
    try {
      return JSON[e](r, t, s)
    } catch (t) {
      var n = getCurrentPages() || [],
        o = n[n.length - 1];
      o && "function" == typeof o.error && o.error({
        key: "JSON_PARSE_ERROR",
        method_name: e,
        message: r,
        text_stack: t && (t.stack || t.message) || t
      })
    }
  }
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.jsonStringify = exports.jsonParse = void 0;
var r = e("parse");
exports.jsonParse = r;
var t = e("stringify");
exports.jsonStringify = t;