var e = require("../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  getApp().globalData.userInfo = e, wx.setStorage({
    data: e,
    key: "tongcheng-userProfile"
  }), r.$https({
    url: "https://wx.17u.cn/appapi/wxUserInfo/report",
    data: n({}, e),
    method: "POST",
    header: {
      sectoken: getApp().globalData.TCsectoken
    }
  })
}
var n = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
    }
    return e
  },
  r = (require("./regenerator-runtime"), require("./util")),
  o = !0,
  a = "",
  u = !1;
module.exports = {
  getUserProfile: function(n) {
    var s, i = this;
    return a || (a = new Promise((s = function(e) {
      return function() {
        var t = e.apply(this, arguments);
        return new Promise((function(e, n) {
          return function r(o, a) {
            try {
              var u = t[o](a),
                s = u.value
            } catch (e) {
              return void n(e)
            }
            return u.done ? void e(s) : Promise.resolve(s).then((function(e) {
              r("next", e)
            }), (function(e) {
              r("throw", e)
            }))
          }("next")
        }))
      }
    }(e().mark((function s(f, c) {
      var p, g;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (!(p = getApp().globalData.userInfo) && o && (o = !1, p = wx.getStorageSync("tongcheng-userProfile") || {}), p && p.nickName) {
              e.next = 11;
              break
            }
            return e.next = 5, r.$https({
              priority: 1,
              method: "POST",
              url: "https://wx.17u.cn/appapi/wxUserInfo/getUserInfo",
              header: {
                sectoken: getApp().globalData.TCsectoken
              }
            });
          case 5:
            g = e.sent, g = wx.tcUtil.get(g, "retObj", {}), console.log(g), g && g.nickName ? (wx.setStorage({
              data: g,
              key: "tongcheng-userProfile"
            }), getApp().globalData.userInfo = g, f && f(g), a = "") : wx.getUserProfile ? (getApp().userInfo1 = function(e) {
              e.userInfo ? (t(e.userInfo), f && f(e.userInfo)) : c && c(e), a = "", u = !1
            }, u || (u = !0, wx.navigateTo({
              url: "/page/home/userInfo/userInfo?type=2&desc=" + n
            }))) : wx.getSetting({
              success: function(e) {
                e.authSetting && e.authSetting["scope.userInfo"] ? wx.getUserInfo({
                  withCredentials: !1,
                  success: function(e) {
                    e.userInfo ? (t(e.userInfo), f && f(e.userInfo)) : c && c(e), a = ""
                  },
                  fail: function(e) {
                    c && c(e), a = ""
                  }
                }) : (getApp().userInfo1 = function(e) {
                  e.userInfo ? (t(e.userInfo), f && f(e.userInfo)) : c && c(e), a = "", u = !1
                }, u || (u = !0, wx.navigateTo({
                  url: "/page/home/userInfo/userInfo?type=0"
                })))
              },
              fail: function(e) {
                c && c(e), a = ""
              }
            }), e.next = 14;
            break;
          case 11:
            getApp().globalData.userInfo = p, f && f(p), a = "";
          case 14:
          case "end":
            return e.stop()
        }
      }), s, i)
    }))), function(e, t) {
      return s.apply(this, arguments)
    }))), a
  }
};