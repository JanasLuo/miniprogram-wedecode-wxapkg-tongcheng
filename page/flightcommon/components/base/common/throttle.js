Object.defineProperty(exports, "__esModule", {
  value: !0
});
exports.throttle = function(e, t, n) {
  var l, u = null;
  return function() {
    var o = this,
      r = arguments,
      a = new Date;
    u || (u = Date.now()), clearTimeout(l), a - u >= n ? (e.apply(o, r), u = null) : l = setTimeout((function() {
      e.apply(o, r), u = null
    }), t)
  }
};