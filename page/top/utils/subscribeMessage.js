var e = require("../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function r(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, r) {
      return function n(i, c) {
        try {
          var o = t[i](c),
            s = o.value
        } catch (e) {
          return void r(e)
        }
        return o.done ? void e(s) : Promise.resolve(s).then((function(e) {
          n("next", e)
        }), (function(e) {
          n("throw", e)
        }))
      }("next")
    }))
  }
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.subscribeUnpriced = void 0;
var n, i = t(require("../../../page/components/subscription/subscriptionCom.js")),
  c = t(require("./api.js")),
  o = function(t, n) {
    return new Promise((function(i) {
      wx.getSetting({
        withSubscriptions: !0,
        success: function(c) {
          var o = c.subscriptionsSetting.itemSettings || {},
            s = !1,
            u = !0,
            a = !1,
            f = void 0;
          try {
            for (var p, l = t[Symbol.iterator](); !(u = (p = l.next()).done); u = !0) {
              var v = p.value;
              if (o[v] && "reject" === o[v]) {
                s = !0;
                break
              }
            }
          } catch (e) {
            a = !0, f = e
          } finally {
            try {
              !u && l.return && l.return()
            } finally {
              if (a) throw f
            }
          }
          s ? (n({
            title: "开启订阅",
            content: "请先在小程序-设置-订阅消息中打开接受通知",
            success: function() {
              var t = r(e().mark((function t(r) {
                return e().wrap((function(e) {
                  for (;;) switch (e.prev = e.next) {
                    case 0:
                      r.confirm ? wx.openSetting({
                        success: function(e) {}
                      }) : r.cancel && console.log("用户点击取消");
                    case 1:
                    case "end":
                      return e.stop()
                  }
                }), t, void 0)
              })));
              return function(e) {
                return t.apply(this, arguments)
              }
            }()
          }), i(!1)) : i(!0)
        }
      })
    }))
  };
exports.subscribeUnpriced = (n = r(e().mark((function t(n, s, u) {
  var a;
  return e().wrap((function(t) {
    for (;;) switch (t.prev = t.next) {
      case 0:
        return a = ["3ge4WzVZBkuhn303KFI_lL_nbxr1qZYM9Kg9mZwHkrM"], t.next = 3, o(a, u);
      case 3:
        if (t.sent) {
          t.next = 6;
          break
        }
        return t.abrupt("return");
      case 6:
        if (1 != i.default.canSubscribe()) {
          t.next = 10;
          break
        }
        return wx.showToast({
          title: "不支持订阅",
          icon: "none",
          duration: 2e3
        }), t.abrupt("return");
      case 10:
        i.default.Subscription(a, "tclxmpdt", "一次性", "按钮").then(function() {
          var t = r(e().mark((function t(r) {
            var i, o, u, f, p, l, v;
            return e().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  i = !0, o = !1, u = void 0, e.prev = 3, f = a[Symbol.iterator]();
                case 5:
                  if (i = (p = f.next()).done) {
                    e.next = 18;
                    break
                  }
                  if (l = p.value, "accept" !== r[l]) {
                    e.next = 14;
                    break
                  }
                  return e.next = 10, c.default.subscribeUnpriced({
                    params: n
                  });
                case 10:
                  (v = e.sent) && v.IsSucess && "function" == typeof s ? s() : wx.showToast({
                    title: v && v.ResultMsg || "订阅失败",
                    icon: "none",
                    duration: 2e3
                  }), e.next = 15;
                  break;
                case 14:
                  wx.showToast({
                    title: "订阅失败，请在设置中打开接受通知",
                    icon: "none",
                    duration: 2e3
                  });
                case 15:
                  i = !0, e.next = 5;
                  break;
                case 18:
                  e.next = 24;
                  break;
                case 20:
                  e.prev = 20, e.t0 = e.catch(3), o = !0, u = e.t0;
                case 24:
                  e.prev = 24, e.prev = 25, !i && f.return && f.return();
                case 27:
                  if (e.prev = 27, !o) {
                    e.next = 30;
                    break
                  }
                  throw u;
                case 30:
                  return e.finish(27);
                case 31:
                  return e.finish(24);
                case 32:
                case "end":
                  return e.stop()
              }
            }), t, void 0, [
              [3, 20, 24, 32],
              [25, , 27, 31]
            ])
          })));
          return function(e) {
            return t.apply(this, arguments)
          }
        }()).catch((function(e) {
          console.error("订阅错误", e)
        }));
      case 11:
      case "end":
        return t.stop()
    }
  }), t, void 0)
}))), function(e, t, r) {
  return n.apply(this, arguments)
});