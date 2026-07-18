function t(t) {
  return a.test(t)
}

function e(t) {
  return i.test(t)
}

function n(t) {
  return c.test(t)
}

function o(t) {
  return r.test(t)
}
var i = /quic-hotel.17u.cn|hotel(.*).17u.cn|xapi.elong.com|xapi-test.elong.com|wxsocket.17u.cn|\/api\/core/,
  c = /x.elong.com\/ihotelwxapp\//,
  r = /mcashier.elong.com\/payment\//,
  u = /xlog.elong.com/,
  a = /elongstatic.com/,
  s = /getlistdata|gethoteldata|getroomrplist|list\/data\/v2|filter\/data\/v1/gi,
  l = /quic-hotel(.*).17u.cn|hotel(.*).17u.cn/;
module.exports = {
  xapiRegExp: i,
  isXapiLog: function(i) {
    return e(i) || n(i) || o(i) || t(i)
  },
  isElongStatic: t,
  isXapi: e,
  isPreventSpiderApi: function(t) {
    return s.test(t)
  },
  isOutland: n,
  isCheckout: o,
  isXlog: function(t) {
    return u.test(t)
  },
  transfromDomain: function(t) {
    return "/" !== t.slice(-1) && (t += "/"), e(t) ? t.replace(l, "xapi.elong.com") : t
  },
  extractDomain: function(t) {
    return (t.split("//")[1] || "").split("/")[0]
  }
};