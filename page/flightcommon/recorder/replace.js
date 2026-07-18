function e(e) {
  Object.keys(e.__proto__).forEach((function(t) {
    if (e[t] && !c(t) && "function" == typeof e[t]) {
      var o = e[t];
      e[t] = function() {
        for (var e = arguments.length, t = Array(e), n = 0; e > n; n++) t[n] = arguments[n];
        var r = t[0];
        return r && r.currentTarget && r.type && i.indexOf(r.type) > -1 && l(r, this), o.apply(this, t)
      }
    }
  }))
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.replacePageMethods = function(t) {
  if (t) {
    if (e(t), t.onPageScroll) {
      var o = t.onPageScroll;
      t.onPageScroll = function() {
        for (var e = arguments.length, t = Array(e), n = 0; e > n; n++) t[n] = arguments[n];
        var r = t[0];
        return r && s(r, this), o.apply(this, t)
      }
    } else t.onPageScroll = function(e) {
      s(e, this)
    };
    t.$viewScroll = function(e) {
      l(e, this)
    }
  }
}, exports.replaceComponentMethods = function(t) {
  t && (e(t), t.$viewScroll = function(e) {
    l(e, this)
  })
}, exports.replaceSetData = function() {
  var e = this,
    o = this.setData,
    n = function(o) {
      return new Promise((function() {
        (0, t.dataChangeAdd)(e, o)
      }))
    };
  this.setData = function(e, t) {
    this.recording && n.call(this, e), o.call(this, e, t)
  }
};
var t = require("./data"),
  o = ["onLoad", "onShow", "onReady", "onHide", "onUnload", "onRouteDone", "onPullDownRefresh", "onReachBottom", "onShareAppMessage", "onShareTimeline", "onPageScroll", "onResize", "onTabItemTap", "onSaveExitState", "onAddToFavorites", "wkTouchEnd", "wkTouchMove", "wkTap"],
  n = ["created", "attached", "ready", "moved", "detached", "definitionFilter"],
  r = ["$setData", "setData", "hasBehavior", "triggerEvent"],
  a = [""].concat(),
  i = ["scroll"],
  c = function(e) {
    return [].concat(o, r, function(e) {
      if (Array.isArray(e)) {
        for (var t = 0, o = Array(e.length); t < e.length; t++) o[t] = e[t];
        return o
      }
      return Array.from(e)
    }(a), n).indexOf(e) > -1
  },
  l = wx.tcUtil.throttle(t.eventAdd, 120),
  s = wx.tcUtil.throttle(t.pageScrollAdd, 120);