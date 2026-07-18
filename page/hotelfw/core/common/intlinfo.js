module.exports = {
  getIntlInfo: function() {
    var e = wx.elong_api,
      t = wx.tn.getShadowInstance().systemInfo,
      n = {
        DateTimeFormat: function() {
          try {
            return Intl.DateTimeFormat().resolvedOptions()
          } catch (e) {
            return {}
          }
        }()
      },
      r = -(new Date).getTimezoneOffset() / 60,
      a = e.getCache("serverTimeDiff") || 0,
      o = (t || {}).language;
    return {
      ecmaIntl: n,
      timeZoneOffset: r,
      serverTimeDiff: a,
      language: void 0 === o ? "" : o
    }
  }
};