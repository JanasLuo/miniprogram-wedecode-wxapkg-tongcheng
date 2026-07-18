var t, e = require("../../../../../../util/common"),
  a = require("../../../../utils/proxy"),
  i = require("../../../../utils/util"),
  s = (t = i) && t.__esModule ? t : {
    default: t
  },
  n = getApp().globalData,
  o = (n = void 0 === n ? {} : n).scenery,
  l = void 0 === o ? {} : o,
  r = wx.getSystemInfoSync().SDKVersion,
  u = void 0 === r ? "2.7.0" : r;
(0, a.$Component)({
  properties: {
    pt: {
      type: String,
      value: ""
    },
    wrapStyle: {
      type: String,
      value: ""
    },
    poster: {
      type: String,
      value: ""
    },
    showControls: {
      type: Boolean,
      value: !0
    },
    showMuteBtn: {
      type: Boolean,
      value: !0
    },
    src: {
      type: String,
      value: ""
    },
    size: {
      type: Number,
      value: 0
    },
    showPlayBtn: {
      type: Boolean,
      value: !0
    },
    showFullscreenBtn: {
      type: Boolean,
      value: !0
    },
    showProgress: {
      type: Boolean,
      value: !0
    },
    showPausedBtn: {
      type: Boolean,
      value: !1
    },
    autoPlay: {
      type: Boolean,
      value: !1
    },
    autoPlaySecond: {
      type: Number,
      value: 0
    },
    canChangeVoice: {
      type: Boolean,
      value: !0
    },
    muted: {
      type: Boolean,
      value: !1
    },
    initHidden: {
      type: Boolean,
      value: !1
    },
    isLoop: {
      type: Boolean,
      value: !1
    },
    isNeedInfo: {
      type: Boolean,
      value: !0
    }
  },
  data: {
    status: "init",
    toastTemplate: "",
    isPlaying: !1,
    displayPausedAction: !1,
    isHighVersion: (0, e.compareVersion)(u, "2.7.0") > 0
  },
  isOperating: !1,
  attached: function() {
    this.hasAuthMobileNet = Boolean(l.hasAuthMobileNet), this.video = wx.createVideoContext("el-video", this), this.properties.autoPlay && this.validateNetType()
  },
  detached: function() {
    var t = this.data,
      e = t.isPlaying,
      a = t.status;
    if (e && this.calcPlayedDuration(), !/(init)|(error)/g.test(a)) {
      var i = this.properties.pt;
      this.triggerEvent("onUnload", {
        pt: i,
        duration: Math.floor(this.playedDuration / 1e3)
      }, {
        bubbles: !0
      })
    }
  },
  methods: {
    handlePlay: function() {
      var t = this,
        e = this.data || {},
        a = e.isPlaying;
      e.pt, this.isOperating || a || !this.video || (this.isOperating = !0, this.setData({
        isPlaying: !0,
        status: "playing",
        toastTemplate: null
      }, (function() {
        t.triggerEvent("onPlay", {}, {
          bubbles: !0
        }), t.startTimeStamp = (new Date).getTime()
      })), this.video.play && this.video.play(), setTimeout((function() {
        return t.isOperating = !1
      }), 300))
    },
    handlePaused: function() {
      var t = this,
        e = this.data || {},
        a = e.isPlaying,
        i = e.status;
      a && "end" !== i && this.video && (this.setData({
        isPlaying: !1,
        status: "paused",
        toastTemplate: null
      }, (function() {
        t.triggerEvent("onPaused", {}, {
          bubbles: !0
        })
      })), this.video.pause && this.video.pause(), this.calcPlayedDuration())
    },
    toggleVideoStatus: function() {
      this.data.isPlaying ? this.handlePaused && this.handlePaused() : this.validateNetType()
    },
    validateNetType: function(t) {
      var e = this,
        a = t && t.currentTarget && t.currentTarget.dataset && t.currentTarget.dataset.isclick || !1;
      if ((this.hasAuthMobileNet || a) && this.data.isHighVersion) this.handlePlay();
      else try {
        wx.getNetworkType({
          complete: function(t) {
            var a = t.networkType,
              i = void 0 === a ? "wifi" : a;
            if (/wifi/gi.test(i)) {
              var s = e.properties.autoPlaySecond;
              s > 0 ? setTimeout((function() {
                return e.handlePlay()
              }), s) : e.handlePlay()
            } else "none" === i ? e.handleOfflineToast() : e.handleMobileNetToast()
          }
        })
      } catch (t) {}
    },
    handleAuthMobileNet: function() {
      this.hasAuthMobileNet = !0, l.hasAuthMobileNet = !0, this.handlePlay()
    },
    handleEnd: function(t) {
      var e = this;
      if (this.properties.isNeedInfo) {
        s.default.handleImageLoaded.call(this, t, "video"), this.calcPlayedDuration();
        var a = this.data,
          i = a.status,
          n = void 0 === i ? "" : i;
        a.pt, this.setData({
          isPlaying: !1,
          status: "end",
          toastTemplate: "end-toast"
        }, (function() {
          "paused" !== n && e.triggerEvent("onPaused", {}, {
            bubbles: !0
          })
        }))
      }
    },
    handleError: function(t) {
      this.properties.isNeedInfo && (s.default.handleImageError.call(this, t, "video"), this.data.isHighVersion ? this.setData({
        isPlaying: !1,
        status: "error",
        toastTemplate: "error-toast"
      }) : wx.showToast({
        title: "视频出错,请重试",
        icon: "none",
        duration: 2e3
      }), this.startTimeStamp = 0)
    },
    handleOfflineToast: function() {
      var t = this;
      this.properties.isNeedInfo && (this.data.isHighVersion ? this.setData({
        toastTemplate: "offline-toast"
      }) : wx.showModal({
        content: "网络未连接，请检查网络设置",
        showCancel: !0,
        confirmText: "刷新重试",
        cancelText: "取消",
        success: function(e) {
          var a = e.confirm;
          void 0 !== a && a && t.handlePlay()
        }
      }))
    },
    handleMobileNetToast: function() {
      var t = this;
      this.properties.isNeedInfo && (this.data.isHighVersion ? this.setData({
        toastTemplate: "mobile-network-toast"
      }) : this.hasAuthMobileNet || wx.showModal({
        content: "当前网络环境为移动网络，继续播放会消耗流量",
        showCancel: !0,
        confirmText: "继续播放",
        cancelText: "取消播放",
        success: function(e) {
          var a = e.confirm;
          void 0 !== a && a && (t.hasAuthMobileNet = !0, t.handlePlay())
        }
      }))
    },
    calcPlayedDuration: function() {
      var t = (new Date).getTime();
      this.playedDuration = this.playedDuration + t - this.startTimeStamp
    },
    toggleDisplayPausedAction: function() {
      var t = this;
      this.timerId && (clearTimeout(this.timerId), this.timerId = null);
      var e = this.data,
        a = e.isPlaying,
        i = e.displayPausedAction;
      a && this.setData({
        displayPausedAction: !i
      }, (function() {
        return t.data.displayPausedAction ? void(t.timerId = setTimeout((function() {
          t.setData({
            displayPausedAction: !1
          })
        }), 2e3)) : void(t.timerId && (clearTimeout(t.timerId), t.timerId = null))
      }))
    },
    handleFullScreen: function(t) {
      if ("comment_page" === this.data.pt) {
        var e = this.data.status;
        this.isFullscreen = "error" != e && "end" != e
      }
    },
    requestFullScreen: function(t) {
      this.isFullscreen || (this.video.requestFullScreen(), this.handleFullScreen()), this.triggerEvent("onFullScreen", {}, {
        bubbles: !0
      })
    }
  }
});