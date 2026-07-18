wx.tcfw.registerPlugin("$hotel.aiPreload", (function(o) {
  return {
    created: function() {
      var o = this.$utils.noop;
      this.$aiPreload = {
        nextStep: o,
        recordClickItem: o,
        recordRoomAction: o,
        recordRpAction: o,
        recordUnfoldClick: o,
        recordRoomUnfoldNotClick: o
      }
    },
    onLoad: function() {
      wx.tn.AsyncModWrap.invokeMethodAsync("initAiPreload", this)
    }
  }
}));