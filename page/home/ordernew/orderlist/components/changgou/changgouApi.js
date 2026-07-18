Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.checkData = n, exports.getChangGouStore = function() {
  return n(e) ? e : null
}, exports.isExpired = function() {
  return (new Date).getTime() - t > 12e4
}, exports.storeChangGou = function(r) {
  n(r) && (e = r), t = (new Date).getTime()
};
var e = null,
  t = 0;

function n(e) {
  return null != e && e.IsSucess && e.Body && e.Body.length
}