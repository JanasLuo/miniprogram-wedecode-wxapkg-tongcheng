require("../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function a(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, a) {
      return function i(r, s) {
        try {
          var o = t[r](s),
            n = o.value
        } catch (e) {
          return void a(e)
        }
        return o.done ? void e(n) : Promise.resolve(n).then((function(e) {
          i("next", e)
        }), (function(e) {
          i("throw", e)
        }))
      }("next")
    }))
  }
}

function i(e, t, a) {
  return t in e ? Object.defineProperty(e, t, {
    value: a,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = a, e
}
var r, s = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var a = arguments[t];
      for (var i in a) Object.prototype.hasOwnProperty.call(a, i) && (e[i] = a[i])
    }
    return e
  },
  o = t(require("../../../mergeTraincommon/new/script/reqService")),
  n = t(require("../../../mergeTraincommon/new/script/api")),
  l = require("../../../mergeTraincommon/new/model/passenger/index"),
  h = require("../../../traincommon/script/common.js"),
  u = require("../../../mergeTraincommon/script/tUtil.js"),
  d = require("../helper.js"),
  c = require("../../../traincommon/script/validator.js"),
  m = require("../../../mergeTraincommon/script/codeVerify"),
  p = (require("../../../../util/regenerator-runtime.js"), require("../../../mergeTraincommon/new/script/masterFlow")),
  f = [{
    name: "身份证",
    val: Number(l.CertTypes.idCard)
  }, {
    name: "中国护照",
    val: Number(l.CertTypes.passport)
  }, {
    name: "港澳居民居住证",
    val: Number(l.CertTypes.gangAoLiveCert)
  }, {
    name: "台湾居民居住证",
    val: Number(l.CertTypes.taiwanLiveCert)
  }, {
    name: "台胞证",
    val: Number(l.CertTypes.taiwanPass)
  }, {
    name: "港澳台通行证",
    val: Number(l.CertTypes.gangAoPass)
  }],
  g = [{
    name: "身份证",
    val: Number(l.CertTypes.idCard)
  }, {
    name: "中国护照",
    val: Number(l.CertTypes.passport)
  }, {
    name: "外国护照",
    val: Number(l.CertTypes.foreignPassport)
  }, {
    name: "港澳居民居住证",
    val: Number(l.CertTypes.gangAoLiveCert)
  }, {
    name: "台湾居民居住证",
    val: Number(l.CertTypes.taiwanLiveCert)
  }, {
    name: "港澳台通行证",
    val: Number(l.CertTypes.gangAoPass)
  }],
  v = g.concat([{
    name: "外国人永久居留身份证",
    val: Number(l.CertTypes.foreignerReside)
  }]),
  w = getApp(),
  y = null;
