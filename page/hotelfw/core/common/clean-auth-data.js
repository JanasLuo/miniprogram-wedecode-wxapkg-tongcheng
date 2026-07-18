var t = function() {
    return wx.tn.tsCommon.__awaiter.apply("", arguments)
  },
  n = function() {
    return wx.tn.tsCommon.__generator.apply("", arguments)
  };
exports.__esModule = !0, exports.cleanAuthData = function() {
  return t(this, void 0, void 0, (function() {
    return n(this, (function(t) {
      switch (t.label) {
        case 0:
          return t.trys.push([0, 2, , 3]), [4, wx.tn.getShadowInstance().userInfo.cleanAuthData()];
        case 1:
          return t.sent(), [3, 3];
        case 2:
          return [2, {
            error: !0,
            msg: "清理登录态失败：",
            stack: t.sent()
          }];
        case 3:
          return [2, {
            error: !1,
            msg: "清理登录态成功"
          }]
      }
    }))
  }))
};