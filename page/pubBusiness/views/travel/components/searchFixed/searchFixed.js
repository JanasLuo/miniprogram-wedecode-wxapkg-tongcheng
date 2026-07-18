var t = require("../../../../util/tool"),
  e = require("../../../../util/track"),
  o = require("../../../../util/wrapConfig"),
  a = getApp(),
  i = wx.getMenuButtonBoundingClientRect(),
  n = "cvg2021_xdj_度假_去旅行频道";
Component((0, o.wrapComponentConfig)({
  properties: {
    hidetabbar: {
      type: Boolean,
      value: !0
    },
    isFixed: {
      type: Boolean,
      value: !1,
      observer: function(t) {
        t && (0, e.track)({
          category: n,
          action: "view",
          label: "吸顶搜索"
        })
      }
    },
    locationType: {
      type: Number,
      value: 1
    },
    locationCity: {
      type: Object,
      value: {}
    }
  },
  data: {
    statusBarHeight: a.globalData.statusBarHeightNew,
    toolbarHeight: a.globalData.totalNavHeightNew,
    menuWidth: i.width,
    menuHeight: i.height
  },
  methods: {
    onGotoDep: function() {
      var t = this.data.locationCity || {},
        e = t.cname,
        o = t.cid;
      wx.navigateTo({
        url: "/page/pubBusiness/views/dep/dep?page=mhome&formCity=" + encodeURIComponent(e) + "&fromCityId=" + o
      })
    },
    onGotoDest: function() {
      (0, e.track)({
        category: n,
        label: "吸顶搜索"
      }), (0, t.openUrl)("/tourism/dest")
    },
    onBack: function() {
      (0, e.track)({
        category: n,
        label: "吸顶返回按钮"
      }), this.triggerEvent("back")
    }
  }
}));