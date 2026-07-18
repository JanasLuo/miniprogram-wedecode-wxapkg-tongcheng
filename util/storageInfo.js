module.exports = {
  statisticStorage: function(e) {
    setTimeout((function() {
      wx.getStorageInfo({
        success: function(e) {
          var t = e.currentSize;
          if (t > 8e3 && (5 > parseInt(100 * Math.random()) && wx.batchGetStorage)) {
            var n = {},
              o = Date.now();
            wx.batchGetStorage({
              keyList: e.keys,
              success: function(s) {
                var a = require("./common"),
                  r = e.keys.length,
                  i = 10485760 / r,
                  c = 0;
                s.dataList.forEach((function(t, o) {
                  var s = (JSON.stringify(t) || "").length;
                  c += s, s > i && (n[e.keys[o]] = s)
                })), n._time = Date.now() - o, n._currentSize = t, n._keysLen = r, n._all = c, a.ev("no", 2e3, "storageInfoKeysNew", n, "微信同程入口-首页-小程序", "公共")
              }
            })
          }
        }
      })
    }), 1e3)
  }
};