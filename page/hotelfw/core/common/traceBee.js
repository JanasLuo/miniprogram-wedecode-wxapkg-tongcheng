function e() {
  var e;
  return (e = wx.tn.AsyncModWrap).invokeMethodAsync.apply(e, arguments)
}
module.exports = {
  traceBeeInit: function(t) {
    e("traceBeeInit", t)
  },
  traceBee: function() {
    e("traceBee", this, arguments)
  },
  getTraceBeeData: function() {
    var e = this,
      t = arguments;
    return new Promise((function(a) {
      a(wx.tn.AsyncModWrap.invokeMethod("getTraceBeeData", e, t) || {
        traces: []
      })
    }))
  },
  clearTraceBeeData: function() {
    e("clearTraceBeeData", this)
  }
};