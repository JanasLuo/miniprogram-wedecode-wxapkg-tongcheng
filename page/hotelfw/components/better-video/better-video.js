var t = function(t) {
  function e() {
    var e = t.call(this) || this;
    return e.business = "hotel", e.properties = {
      src: String,
      previewSrc: String,
      poster: String,
      posterMode: String,
      controls: Boolean,
      autoplay: Boolean,
      onlyVideoMetadata: Boolean,
      autoplayControl: {
        type: Boolean,
        value: !1,
        observer: function(t) {
          t ? this.tapPlayHandle() : this.tapPauseHandle()
        }
      },
      loop: Boolean,
      muted: Boolean,
      direction: Boolean,
      showProgress: Boolean,
      showFullscreenBtn: Boolean,
      showPlayBtn: Boolean,
      showCenterPlayBtn: Boolean,
      playBtnPosition: Boolean,
      enableProgressGesture: Boolean,
      objectFit: String,
      showMuteBtn: Boolean,
      enablePlayGesture: Boolean,
      autoPauseIfNavigate: Boolean,
      autoPauseIfOpenNative: Boolean,
      vslideGesture: Boolean,
      vslideGestureInFullscreen: Boolean,
      showBottomProgress: Boolean,
      enableAutoRotation: Boolean,
      delayPoster: Boolean
    }, e.data = {
      playing: !1,
      controlsShowState: !1,
      status: "init",
      isDelayPoster: !1
    }, e
  }
  return function() {
    wx.tn.tsCommon.__extends.apply("", arguments)
  }(e, t), e.prototype.attached = function() {
    this.supportVideo = !0, "devtools" === (this.systemInfo || {}).platform && "skyline" === this.renderer && (this.supportVideo = !1), this.setData({
      supportVideo: this.supportVideo
    }), this.supportVideo && this.data.autoplay && this.getVideoContext()
  }, e.prototype.getVideoContext = function() {
    var t = this;
    return this.video ? Promise.resolve(this.video) : new Promise((function(e) {
      t.createSelectorQuery().select(".video").context((function(o) {
        return o && o.context ? (t.video = o.context, void e(o.context)) : e()
      })).exec()
    }))
  }, e.prototype.initVideoContext = function(t) {
    var e = this;
    this.supportVideo && this.setData({
      rendererVideo: !0
    }, (function() {
      e.getVideoContext().then((function(o) {
        o && (t || e.videoReady && e.data.autoplayControl) && o.play()
      }))
    }))
  }, e.prototype.onPlayHandle = function(t) {
    var e = this.data,
      o = e.status,
      n = {
        playing: !0,
        hasPlays: !0,
        status: "playing"
      };
    e.delayPoster && "init" === o && (n.isDelayPoster = !0), this.setData(n), this.triggerEventHandle(t)
  }, e.prototype.onPauseHandle = function(t) {
    this.setData({
      playing: !1,
      status: "paused"
    }), this.triggerEventHandle(t)
  }, e.prototype.onEndHandle = function(t) {
    this.setData({
      playing: this.data.loop,
      status: this.data.loop ? "playing" : "end"
    }), this.triggerEventHandle(t)
  }, e.prototype.onControlsToggleHandle = function(t) {
    this.setData({
      controlsShowState: t.detail.show
    }), this.triggerEventHandle(t)
  }, e.prototype.onLoadedmetadataHandle = function(t) {
    this.videoReady = !0, this.data.autoplayControl && this.video && this.video.play(), this.data.onlyVideoMetadata && this.setData({
      onlyVideoMetadata: !1
    }), this.triggerEventHandle(t)
  }, e.prototype.onPosterLoadHandle = function(t) {
    this.triggerEventHandle({
      type: "posterLoad",
      detail: t.detail
    })
  }, e.prototype.tapPauseHandle = function() {
    this.video && this.video.pause()
  }, e.prototype.tapPlayHandle = function() {
    this.video ? this.video.play() : this.initVideoContext(1)
  }, e.prototype.triggerEventHandle = function(t) {
    t.type && this.triggerEvent(t.type, t.detail)
  }, e.prototype.onPosterAnimEnd = function() {
    this.setData({
      isDelayPoster: !1
    })
  }, e
}(wx.tn.BaseComponent);
wx.tn.Component(new t);