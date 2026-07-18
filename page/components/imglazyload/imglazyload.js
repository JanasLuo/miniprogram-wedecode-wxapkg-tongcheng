var t = require("../../../util/common.js"),
  e = !1;
try {
  var r = wx.tcUtil.getSystemInfoSync().SDKVersion;
  e = t.compareVersion(r, "1.9.91")
} catch (t) {}
Component({
  properties: {
    imgstyle: {
      type: String,
      value: ""
    },
    src: {
      type: String,
      value: "",
      observer: function(t) {
        this.setUrl()
      }
    },
    mode: {
      type: String,
      value: ""
    },
    lazyLoad: {
      type: Boolean,
      value: !1
    },
    showMenuByLongpress: {
      type: Boolean,
      value: !1
    },
    defaultImg: {
      type: String,
      value: "",
      observer: function(t) {
        this.setData({
          isDefault: !0,
          imgUrl: t
        })
      }
    },
    bottomDistance: {
      type: Number,
      value: 300
    },
    webp: {
      type: Boolean,
      value: !1
    }
  },
  externalClasses: ["imgclass"],
  data: {
    isDefault: !0,
    isReady: !1,
    imgUrl: "",
    isDown: 0 > e
  },
  methods: {
    onError: function(e) {
      try {
        var r = getCurrentPages(),
          a = r[r.length - 1].route;
        t.ev(a, 2e3, "图片加载失败", "^" + this.data.src + "^" + JSON.stringify(e), "小程序公共监控上报", "微信前端wxml报错")
      } catch (e) {}
      this.triggerEvent("onError", e)
    },
    onImgLoad: function(t) {
      this.setData({
        isDefault: !1
      }), this.triggerEvent("onImgLoad", t)
    },
    setUrl: function() {
      var t = this;
      if (this.data.isReady) {
        var e = this.createIntersectionObserver && this.createIntersectionObserver();
        return e ? void e.relativeToViewport({
          bottom: this.data.bottomDistance
        }).observe("#image", (function(r) {
          e.disconnect(), t.setData({
            imgUrl: t.data.src
          })
        })) : void this.setData({
          imgUrl: this.data.src
        })
      }
    }
  },
  ready: function() {
    this.data.isReady = !0, this.setUrl()
  }
});