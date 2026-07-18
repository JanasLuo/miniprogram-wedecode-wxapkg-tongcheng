var t = void 0;
module.exports = {
  getNav: function() {
    var e = wx.tn.getShadowInstance(),
      i = e.$utils;
    if (t) return i.cloneJson(t);
    var n = e.$api;
    if (!n) return {};
    var a = e.systemInfo || {},
      o = a.model,
      r = void 0 === o ? "" : o,
      u = a.screenWidth,
      h = r.indexOf("iPad") > -1,
      d = getApp().globalData || {},
      s = d.hideNavBar,
      g = d.totalNavHeightNew,
      v = void 0 === g ? 64 : g,
      c = d.statusBarHeightNew,
      l = void 0 === c ? 26 : c,
      p = 100,
      m = 32,
      f = l,
      w = void 0;
    if (t = {
        showNarbar: !s,
        isShowNavbarTab: !s,
        totalTopHeight: v * (h ? 1.2 : 1),
        iconSize: h ? "21rpx" : "34rpx",
        titleSize: h ? "21rpx" : "36rpx"
      }, n.getMenuButtonBoundingClientRect) {
      var x = {};
      try {
        x = n.getMenuButtonBoundingClientRect()
      } catch (t) {}
      var N = x || {},
        B = N.width,
        b = N.height,
        H = N.right,
        M = N.top;
      p = Math.min(B || 100, h ? 125 : 120), m = Math.min(b || 32, h ? 46 : 34), 40 > b && h && (m = 46), u && H && (w = u - H), f = M || l
    }
    return Object.assign(t, {
      menuWidth: p,
      menuHeight: m,
      menuTop: f,
      menuRight: w,
      isPad: h
    }), i.cloneJson(t)
  },
  noop: function() {}
};