var t = getApp();
require("../../../util/common.js"), require("../../../util/util.js");
Page({
  data: {
    requestinfo: [],
    tiptext: "请输入跳转地址",
    urlVal: "",
    homeUrl: "",
    homeUrlText: "请输入小程序首页跳转链接",
    items: [{
      name: "H5链接",
      checked: !0
    }, {
      name: "小程序链接",
      checked: !1
    }],
    versionList: [{
      name: "正式版",
      checked: !0,
      value: "release"
    }, {
      name: "开发版",
      checked: !1,
      value: "develop"
    }, {
      name: "体验版",
      checked: !1,
      value: "trial"
    }],
    version: "release",
    urlKind: "H5链接",
    showIcon: !1,
    miniAppId: "",
    miniAppPage: "",
    showIconHome: !1,
    showBoard: !1
  },
  requestTest: function() {
    for (var t = 0; t < 100; t++) t % 10 == 2 ? this.request(t, 1) : t % 10 == 6 ? this.request(t, 3) : this.request(t, 2)
  },
  request: function(t, e) {},
  onLoad: function(t) {
    if (t.url) {
      var e = decodeURIComponent(t.url);
      1 == (t.type || 1) ? wx.navigateTo({
        url: "/page/home/webview/webview?src=" + encodeURIComponent(e)
      }) : wx.navigateTo({
        url: e
      })
    }
    this.onClipboard()
  },
  radioChange: function(t) {
    this.data.urlKind = t.detail.value
  },
  radioChangeVersion: function(t) {
    this.data.version = t.detail.value
  },
  inputListen: function(t) {
    "" != (this.data.urlVal = t.detail.value) ? this.setData({
      showIcon: !0
    }): this.setData({
      showIcon: !1
    })
  },
  homevalListen: function(t) {
    "" != (this.data.homeUrl = t.detail.value) ? this.setData({
      showIconHome: !0
    }): this.setData({
      showIconHome: !1
    })
  },
  inputAppId: function(t) {
    this.setData({
      miniAppId: t.detail.value
    })
  },
  inputAppPage: function(t) {
    this.setData({
      miniAppPage: t.detail.value
    })
  },
  clearAppId: function(t) {
    this.setData({
      miniAppId: ""
    })
  },
  clearAppPage: function(t) {
    this.setData({
      miniAppPage: ""
    })
  },
  clearAppVersion: function(t) {
    this.setData({
      miniAppVersion: ""
    })
  },
  goNav: function() {
    var t = this.data.urlKind,
      e = this.data.urlVal;
    e ? ("H5链接" == t && (e.indexOf("http") >= 0 ? (e = e.replace(/^(http:\/\/|https:\/\/|\/\/)((\w|=|\?|\.|\/|&|-)+)/g, "https://$2"), console.log(e), wx.navigateTo({
      url: "/page/home/webview/webview?src=" + encodeURIComponent(e)
    })) : wx.showToast({
      title: "请输入域名",
      icon: "none"
    })), "小程序链接" == t && (/^\/page\//gi.test(e) ? wx.navigateTo({
      url: e
    }) : wx.showToast({
      title: "请正确输入链接",
      icon: "none"
    }))) : wx.showToast({
      title: "请输入链接",
      icon: "none"
    })
  },
  goHomeUrl: function() {
    var e = this.data.homeUrl;
    "" == e ? wx.showToast({
      title: "请输入链接",
      icon: "none"
    }) : /^\/page\//gi.test(e) ? (t.globalData.homeOptions = this.getQueryString(e), wx.switchTab({
      url: e
    })) : wx.showToast({
      title: "请正确输入链接",
      icon: "none"
    })
  },
  getQueryString: function(t) {
    var e = new Object;
    if (-1 != t.indexOf("?"))
      for (var a = t.substr(t.indexOf("?") + 1).split("&"), i = 0; i < a.length; i++) e[a[i].split("=")[0]] = decodeURI(a[i].split("=")[1]);
    return e
  },
  goMiniApp: function() {
    var t = this.data.miniAppId,
      e = this.data.miniAppPath,
      a = this.data.version;
    t ? wx.navigateToMiniProgram({
      appId: t,
      path: e,
      envVersion: a
    }) : wx.showToast({
      title: "appid不能为空",
      icon: "none"
    })
  },
  clearUrl: function() {
    this.setData({
      urlVal: "",
      showIcon: !1
    })
  },
  clearHomeUrl: function() {
    this.setData({
      homeUrl: "",
      showIconHome: !1
    })
  },
  clearkey: function() {
    this.setData({
      clearKeys: "",
      showIcon1: !1
    })
  },
  inputKey: function(t) {
    "" != (this.data.clearKeys = t.detail.value) ? this.setData({
      showIcon1: !0
    }): this.setData({
      showIcon1: !1
    })
  },
  clearstorage: function() {
    var t = this;
    this.data.clearKeys ? wx.removeStorage({
      key: this.data.clearKeys,
      success: function(e) {
        wx.showToast({
          title: "清除成功",
          icon: "success"
        }), t.clearkey()
      },
      fail: function(t) {
        wx.showToast({
          title: "清除失败",
          icon: "none"
        })
      }
    }) : wx.showToast({
      title: "请输入要删除的key",
      icon: "none"
    })
  },
  clearall: function() {
    wx.clearStorage({
      success: function() {
        wx.showToast({
          title: "删除成功",
          icon: "success"
        })
      }
    })
  },
  onClipboard: function() {
    var t = this;
    wx.getClipboardData({
      success: function(e) {
        console.log(e.data), e.data && t.setData({
          showBoard: !0,
          boardTxt: e.data
        })
      }
    })
  },
  boardTap: function() {
    this.setData({
      urlVal: this.data.boardTxt,
      showBoard: !1
    })
  }
});