var t = (0, require("../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../util/userInfo")),
  e = require("./delegate.js"),
  a = "../../../util/",
  n = "page/activetemplate/modmobile/index",
  o = require(a + "util.js"),
  i = require(a + "common.js");
Page({
  data: {
    pageState: 1,
    sourceMobile: "",
    getCodeLock: !1,
    getCodeText: "获取验证码",
    lockNextBtn: !0,
    inputValidateCode: "",
    userInputValidateCode: "",
    newquhao: "86",
    newinputphone: "",
    newinputphonecaninput: !1,
    userinputnewphone: "",
    newcode: "",
    locknewcheck: !0,
    getNewCodeLock: !1,
    getNewCodeText: "获取验证码",
    inputNewValidateCode: "",
    fromWx: !1
  },
  selectquhao: function() {
    var t = this;
    console.log(this.data.newinputphonecaninput), this.data.newinputphonecaninput || ((0, e.clearmbstate)(), (0, e.setmbstate)({
      afterselectquhao: function(e, a) {
        t.setData({
          newquhao: e
        })
      },
      currentquhao: this.data.newquhao
    }), wx.navigateTo({
      url: "/page/activetemplate/modmobile/selectquhao"
    }))
  },
  ongetuserphone: function(t) {
    var e = this;
    console.log(t);
    var a = t.detail.encryptedData,
      o = t.detail.iv,
      c = t.detail.code;
    this.mobileauth(a, o, c, (function(t, a, n, o) {
      if (t) e.setData({
        newquhao: a,
        newinputphone: n,
        newinputphonecaninput: !0,
        userinputnewphone: n,
        pageState: 2,
        fromWx: !0
      });
      else {
        var i = o || "获取手机号失败，请稍后再试";
        wx.showToast({
          title: i,
          icon: "none"
        })
      }
    })), i.ev(n, "2000", "原手机号校验页面", "^操作:修改成微信手机号", "微信同程入口-修改手机号-小程序", "原手机号校验页面")
  },
  gotokefu: function() {
    var t = "https://livechat.ly.com/out/chat?ProductId=55&SourceType=16&PageId=550008&FPage=".concat(encodeURIComponent("/page/activetemplate/modmobile/index"));
    wx.navigateTo({
      url: "/page/home/webview/webview?src=".concat(encodeURIComponent(t))
    }), 1 == this.data.pageState && i.ev(n, "2000", "原手机号校验页面", "^操作:联系客服", "微信同程入口-修改手机号-小程序", "原手机号校验页面"), 2 == this.data.pageState && this.data.newinputphonecaninput && i.ev(n, "2000", "微信手机号校验页面", "^操作:联系客服", "微信同程入口-修改手机号-小程序", "微信手机号校验页面")
  },
  gototousu: function() {
    console.log(11111), wx.navigateTo({
      url: "/page/activetemplate/modmobile/tousu"
    }), 2 == this.data.pageState && this.data.newinputphonecaninput && i.ev(n, "2000", "微信手机号校验页面", "^操作:人工申诉", "微信同程入口-修改手机号-小程序", "微信手机号校验页面")
  },
  onLoad: function(t) {
    var e = this;
    this.getusermobile((function(t, a, n) {
      t ? e.setData({
        sourceMobile: a.indexOf("+") > -1 ? a : "+86 " + a,
        nextMobile: a
      }) : wx.showModal({
        content: "获取已绑定手机号失败，请稍后再试",
        showCancel: !1,
        confirmText: "我知道了",
        success: function() {
          wx.navigateBack()
        }
      })
    }))
  },
  updatemobile: function() {
    var t = this;
    this.data.locknewcheck || ("86" != this.data.newquhao || /^1[3,4,5,6,7,8,9]\d{9}$/.test(this.data.newinputphone) ? (this.setupdatemobile("+" + this.data.newquhao + " " + this.data.newinputphone, this.data.newcode, (function(e, a, n) {
      e ? wx.showModal({
        title: "手机号修改成功",
        content: "手机号修改后，请使用新手机号" + t.data.newinputphone + "登录同程账户",
        showCancel: !1,
        confirmText: "我知道了",
        success: function() {
          wx.navigateBack()
        }
      }) : wx.showModal({
        title: "提示",
        content: a,
        showCancel: !1,
        confirmText: "我知道了",
        success: function() {}
      })
    })), this.data.newinputphonecaninput ? i.ev(n, "2000", "微信手机号校验页面", "^操作:立即验证", "微信同程入口-修改手机号-小程序", "微信手机号校验页面") : i.ev(n, "2000", "新手机号校验页面", "^操作:立即验证", "微信同程入口-修改手机号-小程序", "新手机号校验页面")) : wx.showToast({
      title: "请输入正确的手机号",
      icon: "none"
    }))
  },
  getnewcode: function() {
    var t = this;
    this.data.getNewCodeLock || ("86" != this.data.newquhao || /^1[3,4,5,6,7,8,9]\d{9}$/.test(this.data.newinputphone) ? this.getValidateCode("+" + this.data.newquhao + " " + this.data.newinputphone, !1, (function(e, a) {
      e ? (t.setData({
        getNewCodeLock: !0,
        getNewCodeText: "(60)秒后重新获取",
        inputNewValidateCode: ""
      }), t.timingNewTick()) : (wx.showToast({
        title: a,
        icon: "none"
      }), t.setData({
        getNewCodeLock: !1
      }))
    })) : wx.showToast({
      title: "请输入正确的手机号",
      icon: "none"
    }))
  },
  timingNewTick: function() {
    var t = this,
      e = 60,
      a = setInterval((function() {
        --e <= 0 ? (t.setData({
          getNewCodeText: "获取验证码",
          getNewCodeLock: !1
        }), clearInterval(a)) : t.setData({
          getNewCodeText: "(".concat(e, ")秒后重新获取")
        })
      }), 1e3)
  },
  onnewphoneinput: function(t) {
    var e = t.detail.value;
    this.setData({
      newinputphone: e
    }), this.checkcanvalidate()
  },
  onnewcodeinput: function(t) {
    var e = t.detail.value;
    this.setData({
      newcode: e
    }), this.checkcanvalidate()
  },
  checkcanvalidate: function() {
    this.data.newinputphone.length > 5 && 4 === this.data.newcode.length ? this.setData({
      locknewcheck: !1
    }) : this.setData({
      locknewcheck: !0
    })
  },
  checkcannext: function() {
    var t = this;
    this.data.lockNextBtn || (this.setCheckValidateCode(this.data.sourceMobile, this.data.userInputValidateCode, (function(e, a) {
      e ? t.setData({
        pageState: 2
      }) : wx.showToast({
        title: a,
        icon: "none"
      })
    })), i.ev(n, "2000", "原手机号校验页面", "^操作:填写新手机号", "微信同程入口-修改手机号-小程序", "原手机号校验页面"))
  },
  oninputcode: function(t) {
    4 === t.detail.value.length ? this.setData({
      lockNextBtn: !1
    }) : this.setData({
      lockNextBtn: !0
    }), this.setData({
      userInputValidateCode: t.detail.value
    })
  },
  sendvalidatecode: function() {
    var t = this;
    this.data.getCodeLock || this.getValidateCode(this.data.sourceMobile, !0, (function(e, a) {
      e ? (t.setData({
        getCodeLock: !0,
        getCodeText: "(60)秒后重新获取",
        inputValidateCode: ""
      }), t.timingTick()) : (wx.showToast({
        title: a,
        icon: "none"
      }), t.setData({
        getCodeLock: !1
      }))
    }))
  },
  timingTick: function() {
    var t = this,
      e = 60,
      a = setInterval((function() {
        --e <= 0 ? (t.setData({
          getCodeText: "获取验证码",
          getCodeLock: !1
        }), clearInterval(a)) : t.setData({
          getCodeText: "(".concat(e, ")秒后重新获取")
        })
      }), 1e3)
  },
  setupdatemobile: function(t, e, a) {
    "+86" === t.split(" ")[0] && (t = t.split(" ")[1]), this.getUserInfo().then((function(n) {
      o.requestData({
        url: "https://wx.17u.cn/xcxpubapi/updatemobile/updatemobile",
        data: {
          openId: n.openId,
          unionId: n.unionid,
          aesOpenId: wx.getStorageSync("tongcheng.aesOpenId"),
          aesUnionId: wx.getStorageSync("tongcheng.aesUnionId"),
          mobile: t,
          validateCode: e
        },
        method: "POST",
        dataType: "json",
        success: function(t) {
          var e = t && t.data && t.data.Data && t.data.Data.ErrMsg ? t.data.Data.ErrMsg : "修改失败，请稍后再试";
          a(t && t.data && t.data.Data && t.data.Data.IsSuccess, e, t.data.Data.ErrCode)
        },
        fail: function(t) {
          a(!1, "修改失败，请稍后再试")
        }
      })
    })).catch((function(t) {
      a(!1, "修改失败，请稍后再试")
    }))
  },
  getValidateCode: function(t, e, a) {
    t ? ("+86" === t.split(" ")[0] && (t = t.split(" ")[1]), this.getUserInfo().then((function(n) {
      o.requestData({
        url: "https://wx.17u.cn/xcxpubapi/updatemobile/sendmessge",
        method: "POST",
        dataType: "json",
        data: {
          openId: n.openId,
          unionId: n.unionid,
          aesOpenId: wx.getStorageSync("tongcheng.aesOpenId"),
          aesUnionId: wx.getStorageSync("tongcheng.aesUnionId"),
          mobile: t,
          isOwner: e ? 1 : 0
        },
        success: function(t) {
          var e = t && t.data && t.data.Data && t.data.Data.ErrMsg ? t.data.Data.ErrMsg : "发送验证码失败，请稍后再试";
          a(t && t.data && t.data.Data && t.data.Data.IsSuccess, e)
        },
        fail: function(t) {
          a(!1, "发送验证码失败，请稍后再试")
        }
      })
    })).catch((function(t) {
      a(!1, "发送验证码失败，请稍后再试")
    }))) : a(!1, "请输入正确的手机号")
  },
  setCheckValidateCode: function(t, e, a) {
    "+86" === t.split(" ")[0] && (t = t.split(" ")[1]), this.getUserInfo().then((function(n) {
      o.requestData({
        url: "https://wx.17u.cn/xcxpubapi/updatemobile/validmessge",
        data: {
          openId: n.openId,
          unionId: n.unionid,
          aesOpenId: wx.getStorageSync("tongcheng.aesOpenId"),
          aesUnionId: wx.getStorageSync("tongcheng.aesUnionId"),
          mobile: t,
          validateCode: e,
          isOwner: 1
        },
        method: "POST",
        dataType: "json",
        success: function(t) {
          var e = t && t.data && t.data.Data && t.data.Data.ErrMsg ? t.data.Data.ErrMsg : "验证失败，请稍后再试";
          a(t && t.data && t.data.Data && t.data.Data.IsSuccess, e)
        },
        fail: function(t) {
          a(!1, "验证失败，请稍后再试")
        }
      })
    })).catch((function(t) {
      a(!1, "验证失败，请稍后再试")
    }))
  },
  getUserInfo: function() {
    return t.default.getUnionidPromise()
  },
  mobileauth: function(t, e, a, n) {
    o.requestData({
      url: "https://wx.17u.cn/xcxpubapi/updatemobile/wxmobileauth",
      data: {
        openId: wx.getStorageSync("tongcheng.openid"),
        unionId: wx.getStorageSync("tongcheng.unionid"),
        aesOpenId: wx.getStorageSync("tongcheng.aesOpenId"),
        aesUnionId: wx.getStorageSync("tongcheng.aesUnionId"),
        encryptedData: t,
        iv: e,
        code: a
      },
      method: "POST",
      success: function(t) {
        t.data && t.data.Data && t.data.Data.isSameMobile ? n(!1, null, null, "微信手机号与原手机号一致") : t.data && t.data.Data && t.data.Data.purePhoneNumber ? n(!0, t.data.Data.countryCode, t.data.Data.purePhoneNumber) : n(!1)
      },
      fail: function(t) {
        n(!1)
      }
    })
  },
  getusermobile: function(t) {
    this.getUserInfo().then((function(e) {
      o.requestData({
        url: "https://wx.17u.cn/xcxpubapi/updatemobile/getuserinfo",
        data: {
          openId: e.openId,
          unionId: e.unionid,
          aesOpenId: wx.getStorageSync("tongcheng.aesOpenId"),
          aesUnionId: wx.getStorageSync("tongcheng.aesUnionId")
        },
        method: "POST",
        dataType: "json",
        success: function(e) {
          console.log(e);
          var a = e && e.data && e.data.Data && e.data.Data.ErrMsg ? e.data.Data.ErrMsg : "验证失败，请稍后再试";
          t(e && e.data && e.data.Data && e.data.Data.Mobile, e.data.Data.Mobile, a)
        },
        fail: function(e) {
          t(!1, "", "获取信息失败，请稍后再试")
        }
      })
    })).catch((function(e) {
      t(!1, "", "获取信息失败，请稍后再试")
    }))
  },
  logoutmobile: function() {
    wx.navigateTo({
      url: "/page/activetemplate/modmobile/unbundling?from=1&mobile=" + this.data.nextMobile
    }), i.ev(n, "2000", "原手机号校验页面", "^操作:收不到验证码", "微信同程入口-修改手机号-小程序", "原手机号校验页面")
  }
});