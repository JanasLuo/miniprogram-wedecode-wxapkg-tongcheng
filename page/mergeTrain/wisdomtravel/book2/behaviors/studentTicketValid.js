require("../../../../../@babel/runtime/helpers/Arrayincludes"), module.exports = Behavior({
  methods: {
    checkTrainStartDate: function(t, e, r, n, i, a) {
      var o = t.filter((function(t) {
        return "T" == t.routeType
      })).map((function(t) {
        return t.fromDateTime.split(" ")[0]
      }));
      return r && !n && (o = a ? [t[i - 1].fromDateTime.split(" ")[0], t[i].fromDateTime.split(" ")[0]] : [t[i - 1].fromDateTime.split(" ")[0]]), o.some((function(t) {
        return t >= e
      }))
    },
    validateStudentSeat: function(t, e, r, n, i, a, o) {
      var u = ["硬座", "硬卧", "二等座", "无座"],
        s = ["硬座", "硬卧", "二等座", "无座", "一等座", "一等卧", "二等卧", "动卧", "高级动卧"],
        l = e.filter((function(t) {
          return "T" === t.routeType
        }));
      if (r && !n && (l = a ? [e[i - 1], e[i]] : [e[i - 1]]), 0 === l.length) return !0;
      var f = [],
        c = [];
      l.forEach((function(e) {
        e.fromDateTime >= t ? f.push(e) : c.push(e)
      }));
      var d = !0,
        h = !1,
        m = void 0;
      try {
        for (var p, v = c[Symbol.iterator](); !(d = (p = v.next()).done); d = !0) {
          var y = p.value.seating.seatName;
          if (!u.includes(y)) return console.log("old valid"), this.setData({
            studentMessage: "学生票仅支持购买硬座/硬卧/二等座/无座，您选择的座席暂不支持购买学生票，建议您修改座席或购买全价成人票",
            isShowStudentPop: !0,
            studentType: 1
          }), this.bpointXspjyShow(o, "学生票"), !1
        }
      } catch (t) {
        h = !0, m = t
      } finally {
        try {
          !d && v.return && v.return()
        } finally {
          if (h) throw m
        }
      }
      var T = !0,
        S = !1,
        D = void 0;
      try {
        for (var g, w = f[Symbol.iterator](); !(T = (g = w.next()).done); T = !0) {
          var b = g.value.seating.seatName;
          if (!s.includes(b)) return console.log("new valid"), this.setData({
            studentMessage: "学生票优惠支持硬座/硬卧/二等座/一等座/动卧/无座，您选择的座席暂不支持，建议您修改座席火购买全价成人票",
            isShowStudentPop: !0,
            studentType: 3
          }), this.bpointXspjyShow(o, "学生票"), !1
        }
      } catch (t) {
        S = !0, D = t
      } finally {
        try {
          !T && w.return && w.return()
        } finally {
          if (S) throw D
        }
      }
      return !0
    }
  }
});