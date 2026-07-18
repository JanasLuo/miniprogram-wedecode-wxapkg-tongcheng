Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.getBaseInfo = function(t) {
  return new Promise((function(o, a) {
    wx.request({
      url: "https://cvg" + ("Prod" == e ? "" : ".t") + ".17usoft.com/activity/equityPage/detail",
      method: "POST",
      data: {
        actId: "db9c0011ad7299a96b9eb2202782f3a8",
        pid: "501",
        refId: t.refId || "1000",
        logId: t.logId,
        displayVersion: "0",
        unionId: t.unionId,
        brand: t.brand,
        model: t.model,
        platform: t.platform,
        network: t.network,
        channel: t.channel,
        pop: t.pop
      },
      dataType: "json",
      responseType: "text",
      success: function(e) {
        var t = e.data ? e.data.data : "";
        t ? o(t) : a("未找到数据")
      },
      fail: function(e) {
        a(e)
      }
    })
  }))
};
var e = "Prod";