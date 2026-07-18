function t(t) {
  return null == t ? String(t) : u[s.call(t)] || "object"
}

function e(e) {
  return function(e) {
    return "object" == t(e)
  }(e) && Object.getPrototypeOf(e) == Object.prototype
}

function n(t) {
  var e, n = c.call(arguments, 1);
  return "boolean" == typeof t && (e = t, t = n.shift()), n.forEach((function(n) {
    r(t, n, e)
  })), t
}

function r(t, r, a) {
  for (var i in r) a && (e(r[i]) || d(r[i])) ? (e(r[i]) && !e(t[i]) && (t[i] = {}), d(r[i]) && !d(t[i]) && (t[i] = []), n(a, t[i], r[i])) : void 0 !== r[i] && (t[i] = r[i])
}

function a(t, e) {
  return e && (e = e.replace(/d/g, "D").replace(/w/g, "d").replace("d", "dd").replace(/h/g, "H")), wx.tcDate(t).format(e)
}
var i = function(t) {
    if (t && t.__esModule) return t;
    var e = {};
    if (null != t)
      for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
    return e.default = t, e
  }(require("../fw/lib/apis/request.js")),
  o = require("./cacheManager"),
  c = (require("./request.js"), [].slice),
  u = {},
  s = u.toString;
"Boolean Number String Function Array Date RegExp Object Error".split(" ").forEach((function(t, e) {
  u["[object " + t + "]"] = t.toLowerCase()
}));
var d = Array.isArray || function(t) {
    return t instanceof Array
  },
  f = {};
f.requestData = i.request;
var l = "";
module.exports = {
  extend: n,
  isNotEmptyString: function(t) {
    return "string" == typeof t && "" !== t
  },
  format: a,
  parseDate: function(t) {
    return wx.tcDate(t).$d
  },
  addDay: function(t, e, n) {
    var r = wx.tcDate(e).add(t, "d");
    return {
      date: r.$d,
      day: a(r.$d, n)
    }
  },
  requestData: f.requestData,
  $https: function(t) {
    return new Promise((function(e, n) {
      t.success = function(t) {
        e && e(t.data || {})
      }, t.fail = function(t) {
        n && n(t)
      }, f.requestData(t)
    }))
  },
  nearDay: function(t) {
    return wx.tcDate(t).alias(!0)
  },
  $serverTime: new wx.tcUtil.Event,
  Event: wx.tcUtil.Event,
  getJSON: wx.tcUtil.get,
  unionidHttps: function(t) {
    l || (l = require("userInfo.js")), l.getUnionid((function(e, n) {
      t.data = Object.assign({}, {
        unionId: e,
        openId: n,
        encryopenid: wx.getStorageSync("tongcheng.encryopenid")
      }, t.data), t.header = Object.assign({}, {
        "Content-Type": "application/json",
        "tc-token": "tcMiniProgram"
      }, t.header), f.requestData(t)
    }), (function(e) {
      t.fail && t.fail(e)
    }), !t.notMust, t.implementSucc)
  },
  unionidHttpsPromise: function(t) {
    return l || (l = require("userInfo.js")), new Promise((function(e, n) {
      l.getUnionid((function(r, a) {
        t.data = Object.assign({}, {
          unionId: r,
          openId: a,
          encryopenid: wx.getStorageSync("tongcheng.encryopenid")
        }, t.data), t.header = Object.assign({}, {
          "Content-Type": "application/json",
          "tc-token": "tcMiniProgram"
        }, t.header), t.success = function(t) {
          e && e(t.data)
        }, t.fail = function(t) {
          n && n(t)
        }, f.requestData(t)
      }), (function(t) {
        n(t)
      }), !t.notMust, t.implementSucc)
    }))
  },
  isValidDate: function(e) {
    return "string" === t(e) && (e = new Date(e.replace(/-/g, "/"))), "number" === t(e) && (e = new Date(e)), "date" === t(e) && "Invalid Date" !== e.toString()
  },
  base64Encode: function(t) {
    var e, n = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
      r = void 0,
      a = void 0,
      i = void 0,
      o = void 0,
      c = void 0;
    for (e = t.length, a = 0, r = ""; e > a;) {
      if (i = 255 & t.charCodeAt(a++), a == e) {
        r += n.charAt(i >> 2), r += n.charAt((3 & i) << 4), r += "==";
        break
      }
      if (o = t.charCodeAt(a++), a == e) {
        r += n.charAt(i >> 2), r += n.charAt((3 & i) << 4 | (240 & o) >> 4), r += n.charAt((15 & o) << 2), r += "=";
        break
      }
      c = t.charCodeAt(a++), r += n.charAt(i >> 2), r += n.charAt((3 & i) << 4 | (240 & o) >> 4), r += n.charAt((15 & o) << 2 | (192 & c) >> 6), r += n.charAt(63 & c)
    }
    return r
  },
  throttle: wx.tcUtil.throttle,
  debounce: wx.tcUtil.debounce,
  requireJsAsync: function(t) {
    t.path = t.path.replace(/^(\.)?(\.)?\//, "/"), i.requireAsync(t)
  },
  initCacheManager: o.initCacheManager,
  appRouteRequest: i.appRouteRequest,
  getRequestCount: i.getRequestCount
};