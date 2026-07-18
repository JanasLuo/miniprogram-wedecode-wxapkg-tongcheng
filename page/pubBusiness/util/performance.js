Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = Object.assign || function(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = arguments[r];
    for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n])
  }
  return e
};
exports.reportPerformance = function() {
  var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
  if (wx.getPerformance) try {
    var n = wx.getPerformance(),
      o = wx.getSystemInfoSync() || {},
      a = o.SDKVersion,
      i = o.system,
      c = o.platform,
      s = n.createObserver((function(n) {
        try {
          var o = (n.getEntriesByType("navigation").find((function(e) {
              return "route" === e.name
            })) || {}).startTime,
            f = n.getEntriesByType("render"),
            u = (f.find((function(e) {
              return "firstContentfulPaint" === e.name
            })) || {}).startTime,
            l = void 0 === u ? 0 : u,
            v = (f.find((function(e) {
              return "largestContentfulPaint" === e.name
            })) || {}).startTime,
            m = void 0 === v ? 0 : v;
          if (o) {
            var y = l ? l - o : 0,
              p = m ? m - o : 0,
              d = {};
            t.uri && (d.uri = t.uri), (0, r.dot)(e({
              level: "info",
              type: "dot",
              category: "performance",
              metric: {
                FCP: y,
                LCP: p,
                CLS: 0
              },
              content: {
                platform: c,
                system: i,
                SDKVersion: a
              }
            }, d))
          }
        } catch (e) {
          (0, r.dot)({
            level: "error",
            status: 500,
            category: "scriptError",
            module: "performanceObserver",
            content: e
          })
        } finally {
          s.disconnect()
        }
      }));
    s.observe({
      entryTypes: ["render", "navigation"]
    })
  } catch (e) {
    (0, r.dot)({
      level: "error",
      status: 500,
      category: "scriptError",
      module: "performance",
      content: e
    })
  }
};
var r = require("./wrapConfig");