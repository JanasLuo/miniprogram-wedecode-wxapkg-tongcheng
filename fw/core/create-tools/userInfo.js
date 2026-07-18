var e;

function t(n) {
  return new Proxy(e, {
    get: function(e, r, i) {
      if ("bindCtx" === r) return t;
      var o = e[r];
      return "function" == typeof o ? o.bind(n) : e[r]
    }
  })
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.createUserInfo = function(n) {
  return e || (e = function() {
    var e = wx.tcfw || {},
      n = e.getUserProfile,
      r = e.tcLogin,
      i = e.elLogin,
      o = e.getElSessionToken;
    return {
      bindCtx: t,
      login: r,
      getUnionid: r,
      getUserProfile: n,
      tcLogin: r,
      elLogin: i,
      getElSessionToken: o,
      get user() {
        return wx.tcUtil.getUser()
      }
    }
  }()), e.bindCtx(n)
};