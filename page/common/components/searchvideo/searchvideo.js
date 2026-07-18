Component({
  properties: {
    videosrc: {
      type: String,
      value: ""
    },
    imgsrc: {
      type: String,
      value: ""
    },
    videoid: {
      type: Number,
      value: 0
    }
  },
  data: {
    videoReady: !1,
    firstPlay: !0
  },
  lifetimes: {
    attached: function() {}
  },
  methods: {
    handleError: function() {
      this.setData({
        videoReady: !1
      })
    },
    handleReady: function() {
      var e = this;
      this.videoContext = wx.createVideoContext("video-".concat(this.properties.videoid), this);
      var t = wx.getSystemInfoSync();
      this.videoContext && this.createIntersectionObserver().relativeToViewport({
        bottom: -t.windowWidth / 750 * 110,
        top: -t.windowWidth / 750 * 200
      }).observe("#video-".concat(this.properties.videoid), (function(t) {
        t.intersectionRect.height > 0 ? e.triggerEvent("show", {
          id: e.properties.videoid
        }) : (0 == t.intersectionRect.width && e.setData({
          firstPlay: !0,
          videoReady: !1
        }), e.triggerEvent("hide", {
          id: e.properties.videoid
        }), e.pause())
      }))
    },
    handleEnd: function() {
      this.setData({
        videoReady: !1
      }), this.triggerEvent("end", {
        id: this.properties.videoid
      })
    },
    play: function() {
      var e = this;
      this.data.firstPlay ? this.timer = setTimeout((function() {
        e.setData({
          videoReady: !0,
          firstPlay: !1
        }), e.videoContext.play()
      }), 450) : (this.setData({
        videoReady: !0
      }), this.videoContext.play())
    },
    pause: function() {
      clearTimeout(this.timer), this.videoContext.pause()
    }
  }
});