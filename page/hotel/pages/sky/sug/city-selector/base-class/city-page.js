exports.__esModule = !0;
var t = function(t) {
  function e() {
    var e = t.call(this) || this;
    return e.business = "hotel", e
  }
  return function() {
    wx.tn.tsCommon.__extends.apply("", arguments)
  }(e, t), e.prototype.onLoad = function(t) {
    this.$router.replace({
      name: "hotel-sky-sugs",
      query: t
    })
  }, e
}(wx.tn.BasePage);
exports.HotelCitySelector = t;