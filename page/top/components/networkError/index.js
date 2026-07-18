var t, e = require("../../utils/navigation"),
  a = (t = e) && t.__esModule ? t : {
    default: t
  },
  i = require("../../utils/proxy").$Component,
  s = require("../../utils/enum").ApiRequestStatus,
  r = getApp();
i({
  externalClasses: ["custom-class"],
  properties: {
    navBarHeight: {
      type: Number,
      default: 0
    },
    statusBarHeight: {
      type: Number,
      default: 0
    },
    requestStatus: {
      type: Number,
      default: s.DEFAULT
    },
    inner: {
      type: Boolean,
      default: !1
    },
    tip: {
      type: String,
      default: ""
    },
    pageType: {
      type: String,
      default: ""
    }
  },
  data: {
    ApiRequestStatus: s,
    defaultStatusBarHeight: 0,
    defaultNavBarHeight: 0
  },
  attached: function() {
    if (!(this.properties.inner || this.properties.navBarHeight || this.properties.statusBarHeight || this.statusBarHeight || this.windowHeight)) try {
      var t = wx.getSystemInfoSync();
      this.statusBarHeight = t.statusBarHeight, this.navBarHeight = r.globalData.totalNavHeightNew - r.globalData.statusBarHeightNew, this.setData({
        defaultStatusBarHeight: this.statusBarHeight,
        defaultNavBarHeight: this.navBarHeight
      })
    } catch (t) {}
  },
  methods: {
    handleBack: function() {
      a.default.back({
        delta: 1
      })
    },
    handleRefresh: function() {
      this.triggerEvent("refresh")
    }
  }
});