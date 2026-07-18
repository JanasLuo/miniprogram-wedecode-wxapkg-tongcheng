var e = require("../@babel/runtime/helpers/typeof");
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var t = "function" == typeof Symbol && "symbol" == e(Symbol.iterator) ? function(t) {
    return e(t)
  } : function(t) {
    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : e(t)
  },
  n = function() {
    function e(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r)
      }
    }
    return function(t, n, r) {
      return n && e(t.prototype, n), r && e(t, r), t
    }
  }(),
  r = Object.prototype.toString,
  u = Object.prototype,
  o = Object.prototype.hasOwnProperty,
  a = !1,
  i = function() {
    function e() {
      ! function(e, t) {
        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
      }(this, e)
    }
    return n(e, [{
      key: "isFunction",
      value: function(e) {
        return "[object Function]" === r.call(e)
      }
    }, {
      key: "isNull",
      value: function(e) {
        return null === e
      }
    }, {
      key: "isObject",
      value: function(e) {
        return "[object Object]" === r.call(e)
      }
    }, {
      key: "isObjectLike",
      value: function(e) {
        return "object" === (void 0 === e ? "undefined" : t(e)) && null !== e
      }
    }, {
      key: "isError",
      value: function(e) {
        return "[object Error]" === r.call(e)
      }
    }, {
      key: "isNumber",
      value: function(e) {
        return "number" == typeof e && !isNaN(e)
      }
    }, {
      key: "isString",
      value: function(e) {
        return "[object String]" === r.call(e)
      }
    }, {
      key: "isBoolean",
      value: function(e) {
        return !0 === e || !1 === e
      }
    }, {
      key: "isArrayBuffer",
      value: function(e) {
        return "[object ArrayBuffer]" === r.call(e)
      }
    }, {
      key: "isArray",
      value: function(e) {
        return "[object Array]" === r.call(e)
      }
    }, {
      key: "isUndefined",
      value: function(e) {
        return void 0 === e
      }
    }, {
      key: "isincludes",
      value: function(e, t) {
        return e && e.length && e.indexOf(t) > -1
      }
    }, {
      key: "isMobile",
      value: function(e) {
        return /^1[3-9]\d{9}$/.test(e)
      }
    }, {
      key: "isEmail",
      value: function(e) {
        return /^\w+([-+.\']\w+)*@\w+([-.]\w+)*\.\w+([-.]\w+)*$/.test(e)
      }
    }, {
      key: "isTravelName",
      value: function(e) {
        return /^[a-z·\u4e00-\u9fa5]+$/i.test(e)
      }
    }, {
      key: "isPassport",
      value: function(e) {
        return /^[a-zA-Z0-9]{5,17}$/.test(e)
      }
    }, {
      key: "isHVPS",
      value: function(e) {
        return /^(m|M|h|H)(\d{8}|\d{10})$/.test(e)
      }
    }, {
      key: "isMTP",
      value: function(e) {
        return /^(\d{8}|[a-zA-Z][0-9]{9})$/.test(e)
      }
    }, {
      key: "isIdCard",
      value: function(e, t) {
        var n = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2, 1],
          r = [1, 0, 10, 9, 8, 7, 6, 5, 4, 3, 2],
          u = e;
        if (u = function(e) {
            return e.replace(/(^\s*)|(\s*$)/g, "")
          }(u.replace(/ /g, "")), t && 15 == u.length) return function(e) {
          var t = e.substring(6, 8),
            n = e.substring(8, 10),
            r = e.substring(10, 12),
            u = new Date(t, parseFloat(n) - 1, parseFloat(r));
          return u.getYear() == parseFloat(t) && u.getMonth() == parseFloat(n) - 1 && u.getDate() == parseFloat(r)
        }(u);
        if (18 == u.length) {
          var o = u.split("");
          return !(! function(e) {
            var t = e.substring(6, 10),
              n = e.substring(10, 12),
              r = e.substring(12, 14),
              u = new Date(t, parseFloat(n) - 1, parseFloat(r)),
              o = (new Date).getFullYear();
            return o >= +t && 120 >= o - t && (u.getFullYear() == parseFloat(t) && u.getMonth() == parseFloat(n) - 1 && u.getDate() == parseFloat(r))
          }(u) || ! function(e) {
            var t = 0;
            "x" == e[17].toLowerCase() && (e[17] = 10);
            for (var u = 0; 17 > u; u++) t += n[u] * e[u];
            var o = t % 11;
            return e[17] == r[o]
          }(o))
        }
        return !1
      }
    }, {
      key: "isEqualArray",
      value: function(e, n) {
        var r = this;
        return e.length === n.length && (0 === e.length ? 0 === n.length : e.every((function(u, o) {
          return u ? u instanceof Array ? n[o] instanceof Array && r.isEqualArray(e[o], n[o]) : "object" === (void 0 === u ? "undefined" : t(u)) ? "object" === t(n[o]) && r.isEqualObject(u, n[o]) : u === n[o] : !n[o]
        })))
      }
    }, {
      key: "isEqualObject",
      value: function(e, n) {
        var r = this;
        if (!e) return !n;
        var u = Object.keys(e),
          o = Object.keys(n);
        return u.length === o.length && u.every((function(u) {
          return e[u] instanceof Array ? n[u] instanceof Array && r.isEqualArray(e[u], n[u]) : "object" === t(e[u]) ? "object" === t(n[u]) && r.isEqualObject(e[u], n[u]) : e[u] === n[u]
        }))
      }
    }, {
      key: "isempty",
      value: function(e) {
        if (null == e) return !0;
        if ("object" == (void 0 === e ? "undefined" : t(e)) && e.constructor == Array && 0 == e.length) return !0;
        var n = function(e) {
          return null == e ? void 0 === e ? "[object Undefined]" : "[object Null]" : r.call(e)
        }(e);
        if ("[object Map]" == n || "[object Set]" == n) return !e.size;
        if (function(e) {
            var t = e && e.constructor;
            return e === ("function" == typeof t && t.prototype || u)
          }(e)) return !Object.keys(e).length;
        for (var a in e)
          if (o.call(e, a)) return !1;
        return !0
      }
    }, {
      key: "isIPhoneX",
      value: function() {
        try {
          a = a || wx.getStorageSync("tcel-isIPhoneX-new")
        } catch (e) {}
        try {
          if (!a) {
            var e = wx.tcUtil.getSystemInfoSync().model,
              t = e.match(/\d+(.\d+)?/g);
            a = e.indexOf("iPhone") > -1 && (e.indexOf("iPhone X") > -1 || t && t.length > 0 && parseInt(t[0]) > 10) ? 1 : 2, wx.setStorage({
              data: a,
              key: "tcel-isIPhoneX-new"
            })
          }
        } catch (e) {}
        return 1 == a
      }
    }]), e
  }();
exports.default = new i;