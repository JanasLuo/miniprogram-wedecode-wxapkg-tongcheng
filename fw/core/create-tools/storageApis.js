Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.createStorageApi = function() {
  var e = new Map,
    t = new r,
    n = null;

  function c(e, t) {
    return (e.business || "_") + "." + t
  }

  function o() {
    t.saveData()
  }
  return wx.onAppHide && wx.onAppHide(o), wx.onAppRouteDone && wx.onAppRouteDone(o), {
    getStorageSync: function(t) {
      try {
        var r = wx.getStorageSync(t);
        if ("" === r) {
          var n = e.get("wxapi_" + t);
          null == n && (n = ""), r = (0, a.deepCopy)(n)
        }
        return r
      } catch (r) {
        var c = e.get("wxapi_" + t);
        return null == c && (c = ""), (0, a.deepCopy)(c)
      }
    },
    setStorageSync: function(t, r) {
      try {
        e.set("wxapi_" + t, (0, a.deepCopy)(r)), wx.setStorageSync(t, r)
      } catch (e) {
        wx.setStorage({
          key: t,
          data: r
        })
      }
    },
    removeStorageSync: function(t) {
      e.delete("wxapi_" + t);
      try {
        wx.removeStorageSync(t)
      } catch (e) {
        wx.removeStorage({
          key: t
        })
      }
    },
    setCache: function(t, a) {
      e.set(t, a)
    },
    getCache: function(t) {
      return e.get(t)
    },
    getCacheInfo: function() {
      return {
        keys: Array.from(e.keys())
      }
    },
    removeCache: function(t) {
      e.delete(t)
    },
    clearCache: function() {
      e.clear()
    },
    getEStorage: function(e) {
      var a = c(this, e);
      return t.get(a)
    },
    batchGetEStorage: function(e) {
      var a = this,
        r = [],
        n = new Map;
      return e.forEach((function(e) {
        var o = c(a, e);
        t.checkMemoryCache(o) ? n.set(o, t.getMemoryCache(o)) : r.push(o)
      })), r.length > 1 && (wx.tcUtil.batchGetStorageSync(r) || new Array(r.length).fill("")).forEach((function(e, a) {
        var c = r[a],
          o = t.checkData(e);
        n.set(c, o), t.set(c, o, Date.now() + 5e3, 1)
      })), e.map((function(e) {
        return n.get(c(a, e))
      }))
    },
    setEStorage: function(e, a, r) {
      var i = c(this, e);
      t.set(i, a, r), n && clearTimeout(n), n = setTimeout(o, 3e3)
    },
    removeEStorage: function(e) {
      var a = c(this, e);
      t.delete(a)
    },
    clearEStorage: function() {
      var e = c(this, "");
      t.clear(e)
    }
  }
};
var e = require("../../../@babel/runtime/helpers/classCallCheck"),
  t = require("../../../@babel/runtime/helpers/createClass"),
  a = require("./utils/deepCopy");
var r = function() {
  function r() {
    var t = this;
    if (e(this, r), this.memoryCache = new Map, this.actions = new Set, wx.batchGetStorageSync) {
      var a = (wx.getStorageInfoSync() || {}).keys || [];
      if ((a = a.filter((function(e) {
          return e.indexOf("hotel.") >= 0
        }))).length) {
        var n = wx.tcUtil.batchGetStorageSync(a);
        a.forEach((function(e, a) {
          t.memoryCache.set(e, n[a])
        }))
      }
    }
  }
  return t(r, [{
    key: "get",
    value: function(e) {
      var t;
      if (this.checkMemoryCache(e)) t = this.memoryCache.get(e);
      else {
        var a = wx.getStorageSync(e);
        if ("" === a) return this.set(e, a, Date.now() + 5e3, 1), a;
        t = a, this.addMemoryCache(e, a, 1)
      }
      return this.checkData(t)
    }
  }, {
    key: "set",
    value: function(e, t) {
      var a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        r = arguments.length > 3 ? arguments[3] : void 0,
        n = {
          content: t,
          expires: a
        };
      this.addMemoryCache(e, n, r)
    }
  }, {
    key: "delete",
    value: function(e) {
      this.memoryCache.delete(e), this.actions.delete(e);
      try {
        wx.removeStorage({
          key: e
        })
      } catch (e) {}
    }
  }, {
    key: "addMemoryCache",
    value: function(e, t, r) {
      this.memoryCache.set(e, (0, a.deepCopy)(t)), r || this.actions.add(e)
    }
  }, {
    key: "checkMemoryCache",
    value: function(e) {
      if (this.memoryCache.has(e)) {
        var t = this.memoryCache.get(e);
        return !(null == t || t.expires && t.expires < Date.now() && (this.delete(e), 1))
      }
      return !1
    }
  }, {
    key: "getMemoryCache",
    value: function(e) {
      return this.checkData(this.memoryCache.get(e))
    }
  }, {
    key: "checkData",
    value: function(e) {
      return null == e ? "" : (0, a.deepCopy)(e.content)
    }
  }, {
    key: "saveData",
    value: function() {
      var e = this;
      this.actions.forEach((function(t) {
        try {
          e.memoryCache.has(t) && wx.setStorage({
            key: t,
            data: e.memoryCache.get(t)
          })
        } catch (t) {}
      })), this.actions.clear()
    }
  }, {
    key: "clear",
    value: function(e) {
      var t = this;
      this.memoryCache.forEach((function(a, r) {
        r.startsWith(e) && (t.memoryCache.delete(r), t.actions.delete(r), wx.removeStorage({
          key: r
        }))
      }))
    }
  }]), r
}();