Page({
  data: {
    hxShelfLen: 0,
    isIOS: w.globalData.isIPhone,
    grabForceLogin: 0,
    showPhone: !1,
    showEmail: !1,
    showPswd: !1,
    userName: "",
    cardNo: "",
    mobile: "",
    newPswd: "",
    veriCode: "",
    email: "",
    isEmailFind: !1,
    cardTypes: f,
    curCardIndex: 0,
    currCardType: null,
    requestId: null,
    captchaKey: null,
    step: 1,
    isNewXList: !1,
    preferentialInfo: {},
    showFacial: !1,
    tabList: [],
    currentTab: "",
    hxDetails: null,
    hxbackUrl: "",
    hxProductsList: null,
    isNewUI: !1,
    hxIsNew: !0,
    isShowNewShelf: !1
  },
  tabClick: function(e) {
    var t = "string" == typeof e ? e : e.currentTarget.dataset.type;
    if (!this.data[t]) {
      var a = {
        showPhone: !1,
        showEmail: !1,
        showFacial: !1
      };
      a[t] = !0, a.isEmailFind = a.showEmail, a.currentTab = t, this.setData(a), "string" != typeof e && (a.showFacial || (a.showPhone ? this.setNormalPoint("zhaohuimimaye-shoujizhaohuitab-click") : a.showEmail && this.setNormalPoint("zhaohuimimaye-youxiangzhaohuitab-click"))), this.findTabChange()
    }
  },
  findTabChange: function() {
    var e = this.data,
      t = e.showEmail,
      a = e.showFacial,
      i = e.cardTypes,
      r = e.currCardType;
    i = a ? f : t ? v : g;
    var s = r ? i.findIndex((function(e) {
      return e.val == r.val
    })) : 0;
    0 > s && (s = 0), this.setData({
      cardTypes: i,
      curCardIndex: s,
      currCardType: i[s]
    })
  },
  setHxShelf: function(e) {
    e && e.detail && this.setData({
      isShowNewShelf: e.detail.isShowNewShelf,
      hxIsNew: e.detail.isNew,
      hxShelfLen: e.detail.listLen,
      hxSkuItem: e.detail.forget,
      hxProductsList: e.detail.originForget
    })
  },
  validate: function(e) {
    function t() {
      var e, t = o.currCardType.val;
      if ("1" == t)
        if (n)
          if (18 != n.length) r("身份证号码不足18位");
          else if (o.isNewUI && n.indexOf("*") > -1) r("请补齐完整的证件号");
      else {
        if (c.isIdCard(n)) return !0;
        r("身份证号码格式不正确")
      } else r("请输入18位身份证号码");
      else if ("5" == t) {
        if (c.isPassport(n)) return !0;
        r("请输入有效的护照号码")
      } else if ("3" == t) {
        if (c.isHVPS(n)) return !0;
        r("请输入有效的港澳通行证号码")
      } else if ("4" == t) {
        if (c.isMTP(n)) return !0;
        r("请输入有效的台胞证号码")
      }
      var a = (i(e = {}, l.CertTypes.foreignPassport, (function() {
        return c.isPassport(n)
      })), i(e, l.CertTypes.gangAoLiveCert, (function() {
        return c.GATJZZ(n)
      })), i(e, l.CertTypes.taiwanLiveCert, (function() {
        return c.GATJZZ(n)
      })), i(e, l.CertTypes.foreignerReside, (function() {
        return c.isFJLZ(n)
      })), e)[t];
      if ((o.isEmailFind || "showPhone" == o.currentTab) && a) {
        if (a()) return !0;
        r("请输入有效的证件号码")
      }
      return !1
    }

    function a() {
      if (h)
        if (11 != h.length) r("手机号码不足11位");
        else if (o.isNewUI && h.indexOf("*") > -1) r("请补齐完整的手机号");
      else {
        if (c.isMobile(h)) return !0;
        r("手机号码格式不正确")
      } else r("请输入11位手机号码");
      return !1
    }
    this.data.userName && this.setData({
      userName: l.paerUtil.convertDot(this.data.userName)
    });
    var r = u.showToast,
      s = !1,
      o = this.data,
      n = o.cardNo.replace(/\s/g, ""),
      h = o.mobile.replace(/\s/g, ""),
      d = o.newPswd,
      m = o.veriCode,
      p = o.email,
      f = o.userName;
    if (this.data.showFacial) {
      var g = u.getByteLength(f);
      t() && (3 > g || g > 30 ? r("姓名长度必须在3-30个字符之间\r\n（一个汉字=两个字符）") : 2 == this.data.currCardType.val ? c.isTravelName(f) || c.isFJLZName(f) ? s = !0 : r("姓名只能包含中文或英文") : c.isTravelName(f) ? s = !0 : r("姓名只能包含中文或英文"))
    } else this.data.showPhone ? t() && a() && (s = !0) : o.isEmailFind ? t() && (p ? c.isEmail(p) ? s = !0 : r("请输入有效的电子邮箱") : r("电子邮箱不允许为空")) : t() && a() && function() {
      if (d)
        if (d.length < 6) r("密码长度必须在6-25位内！");
        else {
          if (c.is12306Pswd(d)) return !0;
          u.showAlert("密码必须且只能包含字母、数字、下划线中的两种或两种以上", "确定")
        }
      else r("密码不能为空");
      return !1
    }() && (e ? s = !0 : o.captchaKey ? 6 != m.length ? r("请输入正确的验证码") : s = !0 : r("请先获取验证码"));
    return s
  },
  retrieveKyfwPassword: function() {
    var e = this;
    this.data.captchaKey = null;
    var t = this.data,
      a = t.cardNo.replace(/\s/g, ""),
      i = t.isEmailFind,
      r = t.email,
      s = null;
    i && (s = {
      retrieveMethod: 1,
      Pwdmode: 1,
      certNo: a,
      certType: t.currCardType.val,
      email: r
    });
    var l = w.globalData.train.recordInfo || {};
    s.createType = l.RiskLevel || "", u.showLoading();
    var h = {
      cardNo: a,
      cardType: t.currCardType.val,
      email: r,
      type: "email"
    };
    o.default.tRequest({
      url: n.default.apiList.passwordApply,
      params: h
    }).then((function(t) {
      return t ? void(t.success ? (u.hideLoading(), e.addLoginPageCommonExtPoint("12306mima_youxiang_fasongsuccess_show"), u.showAlert("我们已经向邮箱" + r + "发送一封邮件，请登录邮箱设置新密码。", "知道了", null, (function() {
        e.toLogin()
      }))) : (u.hideLoading(), e.addLoginPageCommonExtPoint("12306mima_youxiang_fasongfail_show"), e.data.comboForH6 ? e.apiFailWhenH3("self001") : u.showAlert("找回密码失败，请检查电子邮箱及证件号信息", "知道了"))) : (u.hideLoading(), void u.showErrMsg())
    }))
  },
  toLogin: function() {
    d.toLoginWithParams(w.globalData.train.loginPageArgs)
  },
  mobileFindNext: function() {
    if (this.validate()) {
      this.addLoginPageCommonExtPoint("12306mima_shenfenshibie_lijizhaohui_click", {
        fromTab: this.data.currentTab
      });
      var e = this.data.cardNo.replace(/\s/g, ""),
        t = this.data.mobile.replace(/\s/g, ""),
        a = this.data.currCardType.val,
        i = this.urlOpts.fromHuix || 0,
        r = this.urlOpts.openKp || 0,
        s = this.urlOpts.grabForceLogin || 0,
        o = this.urlOpts.productType,
        n = this.urlOpts.hxDetails,
        l = this.urlOpts.isUseShelfSku,
        h = this.urlOpts.trainId,
        u = this.urlOpts.seatName;
      l ? wx.navigateTo({
        url: "/page/mergeTrain/12306/setNewPassword/setNewPassword?pageFrom=2&cardNo=" + e + "&mobile=" + t + "&certType=" + a + "&fromHuix=" + i + "&openKp=" + r + "&grabForceLogin=" + s + "&productType=" + o + "&hxDetails=" + n + "&isUseShelfSku=" + l + "&trainId=" + h + "&=seatName=" + u
      }) : wx.navigateTo({
        url: "/page/mergeTrain/12306/setNewPassword/setNewPassword?pageFrom=2&cardNo=" + e + "&mobile=" + t + "&certType=" + a + "&fromHuix=" + i + "&openKp=" + r + "&grabForceLogin=" + s + "&productType=" + o + "&hxDetails=" + n + "&trainId=" + h + "&=seatName=" + u
      })
    } else this.setNormalPoint("zhaohuimimayeshoujizhaohui-xiayibu-click", "2")
  },
  newEmailFind: function() {
    this.setNormalPoint("zhaohuimimayeyouxiangzhaohui-youxiangzhaohui-click"), this.tabClick("showEmail")
  },
  emailFindPswd: function() {
    return this.data.showEmail && this.addLoginPageCommonExtPoint("12306mima_shenfenshibie_lijizhaohui_click", {
      fromTab: this.data.currentTab
    }), this.validate() ? void this.retrieveKyfwPassword() : void this.setNormalPoint("youxiangzhaohui-clickyouxiang", "2_前置格式校验")
  },
  getRegisterPolling: function() {
    var e = u.getH5PostData("register-h5page-backdata");
    e && 1 == e.status && (w.globalData.train || (w.globalData.train = {}), w.globalData.train.autoLoginInfo = {
      account: e.account,
      pwd: e.pwd || "**********",
      regRequestId: e.regRequestId,
      noTrigger: e.noTrigger,
      pageSource: e.pageSource
    }, d.toLoginWithParams(w.globalData.train.loginPageArgs))
  },
  onShow: function() {
    this.getRegisterPolling();
    var e = u.getH5PostData("faceVerifyResult"),
      t = u.getH5PostData("faceVerifyFindPW"),
      a = u.getH5PostData("faceVerifyFindPWByPhone"),
      i = u.getH5PostData("faceVerifyToRegister"),
      r = u.getH5PostData("goods-shelves-forverify");
    if (r && 1 == this.data.fromHuix) return u.setStorage("hx_cache_kyfw_shelf", this.data.hxProductsList), void wx.navigateBack({
      delta: 2
    });
    if (console.log("faceVerifyResult", e), e) this.facialFindPsw(t);
    else {
      if (r && 1 == r.isKp) return r.kpRefid && (w.globalData.train._buyKpRefid = r.kpRefid), void(this.kpTemp && this.kpTemp.buyKp("hy"));
      if (a) return void this.tabClick("showPhone");
      i && m.goRegister(null, {
        handleSceneFlag: "aC2eD0sE1aC6",
        handleData: {
          "lake:goods-shelves-register": encodeURIComponent(JSON.stringify(this.data.kp || {}))
        }
      })
    }
  },
  onLoad: (r = a(e().mark((function t(a) {
    var i, r, s, o, n, d, c, m, p = this;
    return e().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          u.pageEvent(), u.cleanH5PostData("goods-shelves-forverify"), i = wx.tcUtil.get(w, "globalData.train.loginPreferentialInfo") || {}, this.setData({
            preferentialInfo: i,
            grabForceLogin: a.grabForceLogin || 0,
            currCardType: this.data.cardTypes[0],
            comboForH6: "6" == a.h && "3" == a.buyTicketType || "1" == a.isNewXList,
            isNewXList: "1" == a.isNewXList,
            forgetPswdAbFn: "1" == a.forgetPswdAbFn,
            failcode1217: "1217" == a.failcode1217
          }), this.getPassUI(), this.urlOpts = a, r = decodeURIComponent, this.urlOpts.trainInfo = r(r(this.urlOpts.trainInfo)), this.evValue = {
            channel: 1 == a.fromHuix ? "慧行小程序" : "小程序",
            trafficType: a.trafficType,
            tdName: a.tdName
          }, 1 == a.fromHuix && this.setData({
            fromHuix: 1
          }), s = {}, a.phone && (s.mobile = h.formatMobile(a.phone)), o = a.cardNo || a.certNo, n = a.cardType || a.certType, o && n && (d = this.data.cardTypes.findIndex((function(e) {
            return e.val == n
          }))) > -1 && (s.cardNo = n == l.CertTypes.idCard ? h.formatIdCard(o) : o, s.curCardIndex = d, s.currCardType = this.data.cardTypes[d]), a.passengerName && (s.userName = a.passengerName), "{}" !== JSON.stringify(s) && this.setData(s), this.usernameMask = this.selectComponent("#usernameMask"), this.getTabList((function(e) {
            p.tabClick(e), p.ishasKp()
          })), (c = u.findMuchPageUrlAt("/mergeTrain/12306/login/login")) > -1 && (m = getCurrentPages()[c] || {}).addOtherPagePoint && (m.addOtherPagePoint("retrievePassword-show"), this.addLoginPageCommonPoint = m.addOtherPagePoint);
        case 21:
        case "end":
          return e.stop()
      }
    }), t, this)
  }))), function(e) {
    return r.apply(this, arguments)
  }),
  inputValue: function(e) {
    var t = {};
    t[e.target.dataset.prop] = e.detail.value, t.mobile ? t.mobile = h.formatMobile(t.mobile) : t.cardNo ? (this.data.isEmailFind && this.setNormalPoint("youxiangzhaohui-shuruZJH"), t.cardNo = h.formatIdCard(t.cardNo)) : t.email ? this.setNormalPoint("youxiangzhaohui-shurumail") : t.veriCode || t.newPswd, e.target.dataset.forClear && (t[e.target.dataset.forClear] = !e.detail.value), this.setData(t)
  },
  inputFocus: function(e) {
    var t = {};
    if (t[e.target.dataset.forClear] = !e.detail.value, this.setData(t), this.data.isNewUI)
      if ("cardNo" == e.target.dataset.prop) {
        var a = this.data.currCardType;
        a && a.val == l.CertTypes.idCard && u.pushEvent("12306mima_shenfenzhenhao_click", {
          fromTab: this.data.currentTab
        }), this.data.cardNo && this.data.cardNo.indexOf("*") > -1 && this.setData({
          cardNo: ""
        })
      } else "userName" == e.target.dataset.prop ? this.data.userName && this.data.userName.indexOf("*") > -1 && this.setData({
        userName: ""
      }) : "mobile" == e.target.dataset.prop ? (this.addLoginPageCommonExtPoint("12306mima_shouji_shoujihao_click"), this.data.mobile && this.data.mobile.indexOf("*") > -1 && this.setData({
        mobile: ""
      })) : "email" == e.target.dataset.prop && (this.addLoginPageCommonExtPoint("12306mima_youxiang_youxiangdizhi_click"), this.data.email && this.data.email.indexOf("*") > -1 && this.setData({
        email: ""
      }))
  },
  inputBlur: function(e) {
    var t = {};
    t[e.target.dataset.forClear] = !0, this.setData(t)
  },
  clearInput: function(e) {
    var t = this,
      a = {};
    a[e.target.dataset.forProp] = "";
    var i = setTimeout((function() {
      clearTimeout(i), t.setData(a)
    }), 50)
  },
  cardTypeChange: function(e) {
    this.setData({
      currCardType: this.data.cardTypes[e.detail.value],
      curCardIndex: e.detail.value
    })
  },
  onShareAppMessage: function() {
    return u.getShareArgs()
  },
  apiFailWhenH3: function(e) {
    this.setData({
      step: 4
    }), this.failCmpt || (this.failCmpt = this.selectComponent("#failCmpt")), this.failCmpt.init({
      newUi: !0,
      type: 2,
      code: e,
      comboForH6: this.data.comboForH6,
      isNewXList: this.data.isNewXList,
      urlOpts: this.urlOpts,
      isFromHuix: this.urlOpts.fromHuix || 0,
      backUrl: this.urlOpts.backUrl,
      openKp: this.urlOpts.openKp || 0,
      productType: this.urlOpts.productType,
      isUseShelfSku: this.urlOpts.isUseShelfSku
    })
  },
  retryForgetpswd: function() {
    this.setData({
      step: 1
    })
  },
  setStdPoint: function(e, t) {
    "1" == this.options.isNewXList && u.pushEvent(e, t)
  },
  setNormalPoint: function(e) {
    var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
      a = {};
    (a = "string" == typeof t || "number" == typeof t ? {
      text: t + ""
    } : t || {}).channel = 1 == this.options.fromHuix ? "慧行小程序" : "小程序", a.trafficType = this.options.trafficType, a.tdName = this.options.tdName, u.pushEvent(e, a)
  },
  goH5Page: function(e) {
    var t = getCurrentPages(),
      a = t[t.length - 2] || {};
    a.setH5Data && a.setH5Data({
      data: e,
      backUrl: this.data.hxbackUrl
    }), wx.navigateBack({
      delta: 1
    })
  },
  goFacial: function() {
    var e = this;
    if (!this.faceFlag) {
      if (this.faceFlag = !0, setTimeout((function() {
          e.faceFlag = !1
        }), 3e3), !this.validate()) return void(this.faceFlag = !1);
      this.addLoginPageCommonExtPoint("12306mima_shenfenshibie_lijizhaohui_click", {
        fromTab: this.data.currentTab
      });
      var t = {
        sceneData: {
          certNo: this.data.cardNo.replace(/\s/g, ""),
          certType: this.data.currCardType.val,
          passengerName: this.data.userName
        }
      };
      if (1 == this.data.fromHuix) {
        var a = this.data.hxSkuItem;
        a && (a.isDemo2 = this.data.isShowNewShelf), t["lake:goods-shelves-forverify"] = [a]
      } else if (this.data.kp && this.data.kp) {
        var i = JSON.parse(JSON.stringify(this.data.kp));
        i.Description = "", t["lake:goods-shelves-forverify"] = [i]
      }(this.data.tabList || []).some((function(e) {
        return "showPhone" == e.tabCode
      })) && (t.isHasShowPhone = !0);
      var r = {};
      2 === this.data.fromHuix && (r = {
        project: 4,
        trafficType: this.options.trafficType || "",
        tdName: this.options.tdName || ""
      }), m.goShortUrl(s({
        shortChannel: 1 == this.data.fromHuix ? 2 : 1,
        shortCode: "0",
        shortSource: "facial",
        shortCount: 1,
        handleSceneFlag: "3w4oytr3iof9",
        handleData: t
      }, r, {
        callback: function() {
          setTimeout((function() {
            e.faceFlag = !1
          }), 3e3)
        }
      }))
    }
  },
  getTabList: function(t) {
    var i = this;
    return a(e().mark((function a() {
      var r, s, l, h, d, c;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return u.showLoading(), r = function() {
              u.showAlert("访问人数过多，请稍后再试", "我知道了", null, (function() {
                wx.navigateBack()
              }))
            }, s = "face_phone_mailbox__retrieval_password", e.next = 5, o.default.apiPost(n.default.apiList.getGroupConfiguration, {
              groups: [s]
            });
          case 5:
            l = e.sent, u.hideLoading(), (h = l && l[s]) && h.length ? (((d = h.filter((function(e) {
              return e.show
            }))) || []).sort((function(e, t) {
              return (e && e.data && e.data.sort) - (t && t.data && t.data.sort)
            })), c = d.map((function(e) {
              return e.data
            })), 1 == i.data.fromHuix && (c = c.filter((function(e) {
              return "showEmail" != e.tabCode
            }))), ["A", "B"].includes(w.globalData.train.norenlianheyan) && (c = c.filter((function(e) {
              return "showFacial" != e.tabCode
            }))), c.length ? (c.some((function(e) {
              return "showFacial" == e.tabCode
            })) && i.setFacialPoint("zhmm-rlzh-show"), i.setData({
              tabList: c
            }), t && t((c[0] || {}).tabCode)) : r()) : r();
          case 9:
          case "end":
            return e.stop()
        }
      }), a, i)
    })))()
  },
  showUsernameMask: function() {
    this.usernameMask && this.usernameMask.setConfig({
      title: "姓名填写说明"
    }).show()
  },
  setFacialPoint: function(e) {
    var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
    t.channel = 1 == this.options.fromHuix ? "慧行小程序" : "小程序", t.trafficType = this.options.trafficType, t.tdName = this.options.tdName, u.pushEvent(e, t)
  },
  facialFindPsw: function() {
    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
      t = {
        cardNo: this.data.cardNo.replace(/\s/g, ""),
        certType: this.data.currCardType.val,
        fromHuix: this.data.fromHuix || 0,
        userName: this.data.userName,
        account: e.userName || "",
        mobile: e.phone || "",
        requestId: e.requestId || "",
        ctKey: e.ctKey || "",
        openKp: this.urlOpts.openKp || 0,
        trainId: this.urlOpts.trainId || "",
        seatName: this.urlOpts.seatName || ""
      },
      a = this.data,
      i = a.fromHuix,
      r = a.hxSkuItem,
      s = a.isShowNewShelf;
    i && r && s ? u.setStorage("setNewPwd_hxShelfInfo", {
      hxShelf: this.data.hxSkuItem,
      hxShelfOrigin: this.data.hxProductsList
    }) : u.setStorage("setNewPwd_hxShelfInfo", {});
    var o = "/page/mergeTrain/12306/setNewPassword/setNewPassword?pageFrom=1";
    for (var n in t) o += "&" + n + "=" + t[n];
    u.showToast("认证成功，可继续找回密码", (function() {
      wx.navigateTo({
        url: o
      })
    }))
  },
  ishasKp: function() {
    w.globalData.LoginShelfProduct && this.options.openKp > 0 && (this.kpTemp = this.selectComponent("#kpTemp"), this.kpTemp && this.kpTemp.init(), u.pushEvent("findpasswordguidedesk-show"))
  },
  setKp: function(e) {
    this.setData({
      kp: e.detail
    }), this.data.kp && (u.PEVT(15791, "zhmm-mdu-show", this.evValue), this.addLoginPageCommonExtPoint("12306mima_bianjiegoupiao_show"))
  },
  buyKp: function(e) {
    var t = this.urlOpts || {},
      a = t.trainId,
      i = t.from,
      r = t.h,
      s = t.isNormal,
      o = t.seatName;
    e && e.detail && !e.detail._from && (w.globalData.train._buyKpRefid = 1768025027);
    var n = w.globalData.LoginShelfProduct || {},
      l = [{
        key: "skuCode",
        value: n.skuCode
      }, {
        key: "buyTicketType",
        value: 3
      }];
    if (d.setCheckKpToBookUrl(l), p.replaceSeatPasswayShelfProduct(decodeURIComponent(a), decodeURIComponent(o), 3, n), this.data.isNewXList) e ? this.setLoginBtnCode(7) : this.setLoginBtnCode(6);
    else {
      if (!this.bookPage) {
        var h = u.findMuchPageUrlAt(["/bookFirst/bookFirst"]),
          c = getCurrentPages();
        this.bookPage = h > -1 ? c[h] : ""
      }
      "contactModal" == i && 1 == r && s && this.bookPage && this.bookPage.gotoPassengerListPage && this.bookPage.gotoPassengerListPage(), this.bookPage && this.bookPage.verifyNotice({
        detail: n
      })
    }
    this.addLoginPageCommonExtPoint("12306mima_bianjiegoupiao_click"), wx.navigateBack({
      delta: 2
    })
  },
  setLoginBtnCode: function(e) {
    wx.setStorage({
      key: d.login_btn_code,
      data: e
    })
  },
  selectedPassenger: function(e) {
    this.addLoginPageCommonExtPoint("12306mima_chengkecard_click");
    var t = e.detail.passenger;
    this.curPassName != t.LinkerName && (t.Email = ""), this.curPassName = t.LinkerName, this.assignmentUserInfo(t.LinkerName, t.CertNo, t.Mobile, t.Email, t.CertType)
  },
  assignmentUserInfo: function(e, t, a, i, r) {
    var s = this,
      o = 0;
    r == l.CertTypes.passport ? o = 1 : r == l.CertTypes.taiwanPass ? o = 4 : r == l.CertTypes.gangAoPass && (o = 5), this.setData({
      cardNo: h.formatIdCard(t || ""),
      mobile: h.formatMobile(a || ""),
      userName: e,
      email: i,
      currCardType: s.data.cardTypes[o],
      curCardIndex: o
    }), this.timer && clearTimeout(this.timer), this.timer = setTimeout((function() {
      s.setData({
        cardNo: h.formatIdCard(t || "")
      })
    }), 500)
  },
  getPassUI: function() {
    var t = this;
    return a(e().mark((function a() {
      var i;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, o.default.apiGet(n.default.apiList.getUnionIdAbTest, {
              keyNames: "registerandpwd"
            });
          case 2:
            i = e.sent, t.setData({
              isNewUI: !!(i || {}).registerandpwd
            });
          case 4:
          case "end":
            return e.stop()
        }
      }), a, t)
    })))()
  },
  showToast: function(e, t) {
    return wx.showToast({
      title: e,
      icon: "none",
      mask: !0,
      duration: 2e3
    }), y && clearTimeout(y), t ? y = setTimeout(t, 2e3) : void 0
  },
  getApplyResult: function(e, t) {
    var a = this;
    u.pushEvent("email-psd");
    var i = {
      requestId: e,
      type: t
    };
    o.default.tRequest({
      url: n.default.apiList.passwordApplyResult,
      params: i
    }).then((function(i) {
      return a.rollingApplyResult--, a.rollingApplyResult > 0 && "LY0513000100" == i.code ? void setTimeout((function() {
        a.getApplyResult(e, t)
      }), 2e3) : (u.hideLoading(), void(i.success ? u.showAlert("我们已经向邮箱发送一封邮件，请登录邮箱设置新密码。", "知道了", null, (function() {
        a.toLogin()
      })) : i.feError && u.showAlert("LY0513000100" == i.code ? "网络开小差，请稍后再试" : i.feError.message || "网络开小差，请稍后再试", "知道了")))
    }))
  },
  addLoginPageCommonExtPoint: function(e) {
    var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
    this.addLoginPageCommonPoint && this.addLoginPageCommonPoint(e, t)
  }
});