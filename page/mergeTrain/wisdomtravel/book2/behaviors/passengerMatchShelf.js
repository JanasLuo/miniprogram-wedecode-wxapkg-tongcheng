function r(r) {
  if (Array.isArray(r)) {
    for (var e = 0, t = Array(r.length); e < r.length; e++) t[e] = r[e];
    return t
  }
  return Array.from(r)
}
require("../../../../../@babel/runtime/helpers/Arrayincludes");
require("../../common/js/bookOrder");
var e = require("../../../../mergeTraincommon/script/tUtil.js");
module.exports = Behavior({
  methods: {
    validateDoubleButtonStudent: function(t, n, i, o, u) {
      if (t = t || [], !["TTT", "TT"].includes(o)) return !0;
      if (!t.some((function(r) {
          return "0y12306fkyd" === e.shortObj(r, "extendInfo.huiXingMutexCode", "")
        }))) return !0;
      if (!i || !i.productName) return !0;
      if (!n || !n.length) return !0;
      var d = "fast-btn" === u ? [].concat(r(t), [i]) : [].concat(r(t)),
        a = n.some((function(r) {
          return "3" == r.pType || "4" == r.pType
        }));
      if (!a) return !0;
      var c = ["bianjiegoupiao", "10dzkpbmdlydtscjtc", "10yptydzxxzy", "10dzkpbmdlyd", "15dzkpbjsydzxxzy"],
        s = d.some((function(r) {
          return c.includes(e.shortObj(r, "extendInfo.identificationCode", ""))
        }));
      return !(s && a && s)
    }
  }
});