var e = require("../../../../@babel/runtime/helpers/regeneratorRuntime");
Page({
  data: {},
  onLoad: function(t) {
    var n = this;
    return function(e) {
      return function() {
        var t = e.apply(this, arguments);
        return new Promise((function(e, n) {
          return function r(a, i) {
            try {
              var o = t[a](i),
                c = o.value
            } catch (e) {
              return void n(e)
            }
            return o.done ? void e(c) : Promise.resolve(c).then((function(e) {
              r("next", e)
            }), (function(e) {
              r("throw", e)
            }))
          }("next")
        }))
      }
    }(e().mark((function t() {
      var r, a, i;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.prev = 0, e.next = 3, wx.getLocation({
              type: "gcj02"
            });
          case 3:
            return r = e.sent, a = r.latitude, i = r.longitude, e.next = 8, wx.openLocation({
              latitude: a,
              longitude: i,
              scale: 18,
              name: "当前位置",
              fail: function() {
                wx.showToast({
                  title: "当前手机未打开定位，请重试～",
                  icon: "none",
                  mask: !0,
                  duration: 2e3
                })
              }
            });
          case 8:
            e.next = 15;
            break;
          case 10:
            if (e.prev = 10, e.t0 = e.catch(0), !e.t0 || "openMapApp:fail cancel" !== e.t0.errMsg) {
              e.next = 14;
              break
            }
            return e.abrupt("return");
          case 14:
            wx.showToast({
              title: "跳转失败,建议您直接打开导航软件进行导航",
              icon: "none",
              mask: !0,
              duration: 5e3
            });
          case 15:
          case "end":
            return e.stop()
        }
      }), t, n, [
        [0, 10]
      ])
    })))()
  },
  onHide: function() {
    this.isBack = !0
  },
  onShow: function() {
    this.isBack && (this.isBack = !1, wx.navigateBack({
      delta: 1
    }))
  }
});