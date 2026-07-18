function e(e) {
  var n;
  try {
    if (e.isNewFw) {
      var t = Number(e.getCurrentPage().options.isOutLand);
      (-1 === t || 0 === t || 1 === t || 2 === t) && (n = t)
    }
  } catch (e) {} finally {
    null == n && (n = wx.tn.getShadowInstance().getRegionType() || 0)
  }
  return n
}
exports.__esModule = !0;
var n = "__regionType__";
exports.calcRegionType = e, module.exports = {
  calcRegionType: e,
  setRegionType: function(e) {
    void 0 === e && (e = 0), void 0 !== e && wx.elong_api.setCache(n, e || 0)
  },
  getRegionType: function() {
    return wx.elong_api.getCache(n) || 0
  }
};