var n = function() {
  return wx.tn.tsCommon.__assign.apply("", arguments)
};
module.exports = function(c, l, t) {
  return function() {
    for (var l = [], e = 0; e < arguments.length; e++) l[e] = arguments[e];
    var s = wx.elong_utils.isFunction,
      o = l[0] || {},
      i = o.success,
      u = o.fail,
      a = o.complete,
      r = !(s(i) || s(u) || s(a));
    return new Promise((function(e, s) {
      var f = l.slice(1, l.length);
      r ? t.call(c, n({}, o, {
        success: e,
        fail: s
      })) : (o.fail = function(n) {
        u && u.call(c, n), s(n)
      }, o.success = function(n) {
        i && i.call(c, n), e(n)
      }, o.complete = function(n) {
        a && a.call(c, n)
      }, t.call.apply(t, [c, n({}, o)].concat(f)))
    }))
  }
};