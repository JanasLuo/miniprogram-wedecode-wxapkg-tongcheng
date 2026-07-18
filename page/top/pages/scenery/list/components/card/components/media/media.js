(0, require("../../../../../../../utils/proxy").$Component)({
  properties: {
    videoUrl: {
      type: null,
      value: ""
    },
    imageUrl: {
      type: null,
      value: ""
    },
    tagText: {
      type: String,
      value: ""
    },
    promotionText: {
      type: String,
      value: ""
    },
    promotionImageUrl: {
      type: String,
      value: ""
    }
  },
  data: {
    playing: !1,
    autoplay: !1
  },
  lifetimes: {
    detached: function() {
      this.data.playing && this.pauseVideo()
    }
  },
  methods: {
    playVideo: function() {
      if (this.properties.videoUrl) {
        var t = wx.createVideoContext("mediaVideo", this);
        t.playbackRate(2), t.play(), this.setData({
          autoplay: !0
        })
      }
    },
    pauseVideo: function() {
      this.properties.videoUrl && (wx.createVideoContext("mediaVideo", this).pause(), this.setData({
        autoplay: !1,
        playing: !1
      }))
    },
    onVideoPlay: function() {
      this.setData({
        playing: !0
      })
    },
    onVideoPause: function() {
      this.setData({
        playing: !1,
        autoplay: !1
      })
    },
    onVideoError: function() {
      this.setData({
        playing: !1
      })
    }
  }
});