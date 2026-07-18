var e = require("../../../../../@babel/runtime/helpers/interopRequireDefault").default;
require("../../../../../@babel/runtime/helpers/Arrayincludes");
var t = e(require("../../../../../util/common")),
  a = function(e, a, i, r) {
    t.default.ev("/page/home/webview/webview", 2e3, e, a, r || "H5原生加载", i || "曝光")
  };
Component({
  properties: {
    isWeb: {
      type: Boolean,
      value: !1
    },
    src: {
      type: String,
      value: ""
    },
    startTime: {
      type: Number,
      value: 0
    }
  },
  data: {
    isShow: !1,
    timeNum: 5,
    abText: "",
    progress: 0
  },
  lifetimes: {
    attached: function() {
      this.adInit()
    },
    detached: function() {
      this.data.timer && clearInterval(this.data.timer), this.data.progressTimer && clearInterval(this.data.progressTimer), this.data.fastTimer && clearInterval(this.data.fastTimer)
    }
  },
  pageLifetimes: {
    show: function() {},
    hide: function() {}
  },
  methods: {
    isFirstPage: function() {
      var e = getCurrentPages();
      return 0 !== e.length && 1 === e.length && ["page/independent/webview/webview", "page/home/webview/webview", "page/home/webview-ac/webview-ac"].includes(e[0].route)
    },
    adInit: function() {
      var e = getApp().globalData.scene || "";
      if (!(["1045", "1046", "1084", "1067", "1095", "1068", "1189", "1215", "1201", "1274", "1232", "1230", "1238", "1200", "1228", "1295", "1167", "1065", "1181", "1194", "1179", "1286", "1069", "1037"].indexOf(e + "") < 0) && this.isFirstPage() && wx.getStorageSync("adloading-date") != wx.tcDate().format()) {
        var t = "";
        try {
          t = wx.getExptInfoSync && wx.getExptInfoSync(["expt_1763454354"]).expt_1763454354 || ""
        } catch (e) {}
        var i = this.data.src.includes("https://open.weixin.qq.com");
        "A" == t && (this.setData({
          isShow: !0,
          needwrap: i
        }), this.startFakeProgress()), wx.setStorageSync("adloading-date", wx.tcDate().format()), this.triggerEvent("callback", {
          type: "init",
          abText: t
        }), a("实验分流", "^实验分组:".concat(t, "^页面名称:page/home/webview/webview^登录授权:").concat(i ? "有" : "无", "^"))
      }
    },
    close: function(e) {
      var t = this;
      clearInterval(this.data.timer), this.stopFakeProgress(), this.animation = wx.createAnimation({
        duration: 300,
        timingFunction: "ease",
        delay: 0
      }), this.animation.opacity(0).step(), this.setData({
        animationData: this.animation.export(),
        progress: 100
      }), setTimeout((function() {
        t.setData({
          isShow: !1
        })
      }), 310), this.triggerEvent("callback", {
        type: "close"
      }), 1 != e && a("关闭广告页面", "^主动点击^页面名称:page/home/webview/webview^加载时长:".concat(Date.now() - this.data.startTime, "^登录授权:").concat(this.data.needwrap ? "有" : "无", "^"), "点击")
    },
    startFakeProgress: function() {
      var e = this,
        t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 400,
        a = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 400;
      this.data.progressTimer && clearInterval(this.data.progressTimer), this.setData({
        progress: 0
      });
      var i = t / 20,
        r = 0,
        s = 0;
      this.data.fastTimer = setInterval((function() {
        s++, r = Math.min(50, 2.5 * s), e.setData({
          progress: Math.round(r)
        }), s >= 20 && (clearInterval(e.data.fastTimer), r = 50, e.setData({
          progress: 50
        }), e.data.progressTimer = setTimeout((function() {
          var t = 0,
            i = [60, 70, 80, 90, 100],
            r = 50,
            s = 30;
          e.data.progressTimer = setTimeout((function n() {
            var o = i[t];
            t >= i.length ? e.close(1) : r < o ? (r = Math.min(o, r + 1), e.setData({
              progress: Math.round(r)
            }), e.data.progressTimer = setTimeout(n, s)) : (e.setData({
              progress: o
            }), r = o, t++, s = 30 + 5 * t, e.data.progressTimer = setTimeout((function() {
              n()
            }), a))
          }), s)
        }), a))
      }), i)
    },
    stopFakeProgress: function() {
      this.data.progressTimer && (clearTimeout(this.data.progressTimer), this.data.progressTimer = null), this.data.fastTimer && clearInterval(this.data.fastTimer)
    }
  }
});