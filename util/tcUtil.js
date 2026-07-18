var t = require("../@babel/runtime/helpers/typeof");

function e(t) {
  if (!t) return !0;
  if ("object" == (void 0 === t ? "undefined" : o(t)) && t.constructor == Array && 0 == t.length) return !0;
  if (function(t) {
      var e = t && t.constructor;
      return t === ("function" == typeof e && e.prototype || Object.prototype)
    }(t)) return !Object.keys(t).length;
  for (var e in t)
    if (Object.prototype.hasOwnProperty.call(t, e)) return !1;
  return !0
}

function n(t) {
  var e = getCurrentPages() || [];
  return e[t = (t = void 0 === t ? -1 : t) >= 0 ? t : e.length + t] || null
}
var r = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var n = arguments[e];
      for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (t[r] = n[r])
    }
    return t
  },
  o = "function" == typeof Symbol && "symbol" == t(Symbol.iterator) ? function(e) {
    return t(e)
  } : function(e) {
    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : t(e)
  },
  i = require("./middleware"),
  a = require("./userCaptureScreen"),
  c = require("./privacySettingSwitch"),
  u = require("./agentUtil"),
  f = /[\w!@#$\-+]+/g,
  l = function(t, e, n) {
    if (null == t) return n;
    var r = String(e).match(f);
    if (!r) return n;
    for (var o = void 0, i = 0, a = r.length; a > i; i++) {
      if (null == (o = t[r[i]])) return n;
      t = o
    }
    return o
  },
  s = function() {
    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
      e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
    t = t.split("."), e = e.split(".");
    for (var n = Math.max(t.length, e.length); t.length < n;) t.push("0");
    for (; e.length < n;) e.push("0");
    for (var r = 0; n > r; r++) {
      var o = parseInt(t[r]),
        i = parseInt(e[r]);
      if (o > i) return 1;
      if (i > o) return -1
    }
    return 0
  },
  g = null,
  h = function() {
    return e(g) ? g = wx.getSystemInfoSync() : g.version || wx.getSystemInfo({
      success: function(t) {
        Object.assign(g, t)
      }
    }), JSON.parse(JSON.stringify(g))
  },
  p = "",
  y = [],
  v = function t(e) {
    clearTimeout(p), p = "", wx.offLocationChange(t), wx.offLocationChangeError(t), wx.stopLocationUpdate({
      success: function(t) {}
    }), e && "wgs84" !== e.type && (e.type = "gcj02"), e && (e.locationApi = "onchange"), e && e.latitude && e.longitude && (S = r({
      time: Date.now()
    }, e)), y.splice(0).forEach((function(t, n) {
      e && e.latitude && e.longitude ? t.success && t.success(e) : t.failCache && t.failCache > Date.now() - S.time ? t.success && t.success(S) : t.fail && t.fail(e || {
        errMsg: "no"
      })
    }))
  },
  d = 0,
  m = "",
  x = !0,
  S = {
    time: 0
  },
  w = !1;
module.exports = {
  middleware: i.middleware,
  Event: function() {
    var t, e = 0,
      n = [];
    this.trigger = function(n) {
      return 0 != e || (e = 1, t = n, this.listen()), this
    }, this.listen = function(r) {
      if (r && n.push(r), 0 == e) return this;
      for (; n.length;) {
        var o = n.shift();
        "function" == typeof o && o(t)
      }
      return this
    }, this.remove = function() {
      return e = 0, n = [], t = void 0, this
    }
  },
  get: l,
  set: function(t, e, n) {
    if (null == t || null == e) return t;
    var r = String(e).match(f);
    if (!r) return t;
    for (var o = t, i = 0, a = r.length; a > i; i++) {
      if (null == o[r[i]]) {
        if (i + 1 === a) {
          o[r[i]] = n;
          break
        }
        o[r[i]] = /\d+/.test(r[i]) ? [] : {}
      } else i + 1 === a && (o[r[i]] = n);
      o = o[r[i]]
    }
    return t
  },
  compareVersion: s,
  JsonToQuery: function(t) {
    var e = [],
      n = JSON.parse(JSON.stringify(t));
    return Object.keys(n).forEach((function(t) {
      try {
        wx.tcValidate.isObjectLike(n[t]) && (n[t] = JSON.stringify(n[t]))
      } catch (t) {}
      e.push([t, n[t]].join("="))
    })), e.join("&")
  },
  QueryToJson: function(t) {
    var e = {};
    return wx.tcValidate.isString(t) ? (t.split("&").forEach((function(t) {
      try {
        var n = t.split("=")[0],
          r = t.split("=")[1] || "";
        n && (e[n] = r)
      } catch (t) {}
    })), e) : t
  },
  trim: function(t) {
    return t.replace(/^\s*/, "").replace(/\s*$/, "")
  },
  debounce: function(t, e) {
    var n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
      r = void 0,
      o = !1,
      i = function() {
        for (var i = this, a = arguments.length, c = Array(a), u = 0; a > u; u++) c[u] = arguments[u];
        r && clearTimeout(r), n && !o ? (t.apply(this, c), o = !0) : r = setTimeout((function() {
          t.apply(i, c), o = !1
        }), e)
      };
    return i.cancel = function() {
      r && clearTimeout(r), r = null, o = !1
    }, i
  },
  throttle: function(t, e, n) {
    var r, o, i, a = null,
      c = 0;
    n || (n = {});
    var u = function() {
      c = !1 === n.leading ? 0 : Date.now(), a = null, i = t.apply(r, o), a || (r = o = null)
    };
    return function() {
      var f = Date.now();
      c || !1 !== n.leading || (c = f);
      var l = e - (f - c);
      return r = this, o = arguments, 0 >= l || l > e ? (a && (clearTimeout(a), a = null), c = f, i = t.apply(r, o), a || (r = o = null)) : a || !1 === n.trailing || (a = setTimeout(u, l)), i
    }
  },
  guid: function() {
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (function(t) {
      var e = 16 * Math.random() | 0;
      return ("x" === t ? e : 3 & e | 8).toString(16)
    }))
  },
  unique: function(t) {
    var e = {};
    return t.filter((function(t, n, r) {
      return !e.hasOwnProperty((void 0 === t ? "undefined" : o(t)) + t) && (e[(void 0 === t ? "undefined" : o(t)) + t] = !0)
    }))
  },
  uniqueObj: function(t, e) {
    for (var n = [], r = {}, o = 0; o < t.length; o++) t[o] && t[o].hasOwnProperty(e) ? r[t[o][e]] || (n.push(t[o]), r[t[o][e]] = !0) : n.push(t[o]);
    return n
  },
  getSystemInfoSync: h,
  clearSystemInfo: function() {
    g = null
  },
  getLocation: function(t) {
    var e = t.complete,
      n = t.success,
      o = t.fail;
    if (s(h().SDKVersion, "2.17.0") < 0 || Date.now() - d > 3e4 || m) m || (m = new Promise((function(e, n) {
      t.success = function(n) {
        !n.type && (n.type = t.type), S = r({
          time: Date.now()
        }, n), e(n), m = ""
      }, t.fail = function(t) {
        n(t), m = ""
      };
      var o = wx.tcCommon.getPrivacyAuthorization;
      t.showPrivacy && (o = wx.tcCommon.showPrivacyAuthorization), o().then((function(e) {
        e.agree ? (d = Date.now(), wx.getLocation(t)) : t.fail({
          noPrivacy: !0
        })
      }))
    }))), m.then((function(t) {
      n && n(t), e && e(t)
    })).catch((function(r) {
      t.failCache && t.failCache > Date.now() - S.time ? (n && n(S), e && e(S)) : (o && o(r), e && e(r))
    }));
    else {
      if (x) {
        var i = wx.getSystemInfoSync();
        if (/iOS/.test(i.system) && i.locationEnabled && !i.locationAuthorized) return void(t.fail && t.fail({
          msg: "系统权限未开"
        }));
        x = !1
      }
      p ? y.push(t) : wx.startLocationUpdate({
        success: function(e) {
          y.push(t), wx.onLocationChange(v), wx.onLocationChangeError && wx.onLocationChangeError(v), p = setTimeout((function() {
            v({
              errMsg: "timeout"
            })
          }), 5e3)
        },
        fail: function(e) {
          t.fail && t.fail(e)
        }
      })
    }
  },
  getPage: n,
  getPageRoute: function(t) {
    var e = n(t);
    return e && e.route ? e.route : ""
  },
  onUserCaptureScreen: a.onUserCaptureScreen,
  offUserCaptureScreen: a.offUserCaptureScreen,
  getQueryString: function(t, e) {
    var n = new RegExp("(^|\\?|&)" + t + "=([^\\?&#]*)(\\?|&|#|$)", "i"),
      r = (e || "").match(n);
    return r && r[2] ? decodeURIComponent(r[2]) : ""
  },
  getLocInfo: function() {
    var t = getApp().globalData.locationInfo;
    if (!w && !t) try {
      t = getApp().globalData.locationInfo = l(wx.getStorageSync("commonLocationCache"), "data", ""), w = !0
    } catch (t) {}
    var e = (t = t || {}).TcLocation || {},
      n = t.Id || 0,
      r = t.Pid || 0,
      o = t.longitude || "",
      i = t.latitude || "",
      a = l(t, "detail.address_component.nation") || "",
      c = l(t, "detail.address_component.province") || "",
      u = e.nameShort || t.ShortName || t.Name || "",
      f = l(t, "detail.address_component.district") || "",
      s = l(e, "eRegion.euid") || "";
    return {
      locationInfo: t,
      time: t._time,
      cityId: n,
      provinceID: r,
      eCityId: s,
      lng: o,
      lat: i,
      country: a,
      province: c,
      city: u,
      region: f
    }
  },
  getPreloadLocInfo: function() {
    var t = l(wx.comPreConfig, "wxParams") || {},
      e = null,
      r = t.latitude || "",
      o = t.longitude || "",
      i = 1e3 * t.timestamp || 0,
      a = "expt_1781664606",
      c = "";
    if (r && o && i) {
      try {
        c = wx.getExptInfoSync([a])[a] || ""
      } catch (t) {}
      "A" === c && (e = {
        lat: r,
        lng: o,
        time: i
      });
      try {
        var u = Date.now() - i;
        ("A" === c || "B" === c) && require("./common").newEv({
          pagename: n() || "no",
          productCode: 2e3,
          category: "微信同程入口-首页-小程序",
          action: "公共",
          label: "定位预加载",
          value: {
            ab: c,
            lat: r,
            lng: o,
            time: i,
            diff: u
          }
        })
      } catch (t) {}
    }
    return e
  },
  privacySettingSwitch: c.privacySettingSwitch,
  batchGetStorageSync: function(t) {
    var e = [];
    try {
      if (!Array.isArray(t)) return e;
      e = wx.batchGetStorageSync ? wx.batchGetStorageSync(t) || [] : function() {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          e = [];
        return t.forEach((function(t, n) {
          try {
            var r = wx.getStorageSync(t);
            e.push(r)
          } catch (t) {
            e.push("")
          }
        })), e
      }(t) || []
    } catch (t) {}
    return e
  },
  batchSetStorageSync: function(t) {
    try {
      wx.batchSetStorageSync ? wx.batchSetStorageSync(t) : t.forEach((function(t) {
        wx.tcfw.setStorageSync(t.key, t.value)
      }))
    } catch (t) {}
  },
  checkIsSupportAgent: u.checkIsSupportAgent,
  openAgent: u.openAgent
};