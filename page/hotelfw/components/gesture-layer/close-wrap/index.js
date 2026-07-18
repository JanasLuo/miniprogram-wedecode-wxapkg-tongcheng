var e = function(e) {
  function t() {
    var t = e.call(this) || this;
    return t.business = "hotel", t.relations = {
      "../index": {
        type: "ancestor",
        linked: function(e) {
          this.gestureLayer = e
        }
      }
    }, t
  }
  return function() {
    wx.tn.tsCommon.__extends.apply("", arguments)
  }(t, e), t.prototype.close = function() {
    this.gestureLayer && this.gestureLayer.close && this.gestureLayer.close()
  }, t
}(wx.tn.BaseComponent);
wx.tn.Component(new e);