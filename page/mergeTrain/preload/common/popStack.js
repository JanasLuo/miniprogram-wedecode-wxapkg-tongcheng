var i = {},
  e = {};
module.exports = {
  setStore: function(i, t) {
    e[i] = t
  },
  getStore: function(i) {
    return e[i]
  },
  init: function(e, t) {
    e && (i[e] = {
      firstTime: Date.now(),
      overTime: t || 6e3,
      hasPop: !1,
      popList: new Array(5).fill(null)
    }, i[e].timer = setTimeout((function() {
      var t = i[e],
        o = t.hasPop,
        r = t.popList;
      if (!o) {
        i[e].hasPop = !0;
        for (var n = 0; n < r.length; n++)
          if (r[n] && "-" != r[n]) {
            r[n]();
            break
          } i[e].popList = []
      }
    }), i[e].overTime))
  },
  push: function(e, t, o) {
    if (e && i[e]) {
      var r = i[e],
        n = r.hasPop,
        s = r.popList,
        a = r.firstTime,
        f = r.overTime;
      if (Date.now() - a > f) return void(o && o());
      if (!n) {
        s[t] = o || "-";
        for (var p = 0; p < s.length; p++) {
          if (s[p]) {
            if ("-" == s[p]) continue;
            clearTimeout(i[e].timer), i[e].hasPop = !0, s[p](), i[e].popList = [];
            break
          }
          break
        }
      }
    }
  }
};