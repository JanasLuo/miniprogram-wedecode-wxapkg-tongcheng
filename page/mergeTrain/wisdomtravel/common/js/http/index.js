var e, t = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var o in r) Object.prototype.hasOwnProperty.call(r, o) && (e[o] = r[o])
    }
    return e
  },
  r = require("../../../../../mergeTraincommon/new/script/reqService"),
  o = (e = r) && e.__esModule ? e : {
    default: e
  },
  n = (require("../../../../../../util/regenerator-runtime.js"), require("./interceptors.js")),
  a = function(e) {
    var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
      r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
      a = n.request({
        url: e,
        data: t,
        options: r
      }),
      u = a.options,
      i = (u.header, u.timeout),
      s = u.method;
    return u.dataType, u.responseType, u.enableHttp2, u.forceCellularNetwork, new Promise((function(e, t) {
      o.default.tRequest({
        url: a.url,
        params: a.data,
        type: s,
        timeout: i
      }).then((function(t) {
        e({
          code: 200,
          data: t
        })
      })).catch((function(t) {
        e({
          code: -1,
          data: t
        })
      }))
    }))
  };
module.exports = {
  request: a,
  get: function(e, r) {
    var o = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    return a(e, r, t({}, o, {
      method: "GET"
    }))
  },
  post: function(e, r) {
    var o = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    return a(e, r, t({}, o, {
      method: "POST"
    }))
  }
};