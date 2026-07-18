var e = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var a = arguments[t];
      for (var o in a) Object.prototype.hasOwnProperty.call(a, o) && (e[o] = a[o])
    }
    return e
  },
  t = require("api.js"),
  a = require("util.js");
module.exports = {
  reportAdInfo: function(o) {
    return new Promise((function(r, n) {
      var l = getApp();
      "1067" == l.globalData.scene || "1045" == l.globalData.scene || "1046" == l.globalData.scene || "1068" == l.globalData.scene || "1084" == l.globalData.scene || "1095" == l.globalData.scene && l.globalData.reportAdInfo ? a.requestData({
        url: t.reportAd,
        method: "POST",
        data: e({
          click_id: l.globalData.reportAdInfo.gdt_vid
        }, o),
        timeout: 5e3,
        complete: function() {
          "function" == typeof r && r()
        }
      }) : "function" == typeof r && r()
    }))
  }
};