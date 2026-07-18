function e(e) {
  try {
    "page/live/__plugin__/wx2b03c6e691cd7370/pages/live-player-plugin" == e.path ? (0, p.ev)("page/live/__plugin__/wx2b03c6e691cd7370/pages/live-player-plugin", 2e3, "进入", JSON.stringify(e), "小程序直播页面", "直播间", "", "", "", "", "", "", "", !0) : "page/live/__plugin__/wx2b03c6e691cd7370/pages/live-player-plugin" == i.path && (i.leaveType = e.openType, (0, p.ev)("page/live/__plugin__/wx2b03c6e691cd7370/pages/live-player-plugin", 2e3, "离开", JSON.stringify(i), "小程序直播页面", "直播间", "", "", "", "", "", "", "", !0)), i = e
  } catch (e) {}
}
var p = require("./common"),
  i = {};
try {
  var l = !1;
  wx.onAppShow && wx.onAppShow((function(p) {
    l && (l = !1, p.openType = "backApp", e(p))
  })), wx.onAppHide && wx.onAppHide((function(e) {
    "page/live/__plugin__/wx2b03c6e691cd7370/pages/live-player-plugin" == i.path && (l = !0, i.leaveType = "leaveApp", (0, p.ev)("page/live/__plugin__/wx2b03c6e691cd7370/pages/live-player-plugin", 2e3, "离开", JSON.stringify(i), "小程序直播页面", "直播间", "", "", "", "", "", "", "", !0))
  }))
} catch (e) {}
module.exports = {
  reportLive: e
};