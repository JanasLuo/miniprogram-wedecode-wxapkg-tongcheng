Object.defineProperty(exports, "__esModule", {
  value: !0
});
var r = {};
exports.default = {
  on: function(e, a, t) {
    var n = [a, t],
      i = r[e];
    Array.isArray(i) ? i.push(n) : r[e] = [n]
  },
  remove: function(e, a) {
    var t = r[e];
    Array.isArray(t) && (r[e] = t.filter((function(r) {
      return r[0] != a
    })))
  },
  emit: function(e, a) {
    var t = r[e];
    Array.isArray(t) && t.map((function(r) {
      var e = r[0];
      r[1].call(e, a)
    }))
  }
};