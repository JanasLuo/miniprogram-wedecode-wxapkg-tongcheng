function t(t) {
  return !!["page/home/index/index", "page/home/mall/mall", "page/home/mallassist/mallhome/mall", "page/home/mallshop/store/index", "page/home/ordernew/order", "page/home/order/order", "page/home/myinfonew/myinfonew", "page/home/mine/mine", "page/home/my/my"].find((function(e) {
    return e == t
  }))
}
var e = getApp(),
  a = require("../../../util/common.js"),
  o = require("../../../util/pageJson.js"),
  n = 100;
Component({
  pageLifetimes: {
    show: function() {},
    hide: function() {},
    resize: function(t) {}
  },
  options: {
    multipleSlots: !0
  },
  properties: {
    isDarkBtn: {
      type: Boolean,
      value: !0,
      observer: function(t) {}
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
      value: "",
      observer: function(t) {}
    },
    color: {
      type: String,
      value: "",
      observer: function(t) {}
    },
    background: {
      type: String,
      value: "",
      observer: function(t) {}
    },
    customBack: {
      type: Boolean,
      value: !1,
      observer: function(t) {}
    },
    showHome: {
      type: Boolean,
      value: !0,
      observer: function(t) {}
    },
    showBackhomeBtn: {
      type: Boolean,
      value: !1,
      observer: function(t) {}
    },
    customClass: {
      type: Boolean,
      value: !1,
      observer: function(t) {}
    },
    customTitle: {
      type: Boolean,
      value: !1,
      observer: function(t) {}
    },
    isShowBack: {
      type: Boolean,
      value: !1,
      observer: function(t) {}
    },
    transparent: {
      type: Boolean,
      value: !1,
      observer: function(t) {}
    },
    firstShowHome: {
      type: Boolean,
      value: !1,
      observer: function(t) {}
    }
  },
  externalClasses: ["backhome-class"],
  data: {
    totalTopHeight: 0,
    statusBarHeight: 20,
    titleBarHeight: 44,
    firstPage: !1,
    isTabBar: !0,
    showNavBar: !0,
    hasPath: !1,
    showFull: !1
  },
  methods: {
    handleBack: function() {
      if (this.data.customBack) this.triggerEvent("navigateback", 1);
      else {
        var t = getCurrentPages();
        t && t.length > 1 ? wx.navigateBack({
          delta: 1
        }) : wx.reLaunch({
          url: "/page/home/index/index"
        })
      }
    },
    backHome: function() {
      wx.switchTab({
        url: "/page/home/index/index"
      }), a.ev(this.data.path, 2e3, "导航栏", "点击回首页icon", "微信同程入口-首页-小程序", "公共")
    },
    setPageInfo: function(a) {
      var n = getCurrentPages();
      if (n && 0 != n.length) {
        var i = n.findIndex((function(t) {
            return t && t.route == a
          })),
          r = o[a];
        r ? this.setData({
          title: this.data.title || r.t || "同程旅行",
          background: this.data.background || r.b || "#ffffff",
          color: this.data.color || ("b" == r.ts ? "black" : r.ts) || "white",
          showNavBar: !e.globalData.hideNavBar,
          firstPage: 0 === i,
          isTabBar: 0 === i && t(a)
        }) : this.setData({
          showNavBar: !1
        })
      }
    }
  },
  attached: function() {
    if (setTimeout((function() {
        ! function() {
          try {
            if (100 == n && wx.getMenuButtonBoundingClientRect) {
              var t = wx.getMenuButtonBoundingClientRect();
              n = t.width
            }
          } catch (t) {}
        }()
      }), 0), this.data.path) {
      this.data.hasPath = !0;
      var t = this.data.path,
        a = o[t];
      a ? this.setData({
        title: this.data.title || a.t || "同程旅行",
        background: this.data.background || a.b || "#ffffff",
        color: this.data.color || ("b" == a.ts ? "black" : a.ts) || "white",
        showNavBar: !e.globalData.hideNavBar
      }) : this.setData({
        showNavBar: !1
      })
    }
    var i = !1;
    "1037" == e.globalData.scene && ("embedded" == (wx.getApiCategory && wx.getApiCategory()) && (i = !0));
    this.setData({
      isIPhone: e.globalData.isIPhone,
      menuWidth: n,
      totalTopHeight: e.globalData.totalNavHeightNew,
      statusBarHeight: e.globalData.statusBarHeightNew,
      titleBarHeight: e.globalData.totalNavHeightNew - e.globalData.statusBarHeightNew,
      showFull: i
    })
  },
  ready: function() {
    this.data.hasPath && this.setPageInfo(this.data.path), this.triggerEvent("renderover", {})
  }
});