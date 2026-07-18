var t, e = require("../../../util/regenerator-runtime"),
  a = ((t = e) && t.__esModule, require("../../../util/common")),
  o = require("../../../util/userInfo"),
  i = require("../../../util/util"),
  r = void 0,
  n = new Set,
  s = new Set,
  l = void 0;
wx.onNeedPrivacyAuthorization && wx.tcCommon.getPrivacyAuthorization().then((function() {
  var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
  if (!t.agree) {
    var e = function(e) {
      console.log(t, "onNeedPrivacyAuthorization");
      var a = getCurrentPages() || [];
      if (a.length) {
        var o = a[a.length - 1] || "";
        if (!(o && o.selectComponent && o.selectComponent("#__PrivacyAuthorization"))) return l || wx.navigateTo({
          url: "/page/home/subPackages/pub/author/author"
        }), n.add(e), void e
      }
      "function" == typeof r && r(e)
    };
    wx.onNeedPrivacyAuthorization(e), getApp().appGlobalEvent.on("PrivacyAuthorization", e)
  }
})).catch((function(t) {}));
var c = function(t) {
    s.forEach((function(e) {
      t !== e && e()
    }))
  },
  u = [{
    txt: "我們非常重視您的個人信息和私隱保護，我們將按照法律法規要求，採取嚴格的安全保護措施，保護您的個人私隱信息。為了向您提供更好的旅行服務，在使用我們產品前，請您仔細閱讀完整版"
  }, {
    txt: "《服務協議》",
    url: "1",
    class: "blue"
  }, {
    txt: "《個人信息與第三方共享清單》",
    url: "4",
    class: "blue"
  }, {
    txt: "《隱私政策》",
    url: "2",
    class: "blue"
  }, {
    txt: "《同程旅行小程序隱私保護指引》",
    url: "5",
    class: "blue"
  }, {
    txt: "及"
  }, {
    txt: "《兒童隱私政策》",
    url: "3",
    class: "blue"
  }, {
    txt: "的所有條款，點擊可查看詳情。"
  }],
  p = [{
    txt: "We highly value your personal information protection and privacy. In accordance with legal requirements, we adopt stringent measures to protect your personal privacy information. In order to provide you with better travel services, before using our products, please carefully read through the full versions of our ".split(" "),
    class: "break"
  }, {
    txt: '"Service Agreement"'.split(" "),
    url: "1",
    class: "blue"
  }, {
    txt: ","
  }, {
    txt: '"Privacy Policy"'.split(" "),
    url: "2",
    class: "blue"
  }, {
    txt: ","
  }, {
    txt: '"Personal Information and Third-Party Sharing List"'.split(" "),
    url: "4",
    class: "blue"
  }, {
    txt: ","
  }, {
    txt: '"Tongcheng Travel Mini Program Privacy Protection Guidelines"'.split(" "),
    url: "5",
    class: "blue"
  }, {
    txt: ", as well as the".split(" "),
    class: "nowrap"
  }, {
    txt: '"Children\'s Privacy Policy"'.split(" "),
    url: "3",
    class: "blue"
  }, {
    txt: ". All terms can be viewed in detail.by clicking the links.".split(" ")
  }];
