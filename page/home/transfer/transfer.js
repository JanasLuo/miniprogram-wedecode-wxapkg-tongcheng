var e = require("../../../util/util"),
  t = require("../../../util/common"),
  i = require("../index/store/index");
Page({
  data: {},
  homeUrl: "",
  onLoad: function(i) {
    var o = this;
    console.log("transfer", i);
    var a = i.linkid || "",
      n = decodeURIComponent;
    if (i.homeUrl && (this.homeUrl = n(i.homeUrl)), !a) {
      var r = n(i.q || "").split("?")[1];
      (r = wx.tcUtil.QueryToJson(r)) && r.linkid && (a = r.linkid)
    }
    if (a)(0, e.requestData)({
      url: "https://wx.17u.cn/wxinfo/wxUrlLink/get?linkid=" + a,
      complete: function(e) {
        var t = wx.tcUtil.get(e, "data.content.path");
        o.go(t), o.dealoutrefid(t)
      }
    });
    else if (i.guid)(0, e.requestData)({
      url: "https://wx.17u.cn/wxinfo/wxurlscheme/get?guid=" + i.guid,
      success: function(e) {
        var t = e.data || {};
        o.go(t.path), o.dealoutrefid(t.path)
      },
      fail: function(e) {
        o.go()
      }
    }), (0, t.ev)("page/home/transfer/transfer", "2000", "唤起小程序原生中间页\t", "^操作:进入页面^guid:".concat(i.guid, "^"), "微信同程入口-首页-小程序", "公共");
    else if (i.scene)(0, t.bQRCode)(i.scene, (function(e) {
      var t = e.PathJson || {};
      o.homeUrl = t.homeUrl || "", o.go(t.sharetUrl || t.shareUrl)
    }), (function() {
      o.go()
    }));
    else if (i.shareUrl)
      if (i.shareUrl.startsWith("/page/") || i.shareUrl.startsWith("page/")) {
        var s = i.shareUrl;
        1 == i.agentflag || "1" == i.agentflag ? this.goReLaunch(s) : this.go(s)
      } else {
        var l = n(i.shareUrl);
        1 == i.agentflag || "1" == i.agentflag ? this.goReLaunch(l) : this.go(l)
      }
    else if (i.useWebview && i.q) {
      var c = n(i.useWebview || ""),
        h = "/page/home/webview/webview?src=".concat(i.q, "&").concat(c);
      this.go(h)
    } else if (i.historyList) {
      var d = wx.getStorageSync("list-route-".concat(i.historyList)) || {},
        u = d.path,
        g = d.time == wx.tcDate().format();
      this.go(g && u ? u : "/page/home/webview/webview?needwrap=1&src=https%3A%2F%2Fm.17u.cn%2Factivity%2Fsspa%2FweixinPub%2FmyCard%3Foutrefid%3D2000257395%EF%BC%86wxrefid%3D2000257395")
    } else this.go();
    (0, t.page)("page/home/transfer/transfer?" + wx.tcUtil.JsonToQuery(i), 2e3)
  },
  second: !1,
  onShow: function() {
    this.second && wx.reLaunch({
      url: this.homeUrl || "/page/home/index/index"
    }), this.second = !0
  },
  dealoutrefid: function(e) {
    if (e) {
      var t = wx.tcUtil.QueryToJson(e.split("?")[1] || ""),
        i = t.outrefid || t.wxrefid || t.refid || "";
      wx.tcUtil.getApp().appGlobalEvent.emit("outrefid", i)
    }
  },
  onHide: function() {
    this.second = !0
  },
  go: function(e) {
    e ? i.commonVm.navigateTo(e) : wx.switchTab({
      url: "/page/home/index/index"
    })
  },
  goReLaunch: function(e) {
    if (e) {
      var t = (e = i.commonVm.urlAddSlash((e || "").trim())).split("?")[0];
      /^\/page\/home\/(index\/index|mall\/mall|order\/order|myinfonew\/myinfonew|destination\/destination|shadow\/index)/.test(t) || i.commonVm.isH5(e) || /^\/page\/hotel\//i.test(t) ? i.commonVm.navigateTo(e) : wx.redirectTo({
        url: e
      })
    } else wx.switchTab({
      url: "/page/home/index/index"
    })
  }
});