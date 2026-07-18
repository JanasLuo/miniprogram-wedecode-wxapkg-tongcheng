var e = require("../../../@babel/runtime/helpers/interopRequireDefault").default,
  t = require("../../../@babel/runtime/helpers/regeneratorRuntime"),
  a = require("../../../@babel/runtime/helpers/asyncToGenerator"),
  i = (e(require("../../../util/regenerator-runtime")), e(require("../../../util/uaccont"))),
  n = require("../../../util/common.js"),
  o = new i.default,
  s = require("../../../util/userInfo"),
  c = require("../../../util/util"),
  r = -1,
  l = function(e, t, a, i) {
    n.ev("page/activetemplate/bindnew/index", "2000", a, i, e, t)
  };
Page({
  data: {
    validateMobile: {
      isShow: !1,
      cansubmit: !1,
      cangetCode: !1,
      mobile: "",
      code: "",
      waitingCode: 0,
      getCodeText: "获取验证码",
      iscounting: !1,
      mobileFromAuth: ""
    },
    agree: !1
  },
  loadOption: {
    successAction: "navigateBack",
    link: "",
    backnum: 1
  },
  agreeClick: function() {
    this.setData({
      agree: !this.data.agree
    }), l("微信同程入口-组件-小程序", "绑定手机号组件", "勾选协议", this.data.agree ? "同意" : "取消")
  },
  getLastPageName: function() {
    var e = getCurrentPages();
    return (e[e.length - 2] || {}).route || ""
  },
  onLoad: function(e) {
    "jiebang" == e.from && this.setData({
      from: "jiebang"
    });
    var t = e.bindoption || "",
      a = JSON.parse(decodeURIComponent(t) || "{}");
    this.loadOption.successAction = a.successAction || "navigateBack", this.loadOption.link = a.link, this.loadOption.backnum = a.backnum;
    try {
      l("微信同程入口-组件-小程序", "绑定手机号组件", "唤起页面", "^显示^来源:".concat(this.getLastPageName(), "^")), n.page("page/activetemplate/bindnew/index")
    } catch (e) {}
  },
  ongetusermobile: function(e) {
    (e.detail.errMsg || "").indexOf("user deny") >= 0 ? (console.log("user deny"), l("微信同程入口-组件-小程序", "绑定手机号组件", "唤起页面", "^点击^按钮:微信手机号登录^操作:拒绝^来源:".concat(this.getLastPageName(), "^"))) : this.gotoBind(e)
  },
  reportAuthorization: function() {
    wx.setStorage({
      key: "tongcheng.isNewVisitor",
      data: !1
    }), getApp().globalData.PrivacyInfo = {
      agree: !0
    }, s.getUnionid((function(e, t) {
      c.requestData({
        url: "https://wx.17u.cn/platformpubapi/userPrivacy/getPrivacy",
        method: "post",
        header: {
          "Content-Type": "application/json",
          sectoken: getApp().globalData.TCsectoken
        },
        data: {
          unionId: e,
          openId: t,
          agree: 1
        }
      })
    }))
  },
  gotoBind: function(e) {
    var i = this;
    return a(t().mark((function a() {
      var n;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return t.next = 2, o.bindWidthAuth(e);
          case 2:
            (n = t.sent).success ? (i.handleBindSuccess(), l("微信同程入口-组件-小程序", "绑定手机号组件", "唤起页面", "^点击^按钮:微信手机号登录^操作:允许^状态:成功^来源:".concat(i.getLastPageName(), "^"))) : (i.handleBindErr(n, n.mobile), l("微信同程入口-组件-小程序", "绑定手机号组件", "唤起页面", "^点击^按钮:微信手机号登录^操作:允许^状态:失败^来源:".concat(i.getLastPageName(), "^")));
          case 4:
          case "end":
            return t.stop()
        }
      }), a)
    })))()
  },
  handleBindErr: function(e, t) {
    "3004" == e.code && wx.setStorageSync("bindunreal", !0), (e.message || "").indexOf("已与其他微信号绑定") > -1 ? wx.navigateTo({
      url: "/page/activetemplate/bindnew/hasbindfail?mobile=" + (t || this.data.validateMobile.mobile)
    }) : "您的微信账号已绑定过" == e.message ? this.showOnlineService(e.message) : wx.showToast({
      title: e.message || "登录失败，请稍后重试",
      icon: "none"
    })
  },
  showOnlineService: function(e) {
    n.alert(e)
  },
  handleBindSuccess: function() {
    this.reportAuthorization(), "navigateback" === this.loadOption.successAction.toLowerCase() ? wx.navigateBack({
      delta: this.loadOption.backnum || 1
    }) : wx[this.loadOption.successAction]({
      url: this.loadOption.link
    })
  },
  wxLogin: function() {
    this.data.agree || wx.showToast({
      title: "请先勾选同意后再登录",
      icon: "none"
    })
  },
  loginwithmobile: function() {
    if (this.data.agree) {
      var e = this.data.validateMobile;
      e.isShow = !0, this.setData({
        validateMobile: e
      })
    } else wx.showToast({
      title: "请先勾选同意后再登录",
      icon: "none"
    })
  },
  hideLoginwithmobile: function() {
    var e = this.data.validateMobile;
    e.isShow = !1, this.setData({
      validateMobile: e
    })
  },
  mobileInput: function(e) {
    var t = this,
      a = this.data.validateMobile;
    a.mobile = e.detail.value, this.setData({
      validateMobile: a
    }, (function() {
      t.checkCanGetCode() ? a.cangetCode = !0 : a.cangetCode = !1, t.setData({
        validateMobile: a
      })
    }))
  },
  codeInput: function(e) {
    var t = this,
      a = this.data.validateMobile;
    a.code = e.detail.value, this.setData({
      validateMobile: a
    }, (function() {
      t.checkCansubmit() ? a.cansubmit = !0 : a.cansubmit = !1, t.setData({
        validateMobile: a
      })
    }))
  },
  checkCansubmit: function() {
    return this.checkCanGetCode() && this.data.validateMobile && this.data.validateMobile.code && this.data.validateMobile.code.length >= 4
  },
  checkCanGetCode: function() {
    return this.data.validateMobile && this.data.validateMobile.mobile && this.data.validateMobile.mobile.length >= 11
  },
  getvalidateCode: function() {
    var e = this;
    return a(t().mark((function a() {
      var i;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (!e.data.validateMobile.iscounting && e.checkCanGetCode()) {
              t.next = 2;
              break
            }
            return t.abrupt("return");
          case 2:
            return t.next = 4, o.sendCode(e.data.validateMobile.mobile);
          case 4:
            (i = t.sent).success ? e.sendCodeSuccess() : wx.showToast({
              title: i.message || "验证码发送失败，请稍后再试",
              icon: "none"
            });
          case 6:
          case "end":
            return t.stop()
        }
      }), a)
    })))()
  },
  sendCodeSuccess: function() {
    var e = this;
    console.log("sendCodeSuccess");
    var t = 30,
      a = function() {
        var a = "重新获取(".concat(t, ")"),
          i = e.data.validateMobile;
        i.getCodeText = a, i.iscounting = !0, e.setData({
          validateMobile: i
        })
      };
    a(), r = setInterval((function() {
      --t > 0 ? a() : (clearInterval(r), function() {
        var t = e.data.validateMobile;
        t.getCodeText = "获取验证码", t.iscounting = !1, e.setData({
          validateMobile: t
        })
      }())
    }), 1e3)
  },
  gologin: function() {
    var e = this;
    return a(t().mark((function a() {
      var i;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (e.checkCansubmit()) {
              t.next = 2;
              break
            }
            return t.abrupt("return");
          case 2:
            return t.next = 4, o.doBind(e.data.validateMobile.mobile, e.data.validateMobile.code);
          case 4:
            (i = t.sent).success ? (e.handleBindSuccess(), l("微信同程入口-组件-小程序", "绑定手机号组件", "唤起页面", "^点击^按钮:短信验证登录^状态:成功^来源:".concat(e.getLastPageName(), "^"))) : (e.handleBindErr(i), l("微信同程入口-组件-小程序", "绑定手机号组件", "唤起页面", "^点击^按钮:短信验证登录^状态:失败^来源:".concat(e.getLastPageName(), "^")));
          case 6:
          case "end":
            return t.stop()
        }
      }), a)
    })))()
  },
  gotoprotocal: function(e) {
    var t = e.target.dataset.from;
    if (t) {
      var a = ["https://wx.17u.cn/pub/page/about#page_2_1", "https://m.elongstatic.com/privacy/policy/202208241157G1epO/privacy-main.html", "https://m.elongstatic.com/privacy/policy/202208241157G1epO/children-privacy.html", "https://m.elongstatic.com/privacy/policy/202208241157G1epO/personal_info_share.html"][t - 1];
      a && wx.navigateTo({
        url: "/page/home/webview/webview?src=".concat(encodeURIComponent(a))
      })
    } else this.agreeClick()
  }
});