function o(o) {
  for (var n = [], t = 1; t < arguments.length; t++) n[t - 1] = arguments[t];
  var e;
  return (e = wx.tn.AsyncModWrap).invokeMethod.apply(e, [o].concat(n)) || Promise.resolve(!0)
}
module.exports = {
  getLocationPermission: function() {
    return o("getLocationPermission", this)
  },
  checkLocationPermission: function(n) {
    return o("checkLocationPermission", this, n)
  }
};