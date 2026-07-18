module.exports = {
  getLocation: function(t) {
    var o = this;
    return void 0 === t && (t = {}),
      function() {
        var t = wx.tn.AsyncModWrap,
          o = wx.tn.getShadowInstance(),
          n = o.xlog,
          e = o.$api;
        return t.loadModule("/page/hotel/asyncmod/location/location.js").catch((function(t) {
          return n && n("lib", {
            key: "getLocationModError",
            text_stack: t
          }), e || wx
        }))
      }().then((function(n) {
        return n.getLocation.call(o, t)
      }))
  }
};