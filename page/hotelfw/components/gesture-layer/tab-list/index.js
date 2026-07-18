var t = function(t) {
  function e() {
    var e = t.call(this) || this;
    return e.business = "hotel", e.properties = {
      panels: Array,
      selectedTab: Number,
      translateX: Number,
      tabWidth: Number,
      tabLeft: Number,
      tabScale: {
        value: .7,
        type: Number
      },
      showTabBar: Boolean
    }, e
  }
  return function() {
    wx.tn.tsCommon.__extends.apply("", arguments)
  }(e, t), e.prototype.onClick = function(t) {
    this.triggerEvent("onClick", t)
  }, e.prototype.close = function() {
    this.triggerEvent("onClose")
  }, e
}(wx.tn.BaseComponent);
wx.tn.Component(new t);