Object.defineProperty(exports, "__esModule", {
  value: !0
});
getApp();
exports.default = {
  ifNavigateTo: function(t) {
    !utils.routeLocker && wx.navigateTo({
      url: t.url
    }), utils.routeLocker = !0
  },
  ifRedirectTo: function(t) {
    !utils.routeLocker && wx.redirectTo({
      url: t.url
    }), utils.routeLocker = !0
  },
  ifSwitchTab: function(t) {
    !utils.routeLocker && wx.switchTab({
      url: t.url
    }), utils.routeLocker = !0
  },
  uuid: function(t) {
    var e = (new Date).getTime();
    return (t || "xxxxxxxxxxxxxxxxyxxxxxxxxxxxxxxx").replace(/[xy]/g, (function(t) {
      var r = (e + 16 * Math.random()) % 16 | 0;
      return e = Math.floor(e / 16), ("x" === t ? r : 3 & r | 8).toString(16)
    }))
  },
  getVal: function(t, e) {
    var r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
      n = e.split("."),
      o = !0,
      i = !1,
      a = void 0;
    try {
      for (var u, c = n[Symbol.iterator](); !(o = (u = c.next()).done); o = !0) {
        var s = u.value;
        if (null == t) break;
        t = t[s]
      }
    } catch (t) {
      i = !0, a = t
    } finally {
      try {
        !o && c.return && c.return()
      } finally {
        if (i) throw a
      }
    }
    return null == t && null != r ? r : t
  },
  isEmpty: function(t) {
    if (null == t) return !0;
    if (function(t) {
        return null != t && function(t) {
          return "number" == typeof t && t > -1 && t % 1 == 0 && 9007199254740991 >= t
        }(t.length)
      }(t) && (Array.isArray(t) || "string" == typeof t)) return !t.length;
    for (var e in t)
      if (hasOwnProperty.call(t, e)) return !1;
    return !0
  },
  cloneDeep: function(t) {
    if (t instanceof Array) {
      for (var e = [], r = 0; r < t.length; ++r) e[r] = this.cloneDeep(t[r]);
      return e
    }
    if (t instanceof Function) return e = new Function("return " + t.toString())();
    if (t instanceof Object) {
      e = {};
      for (var r in t) e[r] = this.cloneDeep(t[r]);
      return e
    }
    return t
  },
  tTimeFormat: function(t) {
    var e = 0,
      r = 0;
    return t >= 60 ? (e = parseInt(t / 60), r = t % 60) : r = t, (e > 0 ? e + "时" : "") + (r > 0 ? r + "分" : "")
  },
  waitForAttached: function(t, e) {
    return t._attachedPromises || (t._attachedPromises = {}), t._attachedPromises[e] || (t._attachedPromises[e] = new Promise((function(r) {
      t._attachedResolvers || (t._attachedResolvers = {}), t._attachedResolvers[e] = r
    }))), t._attachedPromises[e]
  },
  notifyAttached: function(t, e) {
    t._attachedPromises || (t._attachedPromises = {}), t._attachedResolvers || (t._attachedResolvers = {}), t._attachedResolvers[e] ? t._attachedResolvers[e]() : t._attachedPromises[e] = Promise.resolve()
  }
};