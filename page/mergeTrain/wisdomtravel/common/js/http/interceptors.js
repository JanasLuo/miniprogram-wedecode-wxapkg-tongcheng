var e = require("../util").isObject,
  t = require("./tool"),
  a = t.handleDomainMap,
  r = t.handleRequestCommonData,
  o = t.handleCustomResponseData;
module.exports = {
  request: function(t) {
    var o = t.url,
      s = t.data,
      n = t.options,
      u = void 0 === n ? {} : n;
    return t.url = a(o), !u.skipCommonData && e(s) && (t.data = r(s)), t
  },
  response: function(e, t) {
    return t.skipResponseInterceptor ? e : 200 === e.statusCode ? e.data : o(e.statusCode, e.errMsg, e.data)
  },
  fail: function(e) {
    return o(-1, e.errMsg, e)
  }
};