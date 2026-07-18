var e = getApp(),
  a = require("../../../../util/util");
Page({
  data: {
    canHtml: wx.canIUse && wx.canIUse("web-view"),
    src: "",
    showBack: !1
  },
  onLoad: function(a) {
    var s = decodeURIComponent(a.src || "").replace(/(^\s*)|(\s*$)/g, "");
    1 == a.hideShare && wx.hideShareMenu && wx.hideShareMenu(), 1 == a.showBack && this.setData({
      showBack: !0
    }), /^https:\/\/wx.17u.cn\/blackwhale(\/\?|\?).+/.test(s) && (s += "&miniv=" + e.appVersion);
    var t = encodeURIComponent;
    s = "https://open.weixin.qq.com/connect/oauth2/authorize?appid=wx3827070276e49e30&redirect_uri=https%3a%2f%2fwx.17u.cn%2fwxinfo%2fWxMember%2fRedirectBind%3furl%3d" + t(t(s)) + "%26refid%3d" + e.globalData.wxrefid + "%26hasCode%3dfalse%26wxAppScene%3d" + e.globalData.scene + "%26setMember%3dtrue&response_type=code&scope=snsapi_base&state=123#wechat_redirect", this.setData({
      src: s || ""
    })
  },
  message: function(e) {
    var a = e.detail.data;
    a && a.length > 0 && (this.shareInfo = a.filter((function(e) {
      return e.homeOpt && (getApp().globalData.hometab = e.homeOpt.tab, getApp().globalData.homeOptions = e.homeOpt), e.shareInfo && e.shareInfo.currentPath
    })))
  },
  onShareAppMessage: function(e) {
    var s = this,
      t = this.shareInfo.filter((function(a) {
        return e.webViewUrl.replace("https://", "").split("?")[0].split("#")[0] == (a.shareInfo || {}).currentPath
      }));
    if (t.length) {
      t = t[t.length - 1].shareInfo;
      var n = "/page/pubBusiness/views/webview_black/webview_black?src=" + encodeURIComponent(t.path || e.webViewUrl || s.data.src);
      return (this.data.showBack || t.showBack) && (n = "/page/home/index/index?shareUrl=" + encodeURIComponent("/page/pubBusiness/views/webview_black/webview_black?src=" + encodeURIComponent(t.path || e.webViewUrl || s.data.src))), {
        path: n,
        title: t.title || "",
        imageUrl: t.imageUrl || "",
        success: function(e) {
          t.successObj && t.successObj.url && a.requestData({
            url: t.successObj.url,
            data: t.successObj.data || "",
            header: t.successObj.header || {
              "Content-Type": "application/json"
            },
            method: t.successObj.method || "GET",
            success: function(e) {}
          })
        },
        fail: function(e) {}
      }
    }
    var c = "/page/pubBusiness/views/webview_black/webview_black?src=" + encodeURIComponent(e.webViewUrl || s.data.src);
    return (this.data.showBack || t.showBack) && (c = "/page/home/index/index?shareUrl=" + encodeURIComponent("/page/pubBusiness/views/webview_black/webview_black?src=" + encodeURIComponent(e.webViewUrl || s.data.src))), {
      path: c,
      success: function(e) {},
      fail: function(e) {}
    }
  }
});