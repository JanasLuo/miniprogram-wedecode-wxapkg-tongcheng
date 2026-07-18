Component({
  behaviors: [],
  properties: {
    type: {
      type: String,
      value: "A",
      observer: function(t) {
        this.setData({
          popType: t
        })
      }
    },
    bgclose: {
      type: String,
      value: "false",
      observer: function(t) {
        this.setData({
          bgClose: "true" == t.toLowerCase()
        })
      }
    },
    custom: {
      type: String,
      value: "false",
      observer: function(t) {
        this.setData({
          customs: "true" == t.toLowerCase()
        })
      }
    },
    zIndex: String
  },
  data: {
    isIphoneX: !1,
    scrollTop: 0,
    showMask: !1,
    popType: "A",
    customs: !1,
    bgClose: !1,
    top: ""
  },
  methods: {
    noAction: function() {},
    getCustomNavBar: function() {
      if (!this._hasGet) {
        this._hasGet = !0;
        var t = getApp(),
          s = wx.getSystemInfoSync() || {};
        s.screenHeight == s.windowHeight && t.globalData && t.globalData.totalNavHeightNew && (this.customNavBarHeight = t.globalData.totalNavHeightNew)
      }
    },
    show: function() {
      this.data.showMask || (this.getCustomNavBar(), this.setData({
        top: this.customNavBarHeight ? "top: " + this.customNavBarHeight + "px;" : "",
        scrollTop: 0,
        showMask: !0
      }))
    },
    hide: function() {
      this.data.showMask && (this.triggerEvent("action"), this.setData({
        showMask: !1
      }))
    }
  }
});