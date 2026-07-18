function t(t) {
  var e = getApp().globalData || {};
  try {
    return e[t] || ""
  } catch (t) {}
}

function e(t, e) {
  try {
    getApp().globalData = getApp().globalData || {}, t && (getApp().globalData[t] = e)
  } catch (t) {}
}

function r(t, e) {
  return Object.prototype.toString.call(t) === "[object " + (e || "Object") + "]"
}

function n(t) {
  var e = {};
  for (var r in t) t.hasOwnProperty(r) && (e[r] = t[r]);
  return e
}

function o(t) {
  for (var e = "", r = "0123456789abcdef", n = r.length, o = 0; t > o; o++) e += r.charAt(Math.floor(Math.random() * n));
  return e
}
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var a = void 0;
getApp();
exports.merge = function(t, e) {
  var r = n(t),
    o = n(e);
  for (var a in o) o.hasOwnProperty(a) && (r[a] = o[a]);
  return r
}, exports.getTraceId = function() {
  var r = {
      id: "",
      time: ""
    },
    n = t("flightCommon") || {},
    o = n.flightTraceIdKey || {},
    a = o.id || "",
    i = o.time || "",
    c = Date.now();
  return !o || !a || c - i > 18e5 ? (r = {
    time: Date.now(),
    id: wx.tcUtil.guid()
  }, n.flightTraceIdKey = r, e("flightCommon", n), r.id) : (r = o).id
}, exports.getRouteStack = function() {
  var t = {
    current: "",
    prev: ""
  };
  try {
    var e = getCurrentPages() || [];
    if (e.length) {
      var r = e[e.length - 1] || "";
      if (r && r.route && (t.current = r.route || ""), e.length >= 2) {
        var n = e[e.length - 2] || "";
        n && n.route && (t.prev = n.route || "")
      }
    }
  } catch (t) {
    console.log("获取页面堆栈出错！")
  }
  return t
}, exports.getGlobalDataByKey = t, exports.setGlobalDataByKey = e, exports.getSystemInfo = function(t) {
  a ? t && t(a) : wx.getSystemInfo({
    success: function(e) {
      a = e, t && t(a)
    }
  })
}, exports.isObjEmpty = function(t) {
  var e = !0;
  if (r(t))
    for (var n in t)
      if (t.hasOwnProperty(n)) {
        e = !1;
        break
      } return e
}, exports.isObjByType = r, exports.copy = n, exports.getSessionId = function() {
  var r = {
      id: "",
      time: ""
    },
    n = t("flightCommon") || {},
    o = n.flightSessionIdRKey || {},
    a = o.id || "",
    i = o.time || "",
    c = Date.now();
  return !o || !a || c - i > 18e5 ? (r = {
    time: Date.now(),
    id: wx.tcUtil.guid()
  }, n.flightSessionIdRKey = r, e("flightCommon", n), r.id) : (r = o).id
}, exports.getTimeOfHMS = function(t) {
  var e = Math.floor(t / 216e3),
    r = Math.floor((t - 216e3 * e) / 60 % 60),
    n = Math.floor(t % 60);
  return {
    hour: e >= 10 ? e : "0" + e,
    min: r >= 10 ? r : "0" + r,
    sec: n >= 10 ? n : "0" + n
  }
}, exports.rewrite = function(t, e, r) {
  var n = t[e] || function() {};
  t[e] = function(t) {
    return r.call(this, t), n && n.call(this, t)
  }
}, exports.cloneJson = function(t) {
  try {
    return JSON.parse(JSON.stringify(t))
  } catch (e) {
    return t
  }
}, exports.jsonStringify = function(t) {
  try {
    return JSON.stringify(t)
  } catch (t) {}
}, exports.generateTraceContext = function() {
  var t = o(32),
    e = o(16);
  return {
    traceparent: "00-" + t + "-" + e + "-01",
    traceId: t,
    spanId: e
  }
}, exports.extractTraceId = function(t) {
  if (!t || "string" != typeof t) return {};
  var e = t.split("-");
  return 4 !== e.length ? {} : {
    tId: e[1],
    sId: e[2]
  }
}, exports.generateRandomHex = o;