var e = require("common.js");
module.exports = {
  reportPerformance: function() {
    wx.getPerformance && wx.getPerformance().createObserver((function(r) {
      var a = r.getEntries() || [],
        n = parseInt(200 * Math.random()),
        t = wx.tcNowPath;
      a.forEach((function(r, a) {
        "script" == r.entryType ? r.moduleName && 1 == n && e.ev(t, 2e3, "Performance-script", JSON.stringify(r), "小程序公共监控上报", "前端性能统计") : "loadPackage" == r.entryType ? e.ev(t, 2e3, "Performance-loadPackage", JSON.stringify(r), "小程序公共监控上报", "前端性能统计") : "navigation" == r.entryType ? ("appLaunch" == r.name ? e.ev(t, 2e3, "Performance-appLaunch", JSON.stringify(r), "小程序公共监控上报", "前端性能统计") : "route" == r.name && "navigateBack" != r.navigationType && 10 >= n && e.ev(t, 2e3, "Performance-route", JSON.stringify(r), "小程序公共监控上报", "前端性能统计"), "navigateBack" == r.navigationType && (getApp().globalData.pageRenderInfo[r.path] = !0)) : "render" == r.entryType && "firstRender" == r.name && (getApp().globalData.pageRenderInfo[r.path] = !0, 1 === n && e.ev(t, 2e3, "Performance-firstRender", JSON.stringify(r), "小程序公共监控上报", "前端性能统计"))
      })), 1 === n && e.ev(t, 2e3, "Performance", JSON.stringify(a), "小程序公共监控上报", "前端性能统计")
    })).observe({
      entryTypes: ["navigation", "render", "script", "loadPackage"]
    })
  }
};