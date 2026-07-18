var e = function() {
    return wx.tn.tsCommon.__awaiter.apply("", arguments)
  },
  t = function() {
    return wx.tn.tsCommon.__generator.apply("", arguments)
  };
exports.__esModule = !0, exports.hotConfigMerge = function(n) {
  return e(this, void 0, void 0, (function() {
    var e, o, r, i;
    return t(this, (function(t) {
      switch (t.label) {
        case 0:
          return e = n.url, o = n.isLoadConfig, r = n.isXlog, !wx._hotconfig || r || o ? [3, 2] : [4, Promise.race([wx._hotconfig, wx.elong_utils.sleep(1e3)])];
        case 1:
          t.sent(), t.label = 2;
        case 2:
          return (i = wx.elong_api.getCache("HOT_CONFIG_SERVICE_CONFIG_MERGE") || {})[e] && Object.assign(n, i[e]), [2, n]
      }
    }))
  }))
};