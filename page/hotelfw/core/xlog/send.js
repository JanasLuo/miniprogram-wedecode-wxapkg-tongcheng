function e(e, a) {
  return void 0 === a && (a = !1), u(this, void 0, void 0, (function() {
    return c(this, (function(u) {
      switch (u.label) {
        case 0:
          return a ? [3, 2] : s("checkXlogReqLimit", e) ? [2] : [4, r(e)];
        case 1:
          if (u.sent()) return [2];
          u.label = 2;
        case 2:
          return [4, o(e, a)];
        case 3:
          return n(u.sent()).then((function() {
            setTimeout(i, 1e3)
          })).catch((function(n) {
            Array.isArray(e) || (e = [e]);
            var r = t(n);
            e.forEach((function(e) {
                e.key_error_info = r
              })),
              function(e, t) {
                var n = wx.elong_api.getEStorage("xlog_reSendList") || {},
                  r = n.reSendList,
                  o = void 0 === r ? [] : r,
                  i = n.mastReSendList,
                  s = void 0 === i ? [] : i;
                t ? s.push.apply(s, e) : o.push.apply(o, e), wx.elong_api.setEStorage("xlog_reSendList", {
                  reSendList: o,
                  mastReSendList: s
                })
              }(e, a)
          })), [2]
      }
    }))
  }))
}

function t(e) {
  var t = wx.elong_utils;
  return t.isError(e) ? encodeURIComponent((e.message || e) + "\n" + (e.stack || "")) : encodeURIComponent(t.jsonStringify(e))
}

function n(e) {
  return wx.tn.getShadowInstance().$service.request(e)
}

function r(e) {
  return s("xlog.socketSend", e, l.createDefaultHeader())
}

function o(e, t) {
  return u(this, void 0, void 0, (function() {
    var n, r, o;
    return c(this, (function(i) {
      switch (i.label) {
        case 0:
          return n = {
            retry: 1,
            retryTime: 0,
            isXlog: !0,
            timeout: 15e3,
            data: e
          }, r = function(e) {
            return e ? "https://quic-xlog-txy.elong.com" : "https://xlog.elong.com"
          }(t), Array.isArray(e) ? (n.method = "post", [4, s("xlog.getMergeData", e)]) : [3, 2];
        case 1:
          return (o = i.sent()) ? (n.data = o, n.url = r + "/log/merge") : n.url = r + "/log/batch", [3, 3];
        case 2:
          wx.elong_utils.jsonStringify(e).length > 3072 ? (n.method = "post", n.url = r + "/log/xcx") : (n.method = "get", n.url = r + "/t.gif"), i.label = 3;
        case 3:
          return [2, n]
      }
    }))
  }))
}

function i() {
  if (!d) {
    var e = s("xlog.reSend");
    if (e) {
      var t = e.sendData,
        r = e.isMastSend;
      (d = o(t, r).then(n).catch((function() {}))).finally((function() {
        d = ""
      }))
    }
  }
}

function s() {
  var e;
  return (e = wx.tn.AsyncModWrap).invokeMethod.apply(e, arguments)
}
var a = function() {
    return wx.tn.tsCommon.__assign.apply("", arguments)
  },
  u = function() {
    return wx.tn.tsCommon.__awaiter.apply("", arguments)
  },
  c = function() {
    return wx.tn.tsCommon.__generator.apply("", arguments)
  };
exports.__esModule = !0;
var l = require("../tools/service/beforeRequest/header.js"),
  g = (wx.tn.regeneratorRuntime, []),
  f = null;
exports.reportXlog = function(n, r) {
  var o = wx.elong_utils;
  n = a({}, n);
  var i = encodeURIComponent;
  Object.keys(n).forEach((function(e) {
    try {
      var r = n[e];
      o.isString(r) ? n[e] = i(r) : o.isObject(r) || o.isArray(r) ? n[e] = i(JSON.stringify(r)) : o.isError(r) && (n[e] = t(r))
    } catch (e) {}
  })), r ? e(n, r) : (f && clearTimeout(f), f = setTimeout((function() {
    e(g), g = []
  }), 33), g.push(n))
}, exports.flushXlogQueue = function() {
  g.length && (e(g), g = [], clearTimeout(f))
}, exports.send = e;
var d = "";
exports.reSend = i;