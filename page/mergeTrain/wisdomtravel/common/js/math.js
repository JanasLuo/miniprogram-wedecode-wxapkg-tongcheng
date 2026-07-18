var t = function(t, e) {
    var a = +(t + "").replace(".", ""),
      n = +(e + "").replace(".", ""),
      i = r(t) + r(e);
    return a * n / Math.pow(10, i)
  },
  r = function(t) {
    var r = (t + "").split("."),
      e = 0;
    return void 0 !== r[1] && r[1].length > 0 && (e = r[1].length), e
  };
module.exports = {
  add: function(t, r) {
    var e, a, n = void 0,
      i = void 0;
    try {
      n = t.toString().split(".")[1].length
    } catch (t) {
      n = 0
    }
    try {
      i = r.toString().split(".")[1].length
    } catch (t) {
      i = 0
    }
    if (a = Math.abs(n - i), e = Math.pow(10, Math.max(n, i)), a > 0) {
      var o = Math.pow(10, a);
      n > i ? (t = Number(t.toString().replace(".", "")), r = Number(r.toString().replace(".", "")) * o) : (t = Number(t.toString().replace(".", "")) * o, r = Number(r.toString().replace(".", "")))
    } else t = Number(t.toString().replace(".", "")), r = Number(r.toString().replace(".", ""));
    return (t + r) / e
  },
  subtract: function(e, a) {
    var n = Math.max(r(e), r(a)),
      i = Math.pow(10, n);
    return (t(e, i) - t(a, i)) / i
  },
  multiply: t,
  division: function(t, r) {
    var e = 0,
      a = 0;
    try {
      e = t.toString().split(".")[1].length
    } catch (t) {}
    try {
      a = r.toString().split(".")[1].length
    } catch (t) {}
    return Number(t.toString().replace(".", "")) / Number(r.toString().replace(".", "")) * Math.pow(10, a - e)
  }
};