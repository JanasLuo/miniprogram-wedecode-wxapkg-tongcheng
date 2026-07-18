var n = require("../../../../@babel/runtime/helpers/typeof");
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var t = "function" == typeof Symbol && "symbol" == n(Symbol.iterator) ? function(t) {
    return n(t)
  } : function(t) {
    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : n(t)
  },
  e = (Function.bind.call(Function.call, Array.prototype.reduce), Function.bind.call(Function.call, Object.prototype.propertyIsEnumerable), Function.bind.call(Function.call, Array.prototype.concat), Reflect.ownKeys, {
    cloneDeep: function(n) {
      if (n instanceof Array) {
        for (var t = [], e = 0; e < n.length; ++e) t[e] = this.cloneDeep(n[e]);
        return t
      }
      if (n instanceof Function) return t = new Function("return " + n.toString())();
      if (n instanceof Object) {
        t = {};
        for (var e in n) t[e] = this.cloneDeep(n[e]);
        return t
      }
      return n
    },
    isEmpty: function(n) {
      if (null == n) return !0;
      if (function(n) {
          return null != n && function(n) {
            return "number" == typeof n && n > -1 && n % 1 == 0 && 9007199254740991 >= n
          }(n.length)
        }(n) && (Array.isArray(n) || "string" == typeof n)) return !n.length;
      for (var t in n)
        if (hasOwnProperty.call(n, t)) return !1;
      return !0
    },
    praseStrEmpty: function(n) {
      return n && "undefined" != n && "null" != n ? n : ""
    },
    isLeap: function(n) {
      return n % 100 == 0 ? n % 400 == 0 : n % 4 == 0
    },
    changeTotalMinute: function(n, t, e) {
      return 24 * parseInt(n, 10) * 60 + 60 * parseInt(t, 10) + parseInt(e, 10)
    },
    changeTimeStyle: function(n, t) {
      var e = "时",
        r = "分";
      return "toLetter" == t && (e = "h", r = "m"), (parseInt(n / 60, 10) > 0 ? parseInt(n / 60, 10) + e : "") + (parseInt(n % 60, 10) > 0 ? parseInt(n % 60, 10) + r : "")
    },
    changeTimeStyleHour: function(n) {
      return parseInt(n / 60, 10) > 0 ? parseInt(n / 60, 10) + "h" : ""
    },
    changeTimeStyleMinute: function(n) {
      return parseInt(n % 60, 10) > 0 ? parseInt(n % 60, 10) + "m" : ""
    },
    getCabinCN: function(n) {
      try {
        n = n ? n.toUpperCase() : "";
        return {
          Y: "经济舱",
          S: "超级经济舱",
          C: "公务舱",
          F: "头等舱",
          "C|F": "公务舱/头等",
          "Y|S": "经济舱/超级经济"
        } [n] || ""
      } catch (n) {
        return ""
      }
    },
    showPage: function(n, t) {
      e.ifNavigateTo({
        url: this.buildUrl(n, t)
      })
    },
    replacePage: function(n, t) {
      this.ifRedirectTo({
        url: this.buildUrl(n, t)
      })
    },
    buildUrl: function(n, e) {
      var r = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (e && n)
        for (var o in -1 == n.indexOf("?") && (n += "?_=" + Math.random()), e) {
          var i = e[o];
          "object" == (void 0 === i ? "undefined" : t(i)) ? i = JSON.stringify(i): r && (i = encodeURIComponent(i)), n += "&" + o + "=" + i
        }
      return n
    },
    getInt: function(n) {
      var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        e = parseInt(n, 10);
      return isNaN(e) ? t : e
    },
    debounce: function(n, t) {
      var e = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        r = void 0,
        o = void 0,
        i = void 0,
        u = void 0,
        c = void 0,
        a = function a() {
          var l = +new Date - u;
          t > l && l >= 0 ? i = setTimeout(a, t - l) : (i = null, e || (c = n.apply(r, o), i || (r = o = null)))
        };
      return function() {
        return r = this, o = arguments, u = +new Date, i || (i = setTimeout(a, t), e && (c = n.apply(r, o), r = o = null)), c
      }
    },
    ifNavigateTo: function(n) {
      !e.routeLocker && wx.navigateTo({
        url: n.url
      }), e.routeLocker = !0
    },
    ifRedirectTo: function(n) {
      !e.routeLocker && wx.redirectTo({
        url: n.url
      }), e.routeLocker = !0
    },
    ifSwitchTab: function(n) {
      !e.routeLocker && wx.switchTab({
        url: n.url
      }), e.routeLocker = !0
    },
    trimAll: function() {
      var n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return n.replace(/\s*/g, "")
    },
    getQueryGuid: function() {
      return "TCIF_" + Date.now() + "_" + Math.random().toString(36).substring(3, 10)
    },
    truncateString: function() {
      var n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
        t = arguments[1];
      return n.length <= t ? n : n.slice(0, t - 1) + "…"
    },
    uniqueByKey: function() {
      var n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
        t = arguments[1],
        e = {};
      return n.reduce((function(n, r) {
        return r && r[t] && (e[r[t]] || (e[r[t]] = n.push(r))), n
      }), [])
    }
  });
exports.default = e;