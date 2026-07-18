var r = 2887;
module.exports = {
  CreateLuhnSign: function(e, t) {
    e = parseInt(e), t = parseInt(t);
    for (var a = 0; e > 0;) {
      var o = e % 10;
      if (o % 2 == 1 || 0 === o) a += o;
      else {
        var n = 2 * o;
        a += 10 > n ? n : n % 10 + Math.floor(n / 10)
      }
      e = Math.floor(e / 10)
    }
    return (a += t) % r
  }
};