function n(n, t) {
  Object.keys(t).forEach((function(a) {
    wx.elong_utils.set(n, a, t[a])
  }))
}

function t() {
  var n = new Set(a);
  a.clear(), n.forEach((function(n) {
    ! function(n) {
      var t = {};
      n._pendingStates.forEach((function(n) {
        Object.assign(t, n)
      })), n._pendingStates = [];
      var a = n._pendingCallbacks.slice(0);
      n._pendingCallbacks = [], n.setData(t, (function() {
        a.forEach((function(t) {
          return t.call(n)
        }))
      }))
    }(n)
  }))
}
var a = new Set;
module.exports = {
  $setData: function(e, i) {
    this._pendingStates || (this._pendingStates = []), this._pendingCallbacks || (this._pendingCallbacks = []), e && (n(this.data, e), this._pendingStates.push(e)), "function" == typeof i && this._pendingCallbacks.push(i),
      function(n) {
        a.has(n) || (a.add(n), 1 === a.size && wx.nextTick(t))
      }(this)
  },
  syncData: n
};