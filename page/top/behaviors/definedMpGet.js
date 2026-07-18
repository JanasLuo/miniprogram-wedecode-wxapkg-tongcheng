module.exports = Behavior({
  lifetimes: {
    created: function() {
      this.mpGet || (this.mpGet = wx.tcUtil.get)
    }
  },
  definitionFilter: function(t) {
    t.mpGet = wx.tcUtil.get
  }
});