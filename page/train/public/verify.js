var t = require("../../traincommon/script/tUtil");
require("../../../util/regenerator-runtime.js");
module.exports = {
  getVerifySwitch: function(e, r) {
    t.apiGet("https://wx" + (t.isProduct ? "." : ".t.") + "17u.cn/frontstage/multiple/getVerifyBootConfig", t.getApiPara({
      verifyBootCode: e
    }), (function(e, o) {
      var i = t.getBackData(e, o, !0);
      r && r(i)
    }), {
      showLoading: !1
    })
  },
  hasBuyNoVerifyInBookFirst: function() {
    var e = t.findPageUrlAt("/bookFirst/bookFirst"),
      r = getCurrentPages()[e];
    return !(!r || !r.hasBuyNoVerify) && r.hasBuyNoVerify()
  },
  hasBuySleepDownInBookFirst: function() {
    var e = t.findPageUrlAt("/bookFirst/bookFirst"),
      r = getCurrentPages()[e];
    return !(!r || !r.hasBuySleepDown) && r.hasBuySleepDown()
  }
};