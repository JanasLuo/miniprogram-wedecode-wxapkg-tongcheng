var t = {
  getRealtimeLocationLog: function() {
    return wx.elong_api.getCache("realtimeLocationLog") || ""
  }
};
"startRealtimeLocation,stopRealtimeLocation,clearRealtimeLocationLog,getRealtimeLocationInfo".split(",").forEach((function(o) {
  t[o] = function() {
    return function(t) {
      for (var o = [], e = 1; e < arguments.length; e++) o[e - 1] = arguments[e];
      var n;
      return (n = wx.tn.AsyncModWrap).invokeMethod.apply(n, [t].concat(o))
    }(o, this)
  }
})), module.exports = t;