var t = require("../../../../util/tool"),
  e = require("../../../../util/track"),
  a = require("../../../../util/wrapConfig"),
  i = getApp(),
  r = wx.getMenuButtonBoundingClientRect(),
  n = "cvg2021_xdj_定制_定制师频道页";
Component((0, a.wrapComponentConfig)({
  properties: {
    pageOptions: {
      type: Object,
      value: {}
    }
  },
  data: {
    hidetabbar: !0,
    statusBarHeight: i.globalData.statusBarHeightNew,
    toolbarHeight: i.globalData.totalNavHeightNew,
    menuWidth: r.width,
    menuHeight: r.height,
    queryDest: {},
    destLabel: {},
    isFixed: !1,
    currentTab: 0,
    scrollIntoView: "",
    currentTabName: "目的地"
  },
  lifetimes: {
    ready: function() {
      this.observSticky(), (0, e.track)({
        category: n,
        action: "show",
        label: "页面曝光",
        value: {
          tab: this.data.currentTabName,
          tab_tag: this.data.destLabel.name
        }
      })
    },
    attached: function() {
      var t = this.data.pageOptions.options;
      (0, e.setTrackids)(t, !1)
    }
  },
  methods: {
    onBack: function() {
      var t = getCurrentPages();
      return t && t.length > 1 ? void wx.navigateBack({
        delta: 1
      }) : void wx.reLaunch({
        url: "/page/home/index/index"
      })
    },
    observSticky: function() {
      var t = this;
      wx.createIntersectionObserver(this).relativeToViewport({
        bottom: 10
      }).observe("#sticky-ob", (function(e) {
        t.setData({
          isFixed: e.intersectionRatio <= 0
        })
      }))
    },
    onChangeTab: function(t) {
      var a = t.detail.activeTab;
      this.setData({
        currentTab: a,
        currentTabName: ["目的地", "人群类型", "主题玩法"][a]
      }), (0, e.track)({
        category: n,
        action: "click",
        label: "页面曝光",
        value: {
          tab: this.data.currentTabName,
          tab_tag: this.data.destLabel.name
        }
      })
    },
    changeLabel: function(t) {
      this.setData({
        destLabel: t.detail,
        scrollIntoView: "placeholder"
      })
    },
    onScrollBottom: function() {
      var t = this.selectComponent("#feeds");
      t && t.nextPage()
    },
    goMore: function() {
      var a = this.data,
        i = a.currentTab,
        r = a.pageOptions,
        o = this.data.destLabel,
        s = o.id,
        c = o.name,
        l = r.options || {},
        d = l.refid,
        u = l.qdid,
        b = "";
      if (i) {
        b = "labelId=" + {
          1: "tagList",
          2: "personalityList"
        } [i] + "-" + s + "-" + c
      } else b = "dest=" + c + "&destId=" + s;
      (0, e.track)({
        category: n,
        action: "click",
        label: "查看更多",
        value: {
          tab: this.data.currentTabName,
          tab_tag: this.data.destLabel.name
        }
      }), (0, t.openUrl)("/tourism/customizerList?" + b + "&refid=" + d + "&qdid=" + u)
    }
  }
}));