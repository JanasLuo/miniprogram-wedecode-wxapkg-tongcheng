var r = {
  getCurrentPageUrlWithArgs: function() {
    var r = getCurrentPages(),
      t = r[r.length - 1],
      e = t.route,
      n = t.options,
      g = "/" + e + "?";
    for (var s in n) {
      g += s + "=" + n[s] + "&"
    }
    return g.substring(0, g.length - 1)
  }
};
module.exports = r;