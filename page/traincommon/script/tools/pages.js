var r = {
  getCurrPageUrl: function() {
    var r = getCurrentPages();
    return r[r.length - 1].route
  },
  findPageUrlAt: function(r) {
    var e = getCurrentPages();
    for (var t in e)
      if (e[t].route.indexOf(r) > -1) return t;
    return -1
  },
  findMuchPageUrlAt: function(r) {
    var e = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
    Array.isArray(r) || (r = [r]);
    var t = getCurrentPages() || [],
      n = function(e) {
        var n = t[e].route || "";
        return r.findIndex((function(r) {
          return n.indexOf(r) > -1
        })) > -1
      };
    if (e) {
      for (var u = t.length - 1; u >= 0; u--)
        if (n(u)) return u
    } else {
      u = 0;
      for (var g = t.length; g > u; u++)
        if (n(u)) return u
    }
    return -1
  },
  getPrevPageUrl: function() {
    var r = getCurrentPages();
    return r.length > 1 ? r[r.length - 2].route : ""
  },
  getCurrentPageArgs: function(r) {
    var e = getCurrentPages(),
      t = e[e.length - 1].options;
    return r ? t[r] : t
  },
  getCurrentPageUrlWithArgs: function() {
    var r = getCurrentPages(),
      e = r[r.length - 1],
      t = e.route,
      n = e.options,
      u = "/" + t + "?";
    for (var g in n) {
      u += g + "=" + n[g] + "&"
    }
    return u.substring(0, u.length - 1)
  },
  refreshCurrentPage: function() {
    var r = this.getCurrentPageUrlWithArgs();
    wx.redirectTo({
      url: r
    })
  }
};
module.exports = r;