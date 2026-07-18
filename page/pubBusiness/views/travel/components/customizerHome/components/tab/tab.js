var t = require("../../../../../../util/wrapConfig");
Component((0, t.wrapComponentConfig)({
  properties: {
    isFixed: {
      type: Boolean,
      value: !1
    },
    activeTab: {
      type: Number,
      value: 0,
      observer: function(t) {
        this.setData({
          currentTab: t
        }), this.calculateActiveLeft()
      }
    }
  },
  data: {
    screenWidth: wx.getWindowInfo().screenWidth,
    activeLeft: 10
  },
  methods: {
    changeTab: function(t) {
      var e = parseInt(t.currentTarget.dataset.index);
      this.setData({
        activeTab: e
      }), this.triggerEvent("changeTab", {
        activeTab: e
      })
    },
    calculateActiveLeft: function() {
      var t, e = this.data,
        a = e.activeTab,
        i = e.screenWidth;
      t = a ? 1 === a ? .56 * i / 2 : i - .44 * i - .026666 * i : .026666 * i, this.setData({
        activeLeft: t
      })
    }
  }
}));