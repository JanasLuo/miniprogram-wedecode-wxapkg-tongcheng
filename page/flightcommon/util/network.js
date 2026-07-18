Object.defineProperty(exports, "__esModule", {
  value: !0
});
var t = {
    nt: "",
    nt_wn: 0,
    nt_up: 0,
    nt_dbm: 0,
    nt_dl: 1
  },
  e = !1;
e || (["onNetworkWeakChange", "onNetworkStatusChange"].forEach((function(t, e) {
  wx[t] && wx[t]((function(t) {
    ! function(t, e) {
      if (t) {
        var n = {
          nt: !!t.networkType
        };
        0 == e ? n.nt_wn = t.weakNet ? 1 : 0 : n.nt_dl = t.isConnected ? 1 : 0
      }
    }(t, e)
  }))
})), wx.getNetworkType && wx.getNetworkType({
  success: function(e) {
    t.nt = e.networkType, t.nt_wn = e.weakNet ? 1 : 0, t.nt_up = e.hasSystemProxy ? 1 : 0;
    var n = e.signalStrength;
    t.nt_dbm = n ? 1 * parseFloat(n).toFixed(2) : 0
  }
}), e = !0), exports.getNetWorkInfo = function() {
  return t
};