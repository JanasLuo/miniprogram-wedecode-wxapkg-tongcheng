function e(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function i(e, i, t) {
  var r = e[i] || function() {};
  e[i] = function(e) {
    return t.call(this, e), r && r.call(this, e)
  }
}
var t = e(require("../../../flightcommon/util/iPage")),
  r = e(require("../../../flightcommon/tq/tq")),
  u = e(require("../../fcommon/scripts/setData")),
  f = e(require("../../fcommon/scripts/jumpService")),
  n = e(require("./dataservice")),
  d = e(require("../../fcommon/scripts/api")),
  a = e(require("./utils")),
  o = "1";
module.exports = function(e) {
  i(e = Object.assign(e, u.default, {
    jump: f.default,
    ds: n.default,
    URI: d.default
  }), "onLoad", (function(e) {
    a.default.updateRId(), e && (e.innerRefid || e.refid || e.Refid || e.RefId) && (e.refid = e.innerRefid || e.refid || e.Refid || e.RefId, n.default.setSavingRefid(e.refid))
  })), i(e, "onUserCaptureScreen", (function() {
    r.default.report({
      cta: 1
    })
  })), (0, t.default)(e, {
    pid: o
  })
};