var t = require("../common/popup");
Component({
  options: {
    multipleSlots: !0
  },
  behaviors: [t.popup],
  data: {
    name: "PP"
  },
  attached: function() {
    var t = wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync();
    this.setData({
      windowWidth: t.windowWidth
    })
  },
  methods: {
    tapAction: function() {
      this.data.overlayClose && this.close("overlay")
    }
  }
});