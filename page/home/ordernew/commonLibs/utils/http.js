var e = require("../../../../../@babel/runtime/helpers/interopRequireDefault").default;
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0, require("../../../../../@babel/runtime/helpers/Arrayincludes");
var r = require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  t = require("../../../../../@babel/runtime/helpers/objectSpread2"),
  n = require("../../../../../@babel/runtime/helpers/asyncToGenerator"),
  o = require("../../../../../@babel/runtime/helpers/classCallCheck"),
  a = require("../../../../../@babel/runtime/helpers/createClass"),
  u = e(require("../../../../../util/util")),
  i = e(require("../../../../../util/userInfo")),
  s = e(require("./env")),
  c = e(require("./newTrack")),
  l = getApp();

function p() {
  return d.apply(this, arguments)
}

function d() {
  return (d = n(r().mark((function e() {
    var t, o, a;
    return r().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          return o = new Promise((function(e, r) {
            t = setTimeout((function() {
              c.default.logError("^handleCommonParams超时^getUserID未超时情况下，可判定getElongCardNo超时^超时时长10s"), r(new Error("handleCommonParams timeout"))
            }), 1e4)
          })), a = function() {
            var e = n(r().mark((function e() {
              var t, n, o, a, u, s, c;
              return r().wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                  case 0:
                    return e.next = 2, f();
                  case 2:
                    return t = e.sent, n = t.unionId, o = t.openId, a = t.memberId, e.next = 8, i.default.getElongCardNo();
                  case 8:
                    return u = e.sent, s = u.cardNo, c = m(), e.abrupt("return", {
                      unionId: n,
                      openId: o,
                      miniAppVer: "0.1.2",
                      enterType: 2,
                      entertype: 2,
                      cts: Date.now(),
                      hotelSessToken: l.globalData && l.globalData.hotelSessionToken || "",
                      token: l.globalData && l.globalData.TCsectoken || "",
                      devType: c,
                      mainVer: l.appVersion,
                      mid: a,
                      ecd: s,
                      ordVer: "200211"
                    });
                  case 12:
                  case "end":
                    return e.stop()
                }
              }), e)
            })));
            return function() {
              return e.apply(this, arguments)
            }
          }(), e.prev = 1, e.next = 4, Promise.race([a(), o]);
        case 4:
          return e.abrupt("return", e.sent);
        case 5:
          return e.prev = 5, clearTimeout(t), e.finish(5);
        case 8:
        case "end":
          return e.stop()
      }
    }), e, null, [
      [1, , 5, 8]
    ])
  })))).apply(this, arguments)
}

function f() {
  return new Promise((function(e, r) {
    var t = setTimeout((function() {
      c.default.logError("^getUserID超时^超时时长10s"), r(new Error("getUserID timeout"))
    }), 1e4);
    i.default.getUnionid((function(r, n, o) {
      clearTimeout(t), e({
        unionId: r,
        openId: n,
        memberId: o
      })
    }), (function(e) {
      clearTimeout(t), wx.showToast({
        title: "身份获取失败",
        icon: "error",
        duration: 5e3
      }), r(e), c.default.logError("^commonUser.getUnionid失败^".concat(e))
    }))
  }))
}

function m() {
  var e = "";
  try {
    var r = wx.getDeviceInfo();
    e = r.system ? r.system : "IOS"
  } catch (r) {
    e = "IOS"
  }
  return e
}
var v = function() {
  function e() {
    o(this, e)
  }
  return a(e, null, [{
    key: "request",
    value: function(e) {
      var o = e.url,
        a = e.data,
        i = e.method,
        c = void 0 === i ? "POST" : i,
        l = e.otherOption,
        d = void 0 === l ? {} : l;
      return new Promise(function() {
        var e = n(r().mark((function e(n, i) {
          var l, f;
          return r().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                return e.prev = 0, e.next = 3, p();
              case 3:
                l = e.sent, u.default.requestData(t(t({
                  url: (0, s.default)() + o,
                  method: c,
                  canDomainDemotion: !0,
                  data: t(t({}, l), a)
                }, d), {}, {
                  success: function(e) {
                    var r = e.data;
                    if ("0000" === r.rspCode || "0000" === r.RspCode) n(r);
                    else if ("31001" === r.RspCode) {
                      var t = r.RspDesc || "您的登录状态可能过期，请刷新重试";
                      setTimeout((function() {
                        wx.showToast({
                          title: t,
                          icon: "none",
                          duration: 3e3
                        })
                      }), 0), i(r)
                    } else i(r)
                  },
                  fail: function(e) {
                    i(e)
                  }
                })), e.next = 10;
                break;
              case 7:
                e.prev = 7, e.t0 = e.catch(0), i(e.t0), wx.showToast({
                  title: null !== (f = e.t0.message) && void 0 !== f && f.includes("timeout") ? "网络超时，请重试" : "请求失败",
                  icon: "none",
                  duration: 2e3
                });
              case 10:
              case "end":
                return e.stop()
            }
          }), e, null, [
            [0, 7]
          ])
        })));
        return function(r, t) {
          return e.apply(this, arguments)
        }
      }())
    }
  }]), e
}();
exports.default = v;