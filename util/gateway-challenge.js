function e(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var t = e(require("./regenerator-runtime")),
  a = e(require("./common")),
  n = e(require("./userInfo")),
  r = e(require("./util")),
  o = e(require("./eventtracer")),
  i = "微信同程入口-首页-小程序";
module.exports = {
  init: function(e, n) {
    var r = this;
    if (!e.hasGateway) {
      this.app = e, this.options = n;
      try {
        var o = wx.tcUtil.getSystemInfoSync() || {},
          u = "ohos" == o.platform,
          s = u || o.version && a.default.compareVersion(o.version, "8.0.28") > 0,
          c = u || o.SDKVersion && a.default.compareVersion(o.SDKVersion, "2.27.3") > 0,
          l = "devtools" != o.brand;
        if (l && c && this.reported(1), !(s && c && l)) return;
        e.hasGateway = 1, requirePlugin("gateway-challenge", function() {
          var e = function(e) {
            return function() {
              var t = e.apply(this, arguments);
              return new Promise((function(e, a) {
                return function n(r, o) {
                  try {
                    var i = t[r](o),
                      u = i.value
                  } catch (e) {
                    return void a(e)
                  }
                  return i.done ? void e(u) : Promise.resolve(u).then((function(e) {
                    n("next", e)
                  }), (function(e) {
                    n("throw", e)
                  }))
                }("next")
              }))
            }
          }(t.default.mark((function e(o) {
            var u;
            return t.default.wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  if (console.log("gateway-challenge n", o), !(o && o.start && o.getClearance)) {
                    e.next = 8;
                    break
                  }
                  return u = Date.now(), e.next = 5, o.start().catch((function() {}));
                case 5:
                  o.getClearance().then((function(e) {
                    console.log("gateway-challenge then", e), a.default.ev(n.path, 2e3, "网关安全检测", {
                      res: e,
                      time: Date.now() - u
                    }, i, "公共"), r.reported(2, e)
                  })).catch((function(e) {
                    console.log("gateway-challenge catch", e), a.default.ev(n.path, 2e3, "网关安全检测", {
                      errorMsg1: e.message || ""
                    }, i, "公共"), r.reported(3)
                  })), e.next = 9;
                  break;
                case 8:
                  a.default.ev(n.path, 2e3, "网关安全检测", "插件加载失败", i, "公共");
                case 9:
                case "end":
                  return e.stop()
              }
            }), e, r)
          })));
          return function(t) {
            return e.apply(this, arguments)
          }
        }())
      } catch (e) {
        console.log(e), a.default.ev(n.path, 2e3, "网关安全检测", {
          errorMsg2: e.message || ""
        }, i, "公共")
      }
    }
  },
  reported: function(e, t, a) {
    var i = this;
    n.default.getUnionid((function(a, n, u) {
      r.default.requestData({
        url: "https://wx.17u.cn/wechatappapi/wxGateway/device/upload",
        method: "POST",
        data: {
          open_id: n,
          union_id: a,
          user_id: u,
          plat_id: "10015",
          product_id: "2000",
          session_id: o.default.getSessionId(),
          refid: i.app.globalData.wxrefid || "",
          into_time: Date.now(),
          wx_app_scene: i.app.globalData.scene || "",
          wallet: i.app.globalData.wallet || "",
          of: i.options.of || "",
          type: e,
          result: t || {}
        },
        timeout: 6e3
      })
    }))
  }
};