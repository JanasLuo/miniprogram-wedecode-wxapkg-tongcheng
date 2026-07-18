require("../@babel/runtime/helpers/Arrayincludes");
var e, t = require("./regenerator-runtime"),
  n = (e = t) && e.__esModule ? e : {
    default: e
  },
  r = "switch_screen_data",
  i = null,
  o = null,
  a = [],
  c = !1,
  s = void 0,
  u = function() {
    return s = s || require("./common.js")
  },
  d = function() {
    return i || (i = require("../page/home/index/store/index").commonVm), i
  },
  l = function() {
    return new Promise((function(e) {
      return c ? void e(a) : void d().getUnionid((function() {
        d().ajax4({
          apis: [{
            method: "feconfig",
            data: {
              ckey: "FedConfigHomeData"
            }
          }],
          timeout: 3e3,
          success: function(t) {
            var n = t.data;
            c = !0, a = wx.tcUtil.get(n, "Data.feconfig.switchScreenConfig", []), e(a)
          },
          fail: function() {
            e([])
          }
        })
      }))
    }))
  },
  f = function() {
    var e = function(e) {
      return function() {
        var t = e.apply(this, arguments);
        return new Promise((function(e, n) {
          return function r(i, o) {
            try {
              var a = t[i](o),
                c = a.value
            } catch (e) {
              return void n(e)
            }
            return a.done ? void e(c) : Promise.resolve(c).then((function(e) {
              r("next", e)
            }), (function(e) {
              r("throw", e)
            }))
          }("next")
        }))
      }
    }(n.default.mark((function e() {
      var t, i, a, c, s, d, f, m, v, g, p, h, x, w, y, b = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return n.default.wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (e.prev = 0, b.activityId) {
              e.next = 3;
              break
            }
            return e.abrupt("return", {
              isOpen: !1,
              msg: "activityId为空"
            });
          case 3:
            return e.next = 5, l();
          case 5:
            if (t = e.sent, i = t.find((function(e) {
                return e.activityId == b.activityId
              }))) {
              e.next = 10;
              break
            }
            return u().ev("page/home/index/index", 2e3, "切屏信息", "^标识:" + b.activityId + "^无配置信息^", "小程序公共监控上报", "切屏方式监控"), e.abrupt("return", {
              isOpen: !1,
              msg: "无配置信息"
            });
          case 10:
            return o || (o = wx.getStorageSync(r) || {}), o.list = o.list || [], a = wx.tcUtil.getSystemInfoSync() || {}, c = o.list.length, s = o.list.map((function(e) {
              return e.scene
            })), d = i.num, f = void 0 === d ? 0 : d, m = i.version, v = void 0 === m ? "8.0.50" : m, g = i.sceneList, p = void 0 === g ? [] : g, h = wx.tcUtil.compareVersion(a.version, v) > 0, x = p.some((function(e) {
              return s.includes(Number(e))
            })), w = getApp().globalData.scene, y = p.some((function(e) {
              return Number(e) == w
            })), u().ev("page/home/index/index", 2e3, "切屏信息", "^标识:" + b.activityId + "^版本:" + h + "^数量:" + (f > 0 && c > f) + "^缓存场景值:" + !x + "^当前场景值:" + !y, "小程序公共监控上报", "切屏方式监控"), e.abrupt("return", {
              isOpen: h && f > 0 && c > f && !x && !y,
              msg: "调用成功"
            });
          case 24:
            return e.prev = 24, e.t0 = e.catch(0), e.abrupt("return", {
              isOpen: !1,
              msg: e.t0.message || String(e.t0)
            });
          case 27:
          case "end":
            return e.stop()
        }
      }), e, void 0, [
        [0, 24]
      ])
    })));
    return function() {
      return e.apply(this, arguments)
    }
  }();
module.exports = {
  getSwitchScreen: f,
  setSwitchScreen: function() {
    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
      t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
    try {
      o || (o = wx.getStorageSync(r) || {});
      var n = wx.tcDate().format();
      o.date !== n && (o = {
        date: n,
        list: []
      });
      var i = !1,
        a = e.mode,
        c = e.targetAction;
      t.includes("ios") ? i = "back" === a || "hide" === a && -1 === c : t.includes("android") && (i = "back" === a || "close" === a || "hide" === a && 7 === c), i && (o.list = o.list || [], o.list.push({
        time: wx.tcDate().format("HH:mm:ss"),
        mode: a,
        targetAction: c,
        scene: getApp().globalData.scene || 0
      }), o.list.length > 50 && o.list.shift(), console.info("记录切屏信息:", o), wx.setStorageSync(r, o), u().ev(wx.tcNowPath || "page/home/index/index", 2e3, "切后台", "^手势:" + a + ";类型:" + c + "^一级tab:" + getApp().homeComInfo.home_last_tab + "^页面:" + wx.tcNowPath + "^", "小程序公共监控上报", "切屏方式监控"))
    } catch (e) {
      console.error("记录切屏信息失败:", e)
    }
  }
};