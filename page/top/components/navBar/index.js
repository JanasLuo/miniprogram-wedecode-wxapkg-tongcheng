var t, e = require("../../utils/proxy"),
  a = require("../../utils/navigation"),
  i = (t = a) && t.__esModule ? t : {
    default: t
  },
  n = 100,
  r = getApp();
(0, e.$Component)({
  data: {
    firstPage: !1,
    isIPhone: !1,
    menuWidth: 100,
    showHome: !1,
    statusBarHeight: 20,
    navBarHeight: 0
  },
  properties: {
    statusBarHeight: {
      type: Number,
      value: 0
    },
    navBarHeight: {
      type: Number,
      value: 0
    },
    isDarkBtn: {
      type: Boolean,
      value: !1
    },
    path: {
      type: String,
      value: "",
      observer: function(t) {
        this.setPageInfo(t)
      }
    },
    title: {
      type: String,
      value: ""
    },
    customBack: {
      type: Boolean,
      value: !1
    },
    customHome: {
      type: Boolean,
      value: !1
    },
    background: {
      type: String,
      value: "transparent"
    },
    color: {
      type: String,
      value: "#111"
    }
  },
  lifetimes: {
    attached: function() {
      (function() {
        try {
          if (100 == n && wx.getMenuButtonBoundingClientRect) {
            var t = wx.getMenuButtonBoundingClientRect();
            n = t.width
          }
        } catch (t) {}
      })(), this.setData({
        isIPhone: r.globalData.isIPhone,
        menuWidth: n,
        statusBarHeight: r.globalData.statusBarHeightNew,
        navBarHeight: r.globalData.totalNavHeightNew - r.globalData.statusBarHeightNew
      }), this.setPageInfo(this.data.path)
    },
    ready: function() {
      this.triggerEvent("trackBackExposure")
    }
  },
  methods: {
    setPageInfo: function(t) {
      var e = getCurrentPages();
      if (e && 0 != e.length) {
        var a = e.findIndex((function(e) {
          return e && e.route == t
        }));
        this.setData({
          showHome: 1 === e.length,
          firstPage: 0 === a
        })
      }
    },
    handleBack: function() {
      this.triggerEvent("trackBackClick"), this.data.customBack ? this.triggerEvent("navigateBack") : i.default.back({
        delta: 1
      })
    },
    backHome: function() {
      this.triggerEvent("trackHomeClick"), this.data.customHome ? this.triggerEvent("navigateHome") : i.default.switchTab({
        url: "/page/home/index/index"
      })
    }
  }
});