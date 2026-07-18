var e = require("../create-plugins/index");
var n = ["TRPS", "TDS", "TTFB", "FP", "TRE", "RPD", "FCP", "FMP", "TTI", "TTMAR", "FMAP", "FIT"];
(0, e.registerPlugin)("$performance", (function(e) {
  if ("page" === e.type) return {
    name: "performance",
    created: function() {
      e.$performance = function(e) {
        var t = new Map;
        t.set("TRPS", e.$api.getCache("_routeStartTime") || e.__createdTime__), t.set("TDS", e.$api.getCache("_downgradeTime") || 0);
        var a = 0;
        return {
          add: function(e) {
            a || t.has(e) || t.set(e, Date.now())
          },
          set: function(e, n) {
            !a && e && t.set(e, n || Date.now())
          },
          has: function(e) {
            return t.has(e)
          },
          remove: function(e) {
            t.delete(e)
          },
          send: function() {
            if (!a) {
              a = 1, t.set("RPD", t.get("TRE") - t.get("TRPS"));
              var r = [];
              n.forEach((function(e) {
                r.push({
                  name: e,
                  value: t.get(e) || 0
                }), t.delete(e)
              })), t.forEach((function(e, n) {
                r.push({
                  name: n,
                  value: e
                })
              })), t.clear(), e.$$emit("sendPerformanceInfo", r)
            }
          }
        }
      }(e), e.$performance.add("TTFB")
    },
    attached: function() {
      e.$performance.add("FP"), e.$$once("beforeSetData", (function() {
        e.$performance.add("FCP")
      })), e.$$on("invokeMethod", (function n(t) {
        "_$touchstart" === t && (e.$performance.add("FIT"), e.$$off("invokeMethod", n))
      }))
    },
    onReady: function() {
      e.$performance.add("TRE")
    },
    onHide: function() {
      e.$performance.send()
    },
    onUnload: function() {
      e.$performance.send()
    }
  }
}));