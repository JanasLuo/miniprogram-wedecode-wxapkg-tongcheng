function t(t) {
  return (Number(t).toString().split(".")[1] || "").length
}

function e(t, e) {
  return Number(Number(t).toFixed(e).toString().replace(".", ""))
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.add = function(r, o) {
  var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
    u = Math.max(t(r), t(o)),
    i = Math.pow(10, u),
    a = ((r = e(r, u)) + (o = e(o, u))) / i;
  return Number(a.toFixed(n))
}, exports.sub = function(r, o) {
  var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
    u = Math.max(t(r), t(o)),
    i = Math.pow(10, u),
    a = ((r = e(r, u)) - (o = e(o, u))) / i;
  return Number(a.toFixed(n))
}, exports.mul = function(r, o) {
  var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
    u = Math.max(t(r), t(o)),
    i = Math.pow(10, 2 * u),
    a = (r = e(r, u)) * (o = e(o, u)) / i;
  return Number(a.toFixed(n))
}, exports.div = function(r, o) {
  var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
    u = Math.max(t(r), t(o)),
    i = (r = e(r, u)) / (o = e(o, u));
  return Number(i.toFixed(n))
};