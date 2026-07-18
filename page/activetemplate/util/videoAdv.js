var o = require("../../../util/common.js"),
  n = null,
  e = 1 == o.compareVersion(wx.tcUtil.getSystemInfoSync().SDKVersion, "2.6.0") ? "260" : "0",
  t = null;
module.exports = {
  advListen: function(e) {
    var i = e.adUnitId,
      c = e.load,
      r = e.error,
      a = e.closeFull,
      l = e.closeHalf,
      s = e.evObj;
    s = s || {}, wx.createRewardedVideoAd && ((n = wx.createRewardedVideoAd({
      adUnitId: i
    })).onLoad((function() {
      console.log("加载成功"), t = !0, "function" == typeof c && c()
    })), n.onError((function(n) {
      console.log("onError event emit"), t = !1, "function" == typeof r && r(), o.ev(s.pagename || "", "2000", "视频广告弹屏", "报错onError：" + JSON.stringify(n), s.category || "", s.action || "")
    })), n.onClose((function(o) {
      o && o.isEnded || void 0 === o ? (console.log("正常播放结束，下放奖励"), "function" == typeof a && a()) : (console.log("播放中途退出，不发奖励"), "function" == typeof l && l())
    })))
  },
  advPlay: function(i, c) {
    var r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    return e < 260 ? (console.log("基础库过低不支持播放视频"), void wx.showToast({
      title: "版本过低，暂不支持观看",
      mask: !0,
      icon: "none"
    })) : t ? void n.show().then((function() {
      "function" == typeof i && i()
    })).catch((function(e) {
      n.load().then((function() {
        return n.show().then((function() {
          "function" == typeof i && i()
        }))
      })).catch((function(n) {
        t = !1, console.log("视频正在赶来的路上，请稍后再试~"), wx.showToast({
          title: "",
          mask: !0,
          icon: "none"
        }), o.ev(r.pagename || "", "2000", "视频广告弹屏", "报错onShow：" + JSON.stringify(n), r.category || "", r.action || ""), "function" == typeof c && c()
      }))
    })) : (console.log("广告拉取失败"), void wx.showToast({
      title: "视频正在赶来的路上，请稍后再试~",
      mask: !0,
      icon: "none"
    }))
  },
  sdkVersion: e,
  getAdvLoad: function() {
    return t
  }
};