function e(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var r = e(require("../common/js/storage")),
  t = require("../common/js/config"),
  n = e(require("../../../../util/userInfo.js")),
  a = require("./behaviors/hxHotels.js"),
  o = require("../../../mergeTraincommon/script/tUtil"),
  i = require("../../../../util/common");
Page({
  behaviors: [a],
  data: {
    src: "",
    canHtml: wx.canIUse && wx.canIUse("web-view"),
    nickName: ""
  },
  onLoad: function(e) {
    var r = this;
    n.default.getUserInfo1((function(e) {
      r.setData({
        nickName: e.nickName
      })
    }));
    try {
      o.pushEvent("hx-webview", {
        options: e
      })
    } catch (e) {}
    var t = decodeURIComponent(e.src || "");
    if (e.navBg) try {
      var a = JSON.parse(e.navBg);
      wx.setNavigationBarColor({
        frontColor: a.frontColor,
        backgroundColor: a.backgroundColor
      })
    } catch (e) {}
    if (this.showBack = 1 == e.showBack, this.checkHxHotelsUrl(t)) {
      var s = this.getHxHotelsUrl(e, t);
      return wx.setNavigationBarColor({
        frontColor: "#000000",
        backgroundColor: "#ffffff"
      }), void this.setData({
        src: s
      })
    }
    this.setData({
      src: t
    }), i.page(o.getCurrPageUrl() + o.jsonToQueryString(e), 2049, o.getPrevPageUrl(), "", "", "", "", e.refid || "", "", "", "", "", "")
  },
  message: function(e) {
    var t = e.detail.data;
    if (t && t.length) {
      try {
        o.pushEvent("hx-tongcheng-bx-postmsg", {
          data: t
        })
      } catch (e) {}
      t.find((function(e) {
        return e.isNewSelf
      })) ? r.default.set("hxH5Data", t[t.length - 1]) : r.default.set("hxH5Data", t[0]), this.shareInfo = t.filter((function(e) {
        return e.shareInfo && e.shareInfo.currentHref
      }))
    }
  },
  onShareAppMessage: function(e) {
    var r = (this.shareInfo || []).filter((function(r) {
      return e.webViewUrl == (r.shareInfo || {}).currentHref
    }));
    if (r.length) {
      var n = (r = r[r.length - 1].shareInfo).path || e.webViewUrl || this.data.src;
      n = this.showBack || r.showBack ? "/page/home/index/index?shareUrl=" + encodeURIComponent(t.hxMinPath + "/webview/webview?needwrap=1&showBack=1&src=" + encodeURIComponent(n)) : t.hxMinPath + "/webview/webview?needwrap=1&src=" + encodeURIComponent(n), r.isMiniApp && (n = r.path);
      var a = this.data.nickName,
        o = void 0 === a ? "同程旅行" : a;
      return {
        path: n,
        title: r.title.replace(/@nickName/g, o) || "同程旅行",
        imageUrl: r.imageUrl || ""
      }
    }
    var i = e.webViewUrl,
      s = t.hxMinPath + "/webview/webview?needwrap=1&src=" + encodeURIComponent(i);
    return this.showBack && (s = "/page/home/index/index?shareUrl=" + encodeURIComponent("/page/mergeTrain/wisdomtravel/webview/webview?needwrap=1&src=" + encodeURIComponent(i))), {
      path: s
    }
  }
});