var e = function() {
    return wx.tn.tsCommon.__awaiter.apply("", arguments)
  },
  t = function() {
    return wx.tn.tsCommon.__generator.apply("", arguments)
  },
  n = require("../../../common/cookies.js"),
  r = n.setXcxSessionId,
  s = n.setDiyIsClosed,
  o = require("./checkSessionToken.js").checkSessionToken,
  i = require("./header.js").setRequestHeader,
  c = require("./encryptHotel.js").encryptHotel;
wx.tn.regeneratorRuntime;
module.exports = {
  onBeforeRequest: function(n) {
    return e(this, void 0, void 0, (function() {
      var e;
      return t(this, (function(t) {
        switch (t.label) {
          case 0:
            return e = n.ctx, r(), s(), i(n), o(n), n.__EncryptSignStart__ = Date.now(), c(n), n.__EncryptSignEnd__ = Date.now(), "function" != typeof n.transformRequest ? [3, 2] : [4, n.transformRequest.call(e, n)];
          case 1:
            t.sent(), t.label = 2;
          case 2:
            return n.__DispatchRequest__ || (n.__DispatchRequest__ = Date.now()), [2]
        }
      }))
    }))
  }
};