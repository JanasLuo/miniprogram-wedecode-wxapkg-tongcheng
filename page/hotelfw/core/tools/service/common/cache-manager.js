require("../../../../../../@babel/runtime/helpers/Arrayincludes");
var e = (0, wx.tcUtil.compareVersion)((wx.tcUtil.getSystemInfoSync() || {}).SDKVersion, "2.19.2") && wx.getFileSystemManager ? function() {
    function e() {
      clearTimeout(r), r = setTimeout((function() {
        try {
          var e = n.readdirInfos(t) || [],
            r = 0;
          e.forEach((function(e) {
            r += e.stats.size / 1024
          })), o = e.length, c = +(r / 1024).toFixed(2)
        } catch (e) {}
      }), 100)
    }
    var t = "hotel/service-cache",
      n = wx.tcfw.getShadowInstance().$fs;
    setTimeout((function() {
      n.remove(t)
    }), 500);
    var r, a = {},
      i = new Map,
      c = 0,
      o = 0,
      s = {
        get: function(e) {
          if (i.has(e)) {
            var r = i.get(e),
              a = n.readJson(t + "/" + r) || "";
            return a || s.delete(e), a
          }
          return ""
        },
        set: function(r, o, l) {
          if (!i.has(r)) {
            c >= 100 && s.invalidateCache(.2);
            var u = r.split("?")[1];
            return u && n.writeJson(t + "/" + u, o) ? (i.set(r, u), clearTimeout(a[r]), a[r] = setTimeout((function() {
              return s.delete(r)
            }), l), e(), !0) : void 0
          }
        },
        delete: function(r) {
          if (delete a[r], i.has(r)) {
            var c = i.get(r);
            n.remove(t + "/" + c), i.delete(r), e()
          }
        },
        has: function(e) {
          return i.has(e)
        },
        clean: function(t) {
          i.forEach((function(e, n) {
            (!t || n.includes(t)) && s.delete(n)
          })), e()
        },
        invalidateCache: function(e) {
          void 0 === e && (e = .2);
          var t = i.size,
            n = Math.ceil(t * e);
          i.forEach((function(e, t) {
            0 >= n || (s.delete(t), n--)
          })), wx.tn.getShadowInstance().xlog("lib", {
            key: "fileCacheOverSize",
            value: "currentSize:" + c + "mb, memoryMap.size: " + t + ", currentFileCount: " + o
          })
        }
      };
    return {
      hotelCacheManager: s,
      fsm: n
    }
  }() : {},
  t = e.hotelCacheManager,
  n = e.fsm;
module.exports = {
  hotelCacheManager: t,
  getServiceCache: function e(r) {
    if (t) {
      var a = t.get(r);
      return e.lastReadJsonTimes = n.lastReadJsonTimes, a
    }
    e.lastReadJsonTimes = []
  },
  setServiceCache: function e(r, a, i) {
    var c = wx.elong_utils,
      o = !0 === i ? 864e5 : i;
    if (t && r && a && null != o && c.isNumber(o) && !(0 >= o)) {
      var s = t.set(r, a, o);
      return e.lastWriteJsonTimes = s ? n.lastWriteJsonTimes : [], s
    }
    e.lastWriteJsonTimes = []
  },
  isXapiData: function(e) {
    return e && !1 === e.error && null != e.data
  },
  removeServiceCache: function(e, n) {
    t && (n ? e && t.clean(e) : t.delete(e))
  },
  clearAllServiceCache: function() {
    return t && t.clean()
  }
};