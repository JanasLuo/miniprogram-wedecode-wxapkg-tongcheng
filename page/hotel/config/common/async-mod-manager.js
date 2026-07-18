module.exports = {
  initAsyncModules: function() {
    var t = "/page/hotel",
      o = t + "/pages/sky";
    wx.tn.AsyncModWrap.addModules([o + "/list/config/baseData.js", o + "/commonlist/behaviors/index.js", o + "/detail/utils/preload-kit.js", o + "/sug/common/utils/constant.js", t + "/pages/common/constant.js", t + "/asyncmod/hooks/index.js", o + "/sugs/common/utils/constant.js", o + "/listmapv2/utils/preload-kit.js"]), setTimeout((function() {
      var t = "https://m.elongstatic.com/hotel/h5/wechat-xcx",
        o = [t + "/20180913zhllx/iconfont/iconfont6.ttf?t=20181010", t + "/20260623/iconfont/iconfont3.ttf?v=1.0.1", t + "/font/TongChengCurrency-Bold.ttf"];
      wx.preloadAssets && wx.preloadAssets({
        data: o.map((function(t) {
          return {
            type: "font",
            src: t
          }
        }))
      })
    }), 500)
  }
};