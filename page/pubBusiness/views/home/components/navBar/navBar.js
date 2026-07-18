require("../../../../../../@babel/runtime/helpers/Arrayincludes");
var t = require("../../../../util/tool"),
  e = require("../../../../util/wrapConfig"),
  a = require("../util"),
  i = getApp(),
  n = i.globalData.totalNavHeightNew,
  o = i.globalData.statusBarHeightNew,
  r = n - o,
  l = wx.getMenuButtonBoundingClientRect(),
  s = l.width + (wx.getSystemInfoSync().windowWidth - l.right);
Component((0, e.wrapComponentConfig)({
  properties: {
    fixed: {
      type: Boolean,
      value: !1,
      observer: function(t, e) {
        var a = this;
        t && !e ? (this.setData({
          fixedTop: -1 * n
        }), setTimeout((function() {
          a.setData({
            fixedTop: 0,
            fixedAni: "fixed-ani"
          })
        }), 100)) : this.setData({
          fixedTop: 0,
          fixedAni: ""
        })
      }
    },
    navList: {
      type: Array,
      value: []
    },
    popList: {
      type: Array,
      value: []
    },
    navTheme: {
      type: Object,
      value: {}
    },
    locationCity: {
      type: Object,
      value: {}
    },
    isTabbarPage: {
      type: Boolean,
      value: !1
    },
    unRead: {
      type: Number,
      value: 0
    }
  },
  data: {
    statusBarHeight: o,
    titleHeight: r,
    isShowPop: !1,
    fixedAni: "",
    fixedTop: 0,
    activeBlockLeft: -4,
    activeWidth: 0,
    activeLineLeft: 0,
    navPaddingRight: s
  },
  lifetimes: {
    ready: function() {}
  },
  methods: {
    jump: function(e) {
      var i = e.currentTarget.dataset.index,
        n = this.data.navList[i],
        o = n.url,
        r = n.name,
        l = n.actived;
      (0, a.track)({
        label: "顶部tab切",
        value: {
          tabname: r
        }
      }), l || (0, t.openUrl)(o)
    },
    goBack: function() {
      (0, a.track)({
        label: "返回"
      }), 1 === (getCurrentPages() || []).length ? wx.switchTab({
        url: "/page/home/index/index"
      }) : wx.navigateBack({
        delta: 1
      })
    },
    popSelect: function(e) {
      var i = e.currentTarget.dataset.index,
        n = this.data.popList[i],
        o = n.url;
      if (o) {
        if ("ai" === n.id) {
          var r = this.data.locationCity || {},
            l = r.cname,
            s = r.cid;
          o += (o.includes("?") ? "&" : "?") + "cityid=" + s + "&cityname=" + l
        }(0, a.track)({
          label: n.name
        }), (0, t.openUrl)(o)
      }
      this.closePop()
    },
    handlePop: function() {
      (0, a.track)({
        label: "更多点击"
      });
      var t = this.data,
        e = t.popList,
        i = t.isShowPop;
      if (e.length) {
        var n = !i;
        n && (0, a.track)({
          action: "view",
          label: "更多曝光"
        }), this.setData({
          isShowPop: n
        })
      }
    },
    closePop: function() {
      this.setData({
        isShowPop: !1
      })
    }
  }
}));