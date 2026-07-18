var e = require("../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, r) {
      return function n(i, u) {
        try {
          var o = t[i](u),
            a = o.value
        } catch (e) {
          return void r(e)
        }
        return o.done ? void e(a) : Promise.resolve(a).then((function(e) {
          n("next", e)
        }), (function(e) {
          n("throw", e)
        }))
      }("next")
    }))
  }
}

function r(e) {
  return "[object Object]" === Object.prototype.toString.call(e)
}
require("../../../@babel/runtime/helpers/Arrayincludes"), Object.defineProperty(exports, "__esModule", {
  value: !0
});
var n, i = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
    }
    return e
  },
  u = exports.privacyAuthorize = (n = t(e().mark((function t(r) {
    var n, i, u = r.needAuthorize,
      o = void 0 !== u && u;
    return e().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          return e.next = 2, wx.tcCommon.getPrivacyAuthorization();
        case 2:
          if (!(n = e.sent).agree) {
            e.next = 7;
            break
          }
          return e.abrupt("return", n);
        case 7:
          if (!o) {
            e.next = 12;
            break
          }
          return e.next = 10, wx.tcCommon.showPrivacyAuthorization();
        case 10:
          return i = e.sent, e.abrupt("return", i);
        case 12:
          return e.abrupt("return", n);
        case 13:
        case "end":
          return e.stop()
      }
    }), t, this)
  }))), function(e) {
    return n.apply(this, arguments)
  });
exports.setClipboardData = function() {
  var r = t(e().mark((function t(r) {
    return e().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          return e.abrupt("return", new Promise((function(e, t) {
            u({
              needAuthorize: !0
            }).then((function(t) {
              t.agree ? wx.setClipboardData(i({}, r, {
                data: r.data,
                success: function(t) {
                  r.success && r.success(t), e(t)
                },
                fail: function(t) {
                  r.fail && r.fail(t), e({})
                }
              })) : (r.fail && r.fail(t), e({}))
            }), (function(e) {}))
          })));
        case 1:
        case "end":
          return e.stop()
      }
    }), t, this)
  })));
  return function(e) {
    return r.apply(this, arguments)
  }
}(), exports.chooseImage = function() {
  var r = t(e().mark((function t(r) {
    return e().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          return e.abrupt("return", new Promise((function(e, t) {
            u({
              needAuthorize: !0
            }).then((function(t) {
              t.agree ? wx.chooseImage(i({}, r, {
                success: function(t) {
                  r.success && r.success(t), e(t)
                },
                fail: function(t) {
                  r.fail && r.fail(t), e({})
                }
              })) : (r.fail && r.fail(t), e({}))
            }), (function(e) {}))
          })));
        case 1:
        case "end":
          return e.stop()
      }
    }), t, this)
  })));
  return function(e) {
    return r.apply(this, arguments)
  }
}();
exports.isObject = r, exports.isFn = function(e) {
  return "function" == typeof e
}, exports.isValid = function(e) {
  return Array.isArray(e) ? e.length > 0 : r(e) ? Object.keys(e).length > 0 : ![null, void 0, 0, ""].includes(e)
}, exports.certNoBeautify = function() {
  for (var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "", t = arguments[1], r = "", n = 0; n < e.length; n++) r += e[n], "tel" == t ? (2 == n || 6 == n) && (r += " ") : "chinaCertNo" == t && (5 == n || 13 == n) && (r += " ");
  return r
};
wx.tn.regeneratorRuntime;