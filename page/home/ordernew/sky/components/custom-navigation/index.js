var e = require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default,
  t = require("../../../commonLibs/utils/utils"),
  n = e(require("../../../commonLibs/utils/track"));
Component({
  options: {
    multipleSlots: !0
  },
  properties: {
    back: {
      type: Boolean,
      value: !0
    },
    search: {
      type: Boolean,
      value: !1
    }
  },
  attached: function() {
    var e = this,
      t = !!wx.getMenuButtonBoundingClientRect,
      n = wx.getMenuButtonBoundingClientRect ? wx.getMenuButtonBoundingClientRect() : null;
    wx.getSystemInfo({
      success: function(o) {
        var a = !1;
        o && o.system && (a = !!(o.system.toLowerCase().search("ios") + 1));
        var s = t ? o.windowWidth - n.left : 0;
        e.setData({
          ios: a,
          sideWidth: s,
          statusBarHeight: o.statusBarHeight
        })
      }
    })
  },
  methods: {
    goSearch: function() {
      (0, t.openUrl)("/page/home/ordernew/sky/pages/search-order/search-order?pathSourceType=1"), (0, n.default)("点击去搜索", "newMy")
    },
    back: function() {
      var e = getCurrentPages();
      console.log(e), 1 === e.length ? wx.switchTab({
        url: "/page/home/index/index"
      }) : wx.navigateBack({
        delta: 1
      })
    }
  }
});