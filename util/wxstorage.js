function e() {
  var e = {},
    t = (wx.setStorageSync, wx.setStorage),
    r = wx.getStorageSync,
    n = wx.clearStorageSync,
    o = wx.clearStorage,
    a = wx.removeStorage,
    c = wx.removeStorageSync;
  Object.defineProperty(wx, "setStorageSync", {
    enumerable: !0,
    value: function(r, n) {
      e[r] = n, t({
        key: r,
        data: n
      })
    }
  }), Object.defineProperty(wx, "setStorage", {
    enumerable: !0,
    value: function(r) {
      e[r.key] = r.data, t(r)
    }
  }), Object.defineProperty(wx, "getStorageSync", {
    enumerable: !0,
    value: function(t) {
      var n = e[t];
      return void 0 === n && (e[t] = n = r(t)), n
    }
  }), Object.defineProperty(wx, "clearStorageSync", {
    enumerable: !0,
    value: function(t) {
      e = {}, n(t)
    }
  }), Object.defineProperty(wx, "clearStorage", {
    enumerable: !0,
    value: function(t) {
      e = {}, o(t)
    }
  }), Object.defineProperty(wx, "removeStorage", {
    enumerable: !0,
    value: function() {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      try {
        delete e[t.key]
      } catch (e) {}
      a(t)
    }
  }), Object.defineProperty(wx, "removeStorageSync", {
    enumerable: !0,
    value: function(t) {
      c(t), delete e[t]
    }
  }), wx.onMemoryWarning((function(t) {
    t.level && t.level > 10 && (e = {})
  }))
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = e, module.exports = {
  setWX: e
};