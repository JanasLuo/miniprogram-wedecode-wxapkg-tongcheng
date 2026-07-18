Component({
  options: {
    virtualHost: !0,
    multipleSlots: !0
  },
  properties: {
    title: {
      type: String,
      value: ""
    },
    background: {
      type: String,
      value: ""
    },
    color: {
      type: String,
      value: ""
    },
    back: {
      type: Boolean,
      value: !0
    },
    loading: {
      type: Boolean,
      value: !1
    },
    delta: {
      type: Number,
      value: 1
    },
    sideWidth: {
      type: Number,
      value: 0
    },
    sideLeftWidth: {
      type: Number,
      value: 0
    },
    statusBar: {
      type: Boolean,
      value: !1
    },
    enlarge: {
      type: Boolean,
      value: !1
    }
  },
  lifetimes: {
    ready: function() {
      var t = getCurrentPages();
      this.setData({
        firstPage: t && 1 == t.length
      })
    }
  },
  attached: function() {
    var t = this,
      e = !!wx.getMenuButtonBoundingClientRect,
      a = wx.getMenuButtonBoundingClientRect ? wx.getMenuButtonBoundingClientRect() : null;
    wx.getSystemInfo({
      success: function(i) {
        var n = !!((i.system || "").toLowerCase().search("ios") + 1),
          s = e ? i.windowWidth - a.left : 0;
        t.setData({
          ios: n,
          sideWidth: t.data.sideWidth || s || 0,
          statusBarHeight: i.statusBarHeight || 0
        })
      }
    })
  },
  methods: {
    back: function() {
      var t = this.data;
      this.data.firstPage ? wx.switchTab({
        url: "/page/home/index/index"
      }) : t.delta && wx.navigateBack({
        delta: t.delta
      }), this.triggerEvent("back", {
        delta: t.delta
      }, {})
    }
  }
});