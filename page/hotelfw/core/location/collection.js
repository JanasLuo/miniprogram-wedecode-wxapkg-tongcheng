function t(t) {
  void 0 === t && (t = !1);
  var e = new Date;
  i = Math.random().toFixed(5) + "|" + e.getFullYear() + e.getMonth() + e.getDate() + e.getHours(), o = e, n = [], r = t
}
var e = function() {
    return wx.tn.tsCommon.__assign.apply("", arguments)
  },
  o = "",
  i = "",
  n = [],
  r = !1;
module.exports = {
  init: t,
  send: function(a, s, g, u) {
    if (void 0 === s && (s = {}), void 0 === g && (g = {}), !r) {
      var l = this.xlog,
        _ = this.$utils;
      if (!o || !i) return void t();
      if (_.isString(a)) {
        var d = {
          key: a = "tech_lc_" + a,
          str1: i,
          str2: n.join("|"),
          time: new Date - o,
          poi1: _.get(s, "coord.lat", 0) + "," + _.get(s, "coord.lng", 0)
        };
        u && (d.page_url = u.is || u.route || u.__route__ || _.get(u, "$route.path") || "", d.pt = _.get(u, "$route.name") || _.get(u, "is") || _.get(u, "route") || _.get(u, "__route__") || ""), l("lib", e({}, d, g, {
          int_locationTime: +new Date
        })), n.push(a)
      }
    }
  },
  sendReXlog: function(t, e) {
    r && (t = "silent_" + t), wx.tn.getShadowInstance().xlog(t, e)
  }
};