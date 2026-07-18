Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.getConfigData = function() {
  return n ? Promise.resolve(n) : o || (o = new Promise((function(t) {
    var a = function() {
      t(n), n || (o = null)
    };
    setTimeout(a, 6e3);
    var i = Date.now();
    (0, e.ajax4)({
      apis: [{
        method: "feconfig",
        data: {
          ckey: "FedConfigHomeData"
        }
      }],
      success: function(e) {
        var o, t = e.data;
        n = (null == t || null === (o = t.Data) || void 0 === o ? void 0 : o.feconfig) || null
      },
      complete: function() {
        a(), console.log("getConfigData", Date.now() - i, n)
      }
    })
  })))
}, exports.resetConfigData = function() {
  n = null, o = null
};
var e = require("./index"),
  n = null,
  o = null;