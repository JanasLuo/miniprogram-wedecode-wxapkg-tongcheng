exports.__esModule = !0, exports.initAppConfig = function() {
  wx.tcUtil.set(getApp(), "globalData.hotel.config", {
    beforeunload: {
      maxCallNum: {
        page: 30,
        component: 30
      }
    },
    aiLayer: {
      routerAutoClose: !1,
      useAnimate: !0
    }
  })
};