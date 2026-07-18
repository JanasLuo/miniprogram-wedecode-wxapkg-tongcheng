var n = function(n) {
  function t() {
    var t = n.call(this) || this;
    return t.business = "hotel", t
  }
  return function() {
    wx.tn.tsCommon.__extends.apply("", arguments)
  }(t, n), t
}(wx.tn.BaseComponent);
wx.tn.Component(new n);