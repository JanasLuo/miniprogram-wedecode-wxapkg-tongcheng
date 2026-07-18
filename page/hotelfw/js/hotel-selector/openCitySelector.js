exports.__esModule = !0, exports.default = function() {
  var e = this && this.$api ? this : wx.tn.getShadowInstance(),
    t = wx.elong_utils,
    o = {},
    n = null;
  if (Array.from(arguments).map((function(e) {
      t.isObject(e) && (o = e), t.isFunction(e) && (n = e)
    })), !(+o.type > 2)) {
    o.sourceType = "city";
    var i = o.routeType,
      l = e.$router.push({
        name: "hotel-sky-city-selector",
        query: o,
        routeType: i
      });
    l.on("selected", (function(o) {
      console.log("🚀 ~ gotoHotelCitySelector.on ~ data:", o), t.isFunction(n) && n.call(e, o)
    })), l.on("search", (function(t) {
      e.fireEventKeywordHandle && e.fireEventKeywordHandle(t)
    })), l.on("fireSugsBackfill", (function(t) {
      console.log("🚀 ~ gotoHotelCitySelector.on ~ data:", t), e.fireSugsBackfill && e.fireSugsBackfill(t)
    }))
  }
};