Component({
  properties: {
    showP: {
      type: Boolean,
      value: !1
    },
    isWeb: {
      type: Boolean,
      value: !1
    },
    fixed: {
      type: Boolean,
      value: !1
    }
  },
  options: {
    virtualHost: !0
  },
  data: {
    show: !1,
    showCont: !1,
    list: [{
      txt: "我们非常重视您的个人信息和隐私保护，我们将按照法律法规要求，采取严格的安全保护措施，保护您的个人隐私信息。为了向您提供更好的旅行服务，在使用我们产品前，请您仔细阅读完整版"
    }, {
      txt: "《服务协议》",
      url: "1",
      class: "blue"
    }, {
      txt: "《个人信息与第三方共享清单》",
      url: "4",
      class: "blue"
    }, {
      txt: "《隐私政策》",
      url: "2",
      class: "blue"
    }, {
      txt: "《同程旅行小程序隐私保护指引》",
      url: "5",
      class: "blue"
    }, {
      txt: "及"
    }, {
      txt: "《儿童隐私政策》",
      url: "3",
      class: "blue"
    }, {
      txt: "的所有条款，点击可查看详情。"
    }],
    btn1: "同意并继续使用",
    btn2: "不同意",
    title: "感谢您使用同程旅行！",
    lang: 1,
    showFull: !1
  },
  lifetimes: {
    attached: function() {
      var t = this;
      if (this.data.isWeb) {
        var e = getApp().globalData.lang;
        2 == e ? this.setData({
          list: u,
          title: "感謝您使用同程旅行！",
          btn1: "同意並繼續使用",
          btn2: "不同意",
          lang: 2
        }) : 3 == e && this.setData({
          list: p,
          title: "Thank you for using Tongcheng Travel!",
          btn1: "Agree and continue to use",
          btn2: "Reject",
          lang: 3
        })
      }
      try {
        var a = !1;
        if ("1037" == getApp().globalData.scene) {
          var o = getCurrentPages() || [];
          if ("page/mergeTrain/preload/list/list" == (o[o.length - 1] || {}).route) "embedded" == (wx.getApiCategory && wx.getApiCategory()) && (a = !0)
        }
        this.setData({
          skyline: "skyline" === this.renderer,
          showFull: a
        })
      } catch (t) {}
      var i = function() {
        t.disPopUp()
      };
      r = function(e) {
        n.add(e), t.showDialog(), c(i)
      }, this.data.showP && this.showDialog(), s.add(i), this.closePopUp = i
    },
    detached: function() {
      this.data.show && this.cb && this.cb({
        agree: !1
      }), s.delete(this.closePopUp)
    }
  },
  pageLifetimes: {
    show: function() {
      var t = this;
      r = function(e) {
        n.add(e), t.showDialog(), c(t.closePopUp)
      }, s.add(this.closePopUp)
    }
  },
  methods: {
    showDialog: function() {
      var t = this;
      if (!this.data.show) {
        this.setData({
          show: !0
        }), wx.nextTick((function() {
          t.setData({
            showCont: !0
          })
        })), getApp().globalData.privacyAuthorNumber++;
        var e = getCurrentPages() || [],
          o = (e[e.length - 1] || {}).route || "page/compontent";
        (0, a.ev)(o, 2e3, "隐私政策弹窗", "^曝光^站点:" + ["", "中文", "繁文", "英文"][this.data.lang] + "^次数：" + getApp().globalData.privacyAuthorNumber + "^", "微信同程入口-首页-小程序", "公共"), this.triggerEvent("show")
      }
    },
    allow: function() {
      this.disPopUp();
      getApp().globalData.PrivacyInfo = {
        agree: !0
      }, n.forEach((function(t) {
        t({
          event: "agree",
          buttonId: "agree-btn"
        })
      })), l = !1, n.clear(), this.triggerEvent("agree"), this.reportAuthorization();
      var t = getCurrentPages() || [],
        e = (t[t.length - 1] || {}).route || "page/compontent";
      (0, a.ev)(e, 2e3, "隐私政策弹窗", "^点击^按钮:同意^" + ["", "中文", "繁文", "英文"][this.data.lang] + "^次数：" + getApp().globalData.privacyAuthorNumber + "^", "微信同程入口-首页-小程序", "公共")
    },
    reportAuthorization: function() {
      o.getUnionid((function(t, e) {
        i.requestData({
          url: "https://wx.17u.cn/platformpubapi/userPrivacy/getPrivacy",
          method: "post",
          header: {
            "Content-Type": "application/json",
            sectoken: getApp().globalData.TCsectoken
          },
          data: {
            unionId: t,
            openId: e,
            agree: 1
          }
        })
      }))
    },
    refuse: function() {
      this.disPopUp(), n.forEach((function(t) {
        t({
          event: "disagree"
        })
      })), l = !1, n.clear(), this.triggerEvent("disagree");
      var t = getCurrentPages() || [],
        e = (t[t.length - 1] || {}).route || "page/compontent";
      (0, a.ev)(e, 2e3, "隐私政策弹窗", "^点击^按钮:不同意^" + ["", "中文", "繁文", "英文"][this.data.lang] + "^次数：" + getApp().globalData.privacyAuthorNumber + "^", "微信同程入口-首页-小程序", "公共")
    },
    disPopUp: function() {
      var t = this;
      !0 === this.data.show && (this.setData({
        showCont: !1
      }), wx.nextTick((function() {
        setTimeout((function() {
          t.setData({
            show: !1
          })
        }), 300)
      })))
    },
    openUrl: function(t) {
      var e = t.target.dataset.from;
      if (e) {
        if (5 == e) return void(wx.openPrivacyContract && wx.openPrivacyContract({
          success: function(t) {
            console.log("openPrivacyContract success")
          },
          fail: function(t) {
            console.error("openPrivacyContract fail", t)
          }
        }));
        var a = ["https://privacy-policy-w.elong.com/privacyApp/link/latest/versionHtml?appkey=9w3SMNjYbGvd&type=5", "https://privacy-policy-w.elong.com/privacyApp/link/latest/versionHtml?appkey=9w3SMNjYbGvd&type=0", "https://privacy-policy-w.elong.com/privacyApp/link/latest/versionHtml?appkey=9w3SMNjYbGvd&type=4", "https://privacy-policy-w.elong.com/privacyApp/link/latest/versionHtml?appkey=9w3SMNjYbGvd&type=2"][e - 1];
        a && wx.navigateTo({
          url: "/page/home/webview/webview?src=" + encodeURIComponent(a)
        })
      }
    },
    a: function() {}
  }
});