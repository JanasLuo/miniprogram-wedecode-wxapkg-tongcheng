var e = require("../../../@babel/runtime/helpers/interopRequireDefault").default;
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.appRouteRequest = function(e) {
  var t = getCurrentPages().map((function(e) {
    return e && e.route
  }));
  for (var r in a) t.indexOf(r) < 0 && a[r].splice(0, a[r].length).forEach((function(e, t) {
    e && e.request && e.request.abort && 3 != e.item.state && (e.params.isAbort = "active", e.request.abort())
  }))
}, exports.downloadFile = function(e) {
  return f(e, g, 2)
}, exports.getModExports = P, exports.getRequestCount = function() {
  return o.length
}, exports.request = function(e) {
  return f(e, d, 1)
}, exports.requireAsync = function(e) {
  "string" == typeof e && (e = {
    path: e
  });
  var t = e.path || e.src,
    r = P(t);
  if (r) return e.cb && e.cb(r), Promise.resolve(r);
  if (l.has(t)) return l.get(t);
  var n = new Promise((function(t, r) {
    var n;
    require.async ? ((e = e || {}).priority = Number(e.priority) || 3, e.retry = Number(e.retry) || 1, e.retryTime = Number(e.retryTime) || 3e3, h({
      options: e,
      handler: y,
      retryCount: 0,
      type: 4,
      resolve: t,
      reject: r
    })) : r(new Error({
      mod: null === (n = e) || void 0 === n ? void 0 : n.path,
      errMsg: "不支持分包异步加载"
    }))
  }));
  return l.set(t, n), n.finally((function() {
    l.delete(t)
  })), n
}, exports.uploadFile = function(e) {
  return f(e, g, 3)
};
var t = require("../../../@babel/runtime/helpers/objectSpread2"),
  r = e(require("../../../util/request")),
  n = [],
  o = [],
  a = {},
  i = 0,
  u = "";
n.remove = o.remove = function(e) {
  var t = this.indexOf(e);
  return t >= 0 && (this.splice(t, 1), !0)
};
var s, c = function() {
  return s || (s = require("../../../util/common")), s
};
var l = new Map;

function p(e) {
  e.fail && e.fail({
    isAbort: "active",
    errMsg: "request:fail abort"
  }), e.complete && e.complete({
    isAbort: "active",
    errMsg: "request:fail abort"
  })
}

function f(e, t, r) {
  var o = {
    options: e = e || {},
    handler: t,
    type: r,
    abort: function() {
      o.state = 3, n.remove(o), p(o.options)
    }
  };
  return h(o), o
}

function h(e) {
  e.state = 1, n.push(e), v()
}

function v() {
  if (n.length && o.length < 10) {
    var e = n.filter((function(e) {
      return 1 === e.state
    }));
    if (e.length) {
      var t = [],
        r = [],
        a = [];
      e.forEach((function(e) {
        var n, o = null == e || null === (n = e.options) || void 0 === n ? void 0 : n.priority;
        1 == o ? t.push(e) : 3 == o ? a.push(e) : r.push(e)
      })), (e = [].concat(t, r, a)).forEach((function(e) {
        o.length < 10 && 1 == e.state && (0 == i || Date.now(), i = Date.now(), e.state = 2, n.remove(e), e.handler(e))
      }))
    }
  }
}

