module.exports = {
  validateStatus: function(r, e) {
    var t = wx.elong_utils;
    return !! function(r) {
      return r >= 200 && 300 > r
    }(+r) && (!!t.isArrayBuffer(e) || function(r) {
      var e = wx.elong_utils;
      if (e.isArray(r) || e.isString(r)) return !0;
      if (e.isObject(r)) {
        var t = !0 === r.error,
          i = r.errorCode && 0 != +r.errorCode;
        if (t || i) return !1
      }
      return !0
    }(e))
  }
};