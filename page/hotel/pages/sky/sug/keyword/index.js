var t = function(t) {
  function n() {
    var n = t.call(this) || this;
    return n.business = "hotel", n
  }
  return function() {
    wx.tn.tsCommon.__extends.apply("", arguments)
  }(n, t), n.prototype.onLoad = function(t) {
    this.$router.replace({
      name: "hotel-sky-sugs",
      query: t
    })
  }, n
}(wx.tn.BasePage);
wx.tn.Component(new t);