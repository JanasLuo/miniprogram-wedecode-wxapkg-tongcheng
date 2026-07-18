var e = require("../config.js");
module.exports = {
  handleDomainMap: function(n) {
    var a = e.domainMap;
    if (e.isProduct) return n;
    var r = "";
    return Object.keys(a).some((function(e) {
      var t = 0 === n.indexOf(e);
      return t && (r = n.replace(e, a[e])), t
    })), r || n
  },
  handleRequestCommonData: function() {
    var n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
      a = {
        platId: e.channel,
        pid: e.channel,
        refId: n.refId || getApp().globalData.wxrefid || "",
        traceId: e.traceId,
        openId: e.openId,
        unionId: e.unionId,
        memberId: e.memberId,
        mid: e.memberId
      };
    return Object.assign({}, a, n)
  },
  handleCustomResponseData: function(e, n, a) {
    return {
      code: e,
      message: n || "",
      data: a
    }
  }
};