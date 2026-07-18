var t = 0;
module.exports = {
  getLocationStatus: function() {
    return t
  },
  setLocationStatus: function(o) {
    void 0 === o && (o = 0), 0 > o && o > 2 || (t = +o)
  },
  emitLocationEvent: function(t) {
    void 0 === t && (t = 0);
    for (var o = [], n = 1; n < arguments.length; n++) o[n - 1] = arguments[n];
    var e;
    if (!(0 > t && t > 6)) {
      var i = ["getLocationInfoEnd", "inGetLocation", "getLocationSuccess", "getLocationFailed", "inGetPoi", "getPoiSuccess", "getPoiFailed"][t];
      return (e = wx.tn.getShadowInstance()).$emit.apply(e, [i].concat(o))
    }
  }
};