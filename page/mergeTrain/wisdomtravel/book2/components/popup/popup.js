Component({
  properties: {
    isShow: {
      type: Boolean,
      default: !1
    },
    custom: Boolean
  },
  data: {
    customNavBarHeight: 0,
    hasBangs: !1
  },
  ready: function() {
    this.data.custom ? this.getCustomNavBar() : this.judgeHasBangs()
  },
  methods: {
    showPopMasker: function() {
      this.setData({
        isShow: !0
      })
    },
    cancel: function() {
      this.setData({
        isShow: !1
      })
    },
    judgeHasBangs: function() {
      wx.getSystemInfoSync().statusBarHeight > 40 && this.setData({
        hasBangs: !0
      })
    },
    _getSystemInfo: function() {
      var t = {};
      try {
        t = wx.getSystemInfoSync() || {}
      } catch (t) {}
      return t
    },
    getCustomNavBar: function() {
      var t = getApp() || {},
        a = this._getSystemInfo();
      a.screenHeight == a.windowHeight && t.globalData && t.globalData.totalNavHeightNew && this.setData({
        customNavBarHeight: t.globalData.totalNavHeightNew
      })
    }
  }
});