Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.createApis = function(f) {
  return a || (a = function() {
    var a = {
        bindCtx: o,
        extend: u
      },
      f = t(i.EXCLUDE_APIS),
      s = Reflect.ownKeys(wx).filter((function(e) {
        return !f.includes(e)
      })),
      h = wx.tcCommon || {},
      p = wx.tcUtil || {},
      v = wx.tcfw || {};
    s.forEach((function(e) {
      a[e] = wx[e]
    })), i.TC_FW_API.forEach((function(e) {
      a[e] = v[e] || h[e] || p[e] || wx[e]
    })), i.PROMISIFY_APIS.forEach((function(r) {
      a[r] && (a[r] = function(r) {
        return function(n) {
          for (var t = arguments.length, i = new Array(t > 1 ? t - 1 : 0), c = 1; c < t; c++) i[c - 1] = arguments[c];
          if ("function" == typeof n) return r.apply(wx, arguments);
          var a = n = n || {},
            o = a.success,
            u = a.fail;
          return new Promise((function(t, c) {
            r.call.apply(r, [wx, e(e({}, n), {}, {
              success: function(e) {
                o && o(e), t(e)
              },
              fail: function(e) {
                u && u(e), c(e)
              }
            })].concat(i))
          }))
        }
      }(a[r]))
    })), i.AUTORELEASE_APIS.forEach((function(e) {
      var r = "off" + e.slice(2);
      a[e] && a[r] && (a[e] = function(e, r, n) {
        return function(e) {
          if ("function" == typeof e) {
            var t = function() {
              n(e)
            };
            return t.listen = e,
              function(e, r) {
                var n = (e || {}).__detached_handlers___;
                Array.isArray(n) && n.push(r)
              }(this, t), r(e)
          }
        }
      }(0, a[e], a[r]), a[r] = function(e, r) {
        return function(e) {
          if ("function" == typeof e) return function(e, r) {
            var n = (e || {}).__detached_handlers___;
            if (Array.isArray(n)) {
              var t = n.findIndex((function(e) {
                return e && e.listen === r
              }));
              t > -1 && n.splice(t, 1)
            }
          }(this, e), r(e)
        }
      }(0, a[r]))
    })), i.PRIVACY_APIS.forEach((function(e) {
      var t = a[e];
      t && (a[e] = n(r().mark((function n() {
        var i, c, a, o, u = arguments;
        return r().wrap((function(r) {
          for (;;) switch (r.prev = r.next) {
            case 0:
              for (i = u.length > 0 && void 0 !== u[0] ? u[0] : {}, r.prev = 1, c = u.length, a = new Array(c > 1 ? c - 1 : 0), o = 1; o < c; o++) a[o - 1] = u[o];
              return r.next = 5, l(this, i);
            case 5:
              return r.abrupt("return", t.call.apply(t, [this, i].concat(a)));
            case 8:
              r.prev = 8, r.t0 = r.catch(1);
            case 10:
              return r.abrupt("return", Promise.reject("$api.".concat(e, " 接口调用失败，隐私未授权")));
            case 11:
            case "end":
              return r.stop()
          }
        }), n, this, [
          [1, 8]
        ])
      }))))
    }));
    var y = (0, c.createStorageApi)();
    return Object.assign(a, y), v.getStorageSync = y.getStorageSync, v.setStorageSync = y.setStorageSync, v.removeStorageSync = y.removeStorageSync, a
  }()), a.bindCtx(f)
};
var e = require("../../../@babel/runtime/helpers/objectSpread2"),
  r = require("../../../@babel/runtime/helpers/regeneratorRuntime"),
  n = require("../../../@babel/runtime/helpers/asyncToGenerator");
require("../../../@babel/runtime/helpers/Arrayincludes");
var t = require("../../../@babel/runtime/helpers/toConsumableArray"),
  i = require("../constant"),
  c = require("./storageApis"),
  a = null;

function o(e) {
  var r = this;
  return new Proxy(r, {
    get: function(n, t, i) {
      if ("extend" === t) return u.bind(r);
      if ("bindCtx" === t) return o.bind(r);
      var c = n[t];
      return "function" == typeof c ? c.bind(e) : Reflect.get(n, t, i)
    }
  })
}

function u(r) {
  return e(e({}, this), r || {})
}
var f = !1,
  s = !1;

function l(e, r) {
  var n = r || {},
    t = n.showPrivacy,
    i = n.forceShowPrivacy;
  return s ? Promise.resolve() : f && !i ? Promise.reject() : new Promise((function(r, n) {
    t || i ? e.$api.showPrivacyAuthorization(1).then((function(e) {
      e && e.agree ? (s = !0, r()) : (f = !0, n())
    })).catch(n) : e.$api.getPrivacyAuthorization(1).then((function(e) {
      e && e.agree ? (s = !0, r()) : n()
    })).catch(n)
  }))
}