function d(e) {
  var n = e.options;
  if (n.canAbort && n.pagePath && -1 == getCurrentPages().map((function(e) {
      return e && e.route
    })).indexOf(n.pagePath)) return v(), void p(n);
  if (n.__hasAbort) return v(), void p(n);
  (n = r.default.request(n)).isAbort = "";
  var i = {};
  ["disableGateway", "disableFallback", "apiVersion"].forEach((function(e) {
    n.hasOwnProperty(e) && (i[e] = n[e])
  })), o.push(e);
  var u = t(t({}, i), {}, {
      url: n.url,
      data: n.data,
      header: n.header || {
        "Content-Type": "application/json"
      },
      responseType: n.responseType || "text",
      dataType: n.dataType || "json",
      method: n.method || "GET",
      useHighPerformanceMode: n.useHighPerformanceMode || !1,
      enableHttp2: n.enableHttp2 || !1,
      enableQuic: n.enableQuic || !1,
      enableCache: n.enableCache || !1,
      timeout: n.timeout || 1e4,
      forceCellularNetwork: n.forceCellularNetwork || q(),
      success: function(e) {
        n.success && n.success(e)
      },
      fail: function(e) {
        "request:fail timeout" === e.errMsg && n.timeout && (n.isAbort = "active", e.isAbort = "active"), n.fail && n.fail(e)
      },
      complete: function(t) {
        w(e), n.complete && n.complete(t)
      }
    }),
    s = function(e) {
      var t, r;
      if (null !== (t = wx.cloud) && void 0 !== t && null !== (r = t.gateway) && void 0 !== r && r.call && !e.disableGateway) try {
        var n = e.url.split("?")[0].toLocaleLowerCase();
        return (wx._pcGatewayUrlHash || {})[n]
      } catch (e) {}
    }(u),
    c = s ? wx.cloud.gateway.call : wx.request;
  s && (u.header["X-WX-HTTP-MODE"] = "REROUTE", u.header["X-WX-CONF-VERSION"] = "0");
  var l = c(u);
  return n.canAbort && n.pagePath && (a[n.pagePath] = a[n.pagePath] || []).push({
    request: l,
    params: n,
    item: e
  }), n.__request = l, e.request = l, n.onRequest && n.onRequest(l), e.abort = function() {
    return l.abort()
  }, l
}

function g(e) {
  var t = e.options,
    r = 2 == e.type ? wx.downloadFile : wx.uploadFile;
  o.push(e);
  var n = r(Object.assign({}, t, {
    success: function(e) {
      t.success && t.success(e)
    },
    fail: function(e) {
      t.fail && t.fail(e)
    },
    complete: function(r) {
      w(e), t.complete && t.complete(r)
    }
  }));
  return e.request = n, t.onRequest && t.onRequest(n), e.abort = function() {
    return n.abort()
  }, n
}

function b(e, t) {
  for (var r = e.split("/"), n = t.split("/"); r[0] === n[0];) r.shift(), n.shift();
  return (r.fill("").join("../") || "./") + n.join("/")
}

function m(e) {
  return e && (".js" !== (e = e.replace(/\/+/g, "/")).slice(-3) && (e += ".js"), "/" !== e[0] && (e = "/" + e)), e
}

function y(e) {
  var t = e.options,
    r = m(t.path || t.src);
  r = b("/fw/lib/apis/request.js", r);
  var n = function(r) {
      w(e), t.cb && t.cb(r)
    },
    a = Date.now();
  o.push(e), require.async(r).then((function(t) {
    n(t), e.resolve(t)
  })).catch((function(r) {
    e.retryCount >= t.retry ? (n(r), e.reject(r)) : (e.retryCount++, w(e, 1));
    var o = wx.tcUtil.getPageRoute() || "pageNo";
    c().ev(o, 2e3, "loadFail-".concat(e.retryCount), "path:".concat(r.mod, "^").concat(r.errMsg, "^time:").concat(Date.now() - a), "分包加载", "公共")
  }))
}

function w(e, t) {
  e.state = 3, o.remove(e), t ? setTimeout((function() {
    h(e)
  }), e.options.retryTime) : (v())
}

function q() {
  var e = !1;
  try {
    if (getApp() && getApp().globalData && getApp().globalData.canUseCellularNet) {
      if (((wx.tcUtil.getSystemInfoSync() || {}).system || "").toLowerCase().indexOf("ios") >= 0) return e;
      "A" == (u = u || wx.getExptInfoSync && wx.getExptInfoSync(["expt_1722238582"]).expt_1722238582) && (e = !0, x || (x = !0, wx.getNetworkType({
        success: function(e) {
          var t = e.networkType,
            r = wx.tcUtil.getPageRoute() || "pageNo";
          c().ev(r, 2e3, "changeNet", "".concat(t, "^").concat(e.signalStrength, "^").concat(e.weakNet, "^").concat(e.hasSystemProxy), "弱网切换", "公共")
        }
      })))
    }
  } catch (e) {}
  return e
}
var x = !1;

function P(e) {
  try {
    var t = b("/fw/lib/apis/request.js", m(e));
    return require(t)
  } catch (e) {}
}