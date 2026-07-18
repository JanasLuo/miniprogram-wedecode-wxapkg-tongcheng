function t(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}

function e(t, e, i) {
  return e in t ? Object.defineProperty(t, e, {
    value: i,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : t[e] = i, t
}
var i = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var i = arguments[e];
      for (var o in i) Object.prototype.hasOwnProperty.call(i, o) && (t[o] = i[o])
    }
    return t
  },
  o = t(require("../../../mergeTraincommon/new/script/reqService")),
  a = t(require("../../../mergeTraincommon/new/script/api")),
  s = require("../../../mergeTraincommon/new/model/passenger/index"),
  n = require("../../../mergeTraincommon/script/tUtil.js"),
  r = require("../helper.js"),
  h = require("../../../traincommon/script/validator.js"),
  u = require("../../../traincommon/script/common.js"),
  l = require("../../../mergeTraincommon/script/codeVerify"),
  g = (require("../../../../util/regenerator-runtime.js"), require("../../../mergeTraincommon/new/script/masterFlow")),
  c = require("../../../../util/common.js"),
  m = getApp(),
  d = 1,
  p = 3,
  f = {
    1: "showFacial",
    2: "showPhone"
  },
  w = 3,
  v = 2;
Page({
  data: {
    grabForceLogin: 0,
    pageFrom: 2,
    showPswd: !1,
    newPswd: "",
    veriCode: "",
    account: "12306账号",
    setPwdFail: !1,
    btnTxt: "立即购票(3s)",
    comboForH6: !1,
    isNewXList: !1,
    countDownText: "",
    setPwdFailHuix: !1,
    showCertNo: !1,
    showCertNoComplement: !1,
    certNo: "",
    rawCertNo: "",
    certNoPrefix: "",
    certNoSuffix: "",
    certNoComplementLen: 0,
    mobile: "",
    mobileStart: "",
    mobileEnd: "",
    hxShelf: null,
    hxShelfOrigin: {},
    isFromHx: 0
  },
  onShow: function() {
    this.getRegisterPolling();
    var t = n.getH5PostData("goods-shelves-forverify");
    if (t && 2 == t.shortChannel) {
      var e = n.getStorage("hx_sku_item") || {};
      return t.kpRefid && (e.kpRefid = t.kpRefid), void this.goH5Page({
        product: e,
        failType: 2
      })
    }
    if (t && 1 == t.isKp)
      if (t.kpRefid && (m.globalData.train._buyKpRefid = t.kpRefid), this.data.setPwdFail) {
        var i = this.failCmpt && this.failCmpt.selectComponent("#kpTemp");
        i && i.buyKp()
      } else this.kpTemp && this.kpTemp.buyKp();
    else 1 == n.getH5PostData("faceVerifyResult").verifyResult && l.goRegister(null, {
      handleSceneFlag: "aC2eD0sE1aC6",
      handleData: {
        "lake:goods-shelves-register": encodeURIComponent(JSON.stringify(this.data.kp || {}))
      }
    })
  },
  onLoad: function(t) {
    n.cleanH5PostData("goods-shelves-forverify");
    var e = n.getStorage("setNewPwd_hxShelfInfo") || {},
      o = e.hxShelf,
      a = void 0 === o ? null : o,
      s = e.hxShelfOrigin,
      r = void 0 === s ? {} : s;
    m.globalData.train.loginPageArgs && (this.options = Object.assign({}, t, n.queryStringToJson(m.globalData.train.loginPageArgs))), ("2" == t.pageFrom || "3" == t.pageFrom) && (this.mobileFormat(t.mobile), this.setData({
      account: t.mobile
    })), this.setData(i({}, this.getCertNoComplementArgs(), {
      hxShelfOrigin: r,
      hxShelf: a,
      isFromHx: 1 == t.fromHuix,
      grabForceLogin: t.grabForceLogin || 0,
      pageFrom: t.pageFrom,
      comboForH6: "6" == this.options.h && "3" == this.options.buyTicketType || "1" == this.options.isNewXList,
      isNewXList: "1" == this.options.isNewXList
    })), this.urlOpts = this.options, this.urlOpts.trainInfo = decodeURIComponent(decodeURIComponent(this.urlOpts.trainInfo)), n.getStorage("backHuiXingUrl") && 1 == this.urlOpts.fromHuix && (this.setData({
      backUrl: n.getStorage("backHuiXingUrl")
    }), n.removeStorage("backHuiXingUrl")), "1" == t.pageFrom && (this.setData({
      account: t.account,
      requestId: t.requestId,
      ctKey: t.ctKey
    }), this.logOffTemp = this.selectComponent("#logoffTemp"), this.getLogOffTip(), this.mobileFormat(t.mobile), this.ishasKp()), this.rollingApplyResult = 15, this.evValue = {
      channel: 1 == t.fromHuix ? "慧行小程序" : "小程序",
      trafficType: t.trafficType,
      tdName: t.tdName
    };
    var h = n.findMuchPageUrlAt("/mergeTrain/12306/login/login");
    if (h > -1) {
      var u = getCurrentPages()[h] || {};
      this.addLoginPageCommonPoint = u.addOtherPagePoint, this.addLoginPageCommonExtPoint("12306mima_shezhixinmima_show", {
        fromTab: f[this.data.pageFrom]
      }), this.data.pageFrom == d && this.addLoginPageCommonExtPoint("12306mima_quzhuxiao_show")
    }
    c.page(n.getCurrPageUrl() + "?wxrefid=" + t.wxrefid, 2016, n.getPrevPageUrl(), "", "", "", "", "", "", "", "", "", "")
  },
  buyHXKp: function() {
    n.setStorage("hx_cache_kyfw_shelf", this.data.hxShelfOrigin), wx.navigateBack({
      delta: 3
    })
  },
  ishasKp: function() {
    m.globalData.LoginShelfProduct && this.options.openKp > 0 && (this.kpTemp = this.selectComponent("#kpTemp"), this.kpTemp && this.kpTemp.init())
  },
  getCertNoComplementArgs: function() {
    var t = this.options || {},
      e = t.cardNo,
      i = t.pageFrom;
    if (!e || i != p) return {};
    var o = "",
      a = "",
      s = 0,
      n = e.indexOf("*"),
      r = n > -1;
    if (r) {
      var h = e.lastIndexOf("*");
      o = e.substring(0, n), a = e.substring(h + 1), s = h - n + 1
    }
    return {
      showCertNo: !0,
      showCertNoComplement: r,
      certNo: e,
      rawCertNo: e,
      certNoPrefix: o,
      certNoSuffix: a,
      certNoComplementLen: s
    }
  },
  getCertNoArg: function() {
    var t = (this.options || {}).cardNo,
      e = this.data,
      i = e.showCertNo,
      o = e.certNo;
    return i && o ? o : t
  },
  setKp: function(t) {
    this.setData({
      kp: t.detail
    }), this.addLoginPageCommonExtPoint("12306mima_bianjiegoupiao_show")
  },
  buyKp: function(t) {
    this.addLoginPageCommonExtPoint("12306mima_bianjiegoupiao_click");
    var e = this.urlOpts || {},
      i = e.trainId,
      o = e.from,
      a = e.h,
      s = e.isNormal,
      h = e.seatName,
      u = m.globalData.LoginShelfProduct || {},
      l = [{
        key: "skuCode",
        value: u.skuCode
      }, {
        key: "buyTicketType",
        value: 3
      }];
    if (r.setCheckKpToBookUrl(l), g.replaceSeatPasswayShelfProduct(decodeURIComponent(i), decodeURIComponent(h), 3, u), this.data.isNewXList) t ? this.setLoginBtnCode(7) : this.setLoginBtnCode(6);
    else {
      if (!this.bookPage) {
        var c = n.findMuchPageUrlAt(["/bookFirst/bookFirst"]),
          d = getCurrentPages();
        this.bookPage = c > -1 ? d[c] : ""
      }
      "contactModal" == o && 1 == a && s && this.bookPage && this.bookPage.gotoPassengerListPage && this.bookPage.gotoPassengerListPage(), this.bookPage && this.bookPage.verifyNotice({
        detail: u
      })
    }
    wx.navigateBack({
      delta: 3
    })
  },
  setLoginBtnCode: function(t) {
    wx.setStorage({
      key: r.login_btn_code,
      data: t
    })
  },
  onUnload: function() {
    this.veriCodeTimer && clearInterval(this.veriCodeTimer), this.captchaTimer && clearTimeout(this.captchaTimer), this.kyfwPwdTimer && clearTimeout(this.kyfwPwdTimer), this.leaveTimer && clearTimeout(this.leaveTimer)
  },
  inputValue: function(t) {
    var e = {};
    e[t.target.dataset.prop] = t.detail.value, e.newPswd ? this.setNormalPoint("New-putongzhaohuimima-shuruXMM") : e.veriCode && (this.setNormalPoint("New-putongzhaohuimima-shuruyanzhengma"), e.veriCode = e.veriCode.replace(/[^0-9]/g, "")), t.target.dataset.forClear && (e[t.target.dataset.forClear] = !t.detail.value), this.setData(e)
  },
  inputFocus: function(t) {
    n.pushEvent("12306mima_shezhixinmima_mima_click");
    var e = {};
    e[t.target.dataset.forClear] = !t.detail.value, this.setData(e)
  },
  inputBlur: function(t) {
    var e = {};
    e[t.target.dataset.forClear] = !0, this.setData(e)
  },
  clearInput: function(t) {
    var e = this,
      i = {};
    i[t.target.dataset.forProp] = "";
    var o = setTimeout((function() {
      clearTimeout(o), e.setData(i)
    }), 50)
  },
  toggleShowPswd: function() {
    this.setData({
      showPswd: !this.data.showPswd,
      newPswd: this.data.newPswd
    })
  },
  apiFailWhenH3: function(t, e, i) {
    this.setData({
      setPwdFail: !0
    }), this.failCmpt = this.selectComponent("#failCmpt"), this.failCmpt && this.failCmpt.init({
      errorRef: i || "",
      newUi: !0,
      pageRef: "setNewPwd",
      type: 2,
      code: t,
      comboForH6: this.data.comboForH6,
      isNewXList: this.data.isNewXList,
      urlOpts: this.urlOpts,
      errorInfo: e,
      isFromHuix: this.urlOpts.fromHuix || 0,
      backUrl: this.data.backUrl,
      openKp: this.urlOpts.openKp || 0,
      productType: this.urlOpts.productType,
      hxDetails: this.urlOpts.hxDetails,
      isUseShelfSku: this.urlOpts.isUseShelfSku
    })
  },
  retryForgetpswd: function() {
    this.setData({
      setPwdFail: !1
    })
  },
  onShareAppMessage: function() {
    return n.getShareArgs()
  },
  validate: function(t) {
    function i() {
      if (c)
        if (11 != c.length) r("手机号码不足11位");
        else {
          if (h.isMobile(c)) return !0;
          r("手机号码格式不正确")
        }
      else r("请输入11位手机号码");
      return !1
    }

    function o() {
      if (l)
        if (l.length < 6) r("密码长度必须在6-20位内！");
        else {
          if (h.is12306Pswd(l)) return !0;
          n.showAlert("密码必须且只能包含字母、数字、下划线中的两种或两种以上", "确定")
        }
      else r("密码不能为空");
      return !1
    }
    var a = this,
      r = n.showToast,
      u = !1,
      l = this.data.newPswd,
      g = this.data.veriCode,
      c = this.data.mobile.replace(/\s/g, ""),
      m = function() {
        var t, i = (a.options || {}).certType,
          o = a.data,
          u = o.showCertNoComplement,
          l = o.certNo,
          g = o.rawCertNo;
        if (!u) return !0;
        if (g && g.length != l.length) return r("证件号格式有误"), !1;
        var c = (e(t = {}, s.CertTypes.idCard, (function() {
            return h.isIdCard(l)
          })), e(t, s.CertTypes.passport, (function() {
            return h.isPassport(l)
          })), e(t, s.CertTypes.foreignPassport, (function() {
            return h.isPassport(l)
          })), e(t, s.CertTypes.gangAoPass, (function() {
            return h.isHVPS(l)
          })), e(t, s.CertTypes.taiwanPass, (function() {
            return h.isMTP(l)
          })), e(t, s.CertTypes.foreignerReside, (function() {
            return h.isFJLZ(l)
          })), e(t, s.CertTypes.gangAoTaiReside, (function() {
            return h.GATJZZ(l)
          })), e(t, s.CertTypes.gangAoLiveCert, (function() {
            return h.GAJZZ(l)
          })), e(t, s.CertTypes.taiwanLiveCert, (function() {
            return h.GATJZZ(l)
          })), t),
          m = c[i];
        return m ? !!m() || (r("证件号格式有误"), !1) : (n.pushEvent("setPswdUnknownCertType", a.options), !0)
      };
    return "1" == this.data.pageFrom ? i() && m() && o() && (u = !0) : i() && m() && o() && (t ? u = !0 : this.captchaKey ? 6 != g.length ? r("请输入正确的验证码") : u = !0 : r("请先获取验证码")), u
  },
  leaveCountDown: function() {
    var t = this;
    this.leaveTimer && clearTimeout(this.leaveTimer), this.leaveTimer = setTimeout((function() {
      --t.leaveCount, t.leaveCount >= 0 ? (t.setData({
        btnTxt: "立即购票(" + t.leaveCount + "s)"
      }), t.leaveCountDown()) : (t.setFacialPoint("zhmm2-szmmcgtc-zdtz"), t.selectComponent("#successModel").hide(), 1 == t.urlOpts.fromHuix ? (t.setAutoLoginInfo(), t.goH5Page(t.data.account)) : t.toLogin(!0))
    }), 1e3)
  },
  showMasker: function() {
    this.leaveCount = 3, this.setData({
      btnTxt: "立即购票(3s)"
    }), "1" == this.data.pageFrom && this.setFacialPoint("zhmm2-szmmcgtc"), this.selectComponent("#successModel").show(), this.leaveCountDown(), this.addLoginPageCommonExtPoint("retrievePassword-success", {
      type: this.data.pageFrom,
      fromTab: f[this.data.pageFrom]
    })
  },
  setAutoLoginInfo: function() {
    var t = this.data,
      e = t.account,
      i = t.newPswd,
      o = t.pageFrom == d ? w : v;
    m.globalData.train.autoLoginInfo = {
      account: e,
      pwd: i,
      pageSource: o
    }
  },
  confirm: function() {
    this.selectComponent("#successModel").hide(), clearTimeout(this.leaveTimer), 1 == this.urlOpts.fromHuix ? (this.setAutoLoginInfo(), this.goH5Page(this.data.account)) : this.toLogin(!0)
  },
  toLogin: function(t) {
    if (t && (this.data.account || "").replace("12306账号", "")) {
      var e = 2;
      "1" == this.data.pageFrom && (e = 3), m.globalData.train.autoLoginInfo = {
        account: this.data.account,
        pwd: this.data.newPswd,
        pageSource: e
      }
    }
    if ("3" == this.data.pageFrom) {
      m.globalData.train.autoLoginInfo.account = this.data.mobile.replace(/\s/g, "");
      wx.navigateTo({
        url: "/page/mergeTrain/12306/login/login?h=6&buyTicketType=3&isNewXList=1&from=my12306&changePwd=1"
      })
    } else wx.navigateBack({
      complete: function() {
        r.backPageToLogin(m.globalData.train.loginPageArgs)
      }
    })
  },
  submit: function() {
    return this.validate() ? "1" == this.data.pageFrom ? void this.faceSubmit() : void this.ptSubmit() : void 0
  },
  pswdSameGuide: function() {
    var t = this;
    this.setNormalPoint("zhaohuimimayeshoujizhaohui-mimaxiangtongtanchuang-show"), n.showConfirm("新密码与旧密码相同。您可使用密码直接进行登录", "立即登录", null, "重新设置", (function(e) {
      e ? (t.setNormalPoint("zhaohuimimayeshoujizhaohui-mimaxiangtongtanchuang-clickdenglu"), 1 == t.urlOpts.fromHuix ? (t.setAutoLoginInfo(), t.goH5Page(t.data.account)) : t.toLogin(!0)) : (t.setNormalPoint("zhaohuimimayeshoujizhaohui-mimaxiangtongtanchuang-clickguanbi"), t.setData({
        newPswd: ""
      }), t.veriCodeTimer && clearInterval(t.veriCodeTimer), t.setData({
        countDownText: "",
        veriCode: ""
      }), t.captchaKey = null)
    }))
  },
  veriCodeCountDown: function(t) {
    var e = this;
    this.veriCodeTimer && clearInterval(this.veriCodeTimer), this.setData({
      countDownText: t + "s后重新获取"
    }), this.veriCodeTimer = setInterval((function() {
      t > 1 ? (--t, e.setData({
        countDownText: t + "s后重新获取"
      })) : e.setData({
        countDownText: ""
      })
    }), 1e3)
  },
  getVeriCode: function() {
    var t = this;
    if (this.validate(!0)) {
      n.showLoading(), this.captchaKey = null;
      var e = m.globalData.train.recordInfo || {},
        i = {
          retrieveMethod: 0,
          Pwdmode: 0,
          password: this.data.newPswd,
          cardNo: this.getCertNoArg(),
          cardType: this.options.certType,
          mobile: this.data.mobile.replace(/\s/g, ""),
          createType: e.RiskLevel || "",
          type: "mobile"
        };
      o.default.tRequest({
        url: a.default.apiList.passwordApply,
        params: i
      }).then((function(e) {
        return e ? e.success ? (t.requestId = e.requestId, t.rollingApplyResult = 15, void t.getApplyResult(t.requestId, "mobile")) : (n.hideLoading(), t.setNormalPoint("New-putongzhaohuimima-huoquyanzhengma", "1_" + e.code), void(t.data.comboForH6 || 1 == t.urlOpts.fromHuix ? t.apiFailWhenH3(e.code) : e.feError ? n.showAlert(e.feError.message, "知道了") : n.showAlert(e.message || "系统异常，请稍后再试.", "知道了"))) : (n.hideLoading(), n.showErrMsg(), void t.setNormalPoint("New-putongzhaohuimima-huoquyanzhengma", "2_RetrieveKyfwPassword.html"))
      }))
    }
  },
  getCaptchaStatus: function(t) {
    var e = this;
    n.apiPost("captcha.html", n.getApiPara({
      Type: 0,
      RequestId: t
    }), (function(i, o) {
      var a = n.getBackData(i, o, !0);
      return a ? void(1 == a.IsNeedCaptcha ? (e.captchaKey = a.CaptchaKey, e.veriCodeCountDown(59), n.hideLoading(), e.setNormalPoint("New-putongzhaohuimima-huoquyanzhengma", "0")) : 0 == a.IsNeedCaptcha ? (e.captchaTimer && clearTimeout(e.captchaTimer), e.captchaTimer = setTimeout((function() {
        e.getCaptchaStatus(t)
      }), 5e3)) : 2 == a.IsNeedCaptcha ? e.getKyfwPasswordStatus(t) : (e.setNormalPoint("New-putongzhaohuimima-huoquyanzhengma", "1_访问人数过多，请稍后再试！"), n.hideLoading(), n.showErrMsg("访问人数过多，请稍后再试！"))) : (e.setNormalPoint("New-putongzhaohuimima-huoquyanzhengma", "2_captcha.html"), n.hideLoading(), void n.showErrMsg("访问人数过多，请稍后再试！"))
    }), {
      showLoading: !1
    })
  },
  ptSubmit: function() {
    var t = this;
    n.showLoading("提交中..."), this.addLoginPageCommonExtPoint("New-putongzhaohuimima-clickputongzhaohui", i({}, this.getNormalPoint(), {
      fromTab: f[this.data.pageFrom]
    }));
    var e = {
      requestId: this.requestId,
      captcha: this.data.veriCode,
      ctKey: this.captchaKey,
      type: "mobile"
    };
    o.default.tRequest({
      url: a.default.apiList.passwordConfirm,
      params: e
    }).then((function(e) {
      return e ? void(e.success ? t.getConfirmResult(t.requestId, "mobile") : (n.hideLoading(), e.feError ? n.showAlert(e.feError.message || "系统异常，请稍后再试.", "我知道了") : n.showAlert("系统异常，请稍后再试.", "我知道了"))) : (n.hideLoading(), void n.showErrMsg())
    }))
  },
  getConfirmResult: function(t, e) {
    var s = this,
      r = {
        requestId: t,
        type: e
      };
    o.default.tRequest({
      url: a.default.apiList.passwordConfirmResult,
      params: r
    }).then((function(o) {
      if (!o) return n.hideLoading(), void n.showErrMsg("访问人数过多，请稍后再试！");
      if (o.success) n.hideLoading(), s.showMasker(), s.setStdPoint("wx-std12306wangjimimajieguo", JSON.stringify({
        reslut: "成功"
      })), s.setNormalPoint("New-putongzhaohuimima-success-show");
      else if ("LY0513000101" == o.code) s.kyfwPwdTimer && clearTimeout(s.kyfwPwdTimer), s.kyfwPwdTimer = setTimeout((function() {
        s.getConfirmResult(t, e)
      }), 4e3);
      else {
        n.hideLoading();
        var a = o.code + "_" + o.message;
        s.addLoginPageCommonExtPoint("New-putongzhaohuimima-fail-show", i({}, s.getNormalPoint(), {
          text: a,
          fromTab: f[s.data.pageFrom]
        })), s.data.comboForH6 || 1 == s.urlOpts.fromHuix ? s.apiFailWhenH3(o.code) : (s.setNormalPoint("New-putongzhaohuimima-huoquyanzhengma", "1_" + o.code), s.setStdPoint("wx-std12306wangjimimajieguo", JSON.stringify({
          reslut: "失败"
        })), o.feError ? n.showAlert(o.feError.message || "系统异常，请稍后再试.", "我知道了") : n.showAlert("系统异常，请稍后再试.", "我知道了"))
      }
    }))
  },
  getKyfwPasswordStatus: function(t) {
    var e = this;
    n.apiGet("GetKyfwPasswordStatus.html", n.getApiPara({
      RequestId: t
    }), (function(i, o) {
      var a = n.getBackData(i, o, !0);
      if (!a || !a.Data) return n.hideLoading(), void n.showErrMsg("访问人数过多，请稍后再试！");
      var s = (a = a.Data).Code;
      if (0 == s) return e.kyfwPwdTimer && clearTimeout(e.kyfwPwdTimer), void(e.kyfwPwdTimer = setTimeout((function() {
        e.getKyfwPasswordStatus(t)
      }), 5e3));
      if (n.hideLoading(), 1100 == s) e.showMasker(), e.setStdPoint("wx-std12306wangjimimajieguo", JSON.stringify({
        reslut: "成功"
      })), e.setNormalPoint("New-putongzhaohuimima-success-show");
      else {
        var r = s + "_" + a.Msg;
        e.setNormalPoint("New-putongzhaohuimima-fail-show", r), e.data.comboForH6 || 1 == e.urlOpts.fromHuix ? e.apiFailWhenH3(s) : (e.setNormalPoint("New-putongzhaohuimima-huoquyanzhengma", "1_" + s), e.setStdPoint("wx-std12306wangjimimajieguo", JSON.stringify({
          reslut: "失败"
        })), function(t, e, i) {
          n.showAlert(t, i || "知道了", null, e)
        }(1402 == s ? "输入的手机号或证件号不正确，找回失败。" : 1404 == s ? "信息有误找回失败，为避免影响出行。" : 1408 == s ? "手机号未核验，找回失败，建议您使用注册邮箱找回或在车站注销后重新注册。" : 1310 == s ? "验证码获取次数超限，请明日再试。" : 1200 == s || 101 == s ? "网络开小差，请稍后再试。" : a.Msg || "网络开小差，请稍后再试"))
      }
    }), {
      showLoading: !1
    })
  },
  getApplyResult: function(t, e) {
    var i = this,
      s = {
        requestId: t,
        type: e
      };
    o.default.tRequest({
      url: a.default.apiList.passwordApplyResult,
      params: s
    }).then((function(o) {
      return i.rollingApplyResult--, i.rollingApplyResult > 0 && "LY0513000100" == o.code ? void setTimeout((function() {
        i.getApplyResult(t, e)
      }), 2e3) : (n.hideLoading(), void(o.success ? (i.captchaKey = o.ctKey, i.veriCodeCountDown(59)) : o.feError && n.showAlert(o.feError.message || "网络开小差，请稍后再试", "知道了")))
    }))
  },
  setStdPoint: function(t, e) {
    "1" == this.options.isNewXList && this.setNormalPoint(t, e)
  },
  setNormalPoint: function(t) {
    var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
      i = arguments[2],
      o = {};
    (o = "string" == typeof e || "number" == typeof e ? {
      text: e + ""
    } : e || {}).channel = 1 == this.options.fromHuix ? "慧行小程序" : "小程序", o.trafficType = this.options.trafficType, o.tdName = this.options.tdName, n.pushEvent(t, o, i)
  },
  getNormalPoint: function() {
    return {
      channel: 1 == this.options.fromHuix ? "慧行小程序" : "小程序",
      trafficType: this.options.trafficType,
      tdName: this.options.tdName
    }
  },
  goH5Page: function(t) {
    var e = getCurrentPages(),
      i = e[e.length - 3] || {};
    i.setH5Data && i.setH5Data({
      data: t,
      backUrl: this.data.backUrl
    }), wx.navigateBack({
      delta: 2
    })
  },
  setPageData: function(t) {
    var e = this.data;
    this.data.mobile = e.mobileStart + t.detail.value + e.mobileEnd
  },
  setCertNoData: function(t) {
    var e = this.data,
      i = e.certNoPrefix,
      o = e.certNoSuffix;
    this.setData({
      certNo: i + t.detail.value + o
    })
  },
  showAccountMask: function(t) {
    var e = this,
      i = [],
      o = function() {
        2 == e.data.mobileType && (e.inputBox = e.selectComponent("#inputBox"), e.inputBox && (e.inputBox.inputArr(), e.inputBox.setData({
          valArr: ""
        })), e.setData({
          mobile: ""
        }))
      },
      a = {
        title: {
          text: "温馨提示",
          icon: "https://file.40017.cn/trainwechat/miniapp/travel-conflict-tips.png"
        },
        isSlot: !0,
        showCross: !0,
        bgCloseFn: o
      };
    if (1 == this.urlOpts.fromHuix) {
      var s = (getApp().globalData.train || {}).hxKyfwShelf,
        r = s || {},
        h = r.forget,
        u = r.originForget;
      h && u && (this.hxForgetKp = s.forget, this.hxForgetKpOrigin = s.originForget)
    }
    if (1 == this.urlOpts.fromHuix && this.hxForgetKp && this.hxForgetKp.isDemo || this.urlOpts.openKp && this.data.kp && this.data.kp.isDemo) {
      a.type = "B", 1 == this.urlOpts.fromHuix && (this.data.kp = this.hxForgetKp);
      var l = this.data.kp.TagText;
      i = [{
        type: "cancel",
        className: "custom-cancel",
        text: "重新输入",
        fn: function() {
          o()
        }
      }, {
        text: l,
        subStyle: "font-size: 20rpx; font-weight: 400; display:block;",
        className: this.data.kp._DownBtn ? "custom-confirm" : "",
        sub: this.data.kp._DownBtn || "",
        fn: function() {
          1 == e.urlOpts.fromHuix && e.hxForgetKpOrigin ? (n.setStorage("hx_cache_kyfw_shelf", e.hxForgetKpOrigin), wx.navigateBack({
            delta: 3
          })) : e.kpTemp && (m.globalData.train._buyKpRefid = 1768025027, e.kpTemp.buyKp())
        }
      }], "LY0513000109" == t ? (a.title = "账号已被锁定", this.setData({
        mobileContent: "您输错次数超过3次，账号已被锁定60分钟。您可选择稍后再试、注销账号或" + l
      }), i[0] = {
        type: "cancel",
        className: "custom-cancel",
        text: "注销账户",
        fn: function() {
          e.goLogOff("popMask")
        }
      }) : ("LY0513000104" == t || "LY0513000105" == t) && (a.title = "手机号输错" + ("LY0513000105" == t ? 2 : 1) + "次", this.setData({
        mobileContent: '您还有<span class="num-style">' + ("LY0513000105" == t ? 1 : 2) + "次</span>机会。输错超过3次账号将被锁定60分钟。为避免锁定，您可选择" + l
      }))
    } else {
      this.setData({
        mobileContent: {
          LY0513000105: '手机号输入错误，您还有<span class="num-style">1次</span>机会',
          LY0513000104: '手机号输入错误，您还有<span class="num-style">2次</span>机会',
          LY0513000109: '您的账户已被锁定<span class="num-style">60分钟</span>，请稍后再试或注销账户'
        } [t]
      }), i = "LY0513000109" == t ? [{
        style: "font-weight: bold; color: #333333;",
        text: "知道了",
        fn: function() {
          o()
        }
      }, {
        style: "font-weight: bold;",
        text: "注销账户",
        fn: function() {
          e.goLogOff("popMask")
        }
      }] : [{
        style: "font-weight: bold;",
        text: "重新输入",
        fn: function() {
          o()
        }
      }]
    }
    a.button = i, this.wxModal = this.selectComponent("#wxModal"), this.wxModal && this.wxModal.show(a)
  },
  logOffExplain: function() {
    this.logOffTemp && this.logOffTemp.show()
  },
  logOffCancel: function() {
    this.logOffTemp && this.logOffTemp.hide()
  },
  goLogOff: function(t) {
    this.addLoginPageCommonExtPoint("12306mima_quzhuxiao_click"), this.logOffCancel();
    var e = {
      sceneData: {
        OperateType: 0,
        certNo: this.options.cardNo,
        passengerName: this.options.userName,
        certType: 1
      }
    };
    if (1 == this.urlOpts.fromHuix && 1 == this.urlOpts.isUseHxFailBianjie) {
      var i = n.getStorage("hx_products_List") || "";
      e["lake:goods-shelves-forverify"] = [i]
    } else if (this.data.kp && this.data.kp.isDemo) {
      var o = JSON.parse(JSON.stringify(this.data.kp));
      o.Description = "", e["lake:goods-shelves-forverify"] = [o]
    }
    l.goShortUrl({
      shortChannel: 1 == this.options.fromHuix ? 2 : 1,
      shortCode: "0",
      shortSource: "logoff",
      shortCount: 1,
      handleSceneFlag: "3w4oy563jsf3",
      handleData: e
    })
  },
  getLogOffTip: function() {
    var t = this;
    o.default.apiPost(a.default.apiList.getConfiguration, {
      key: "CancelAccountUserTips"
    }).then((function(e) {
      var i = (e || {}).iTrainConfig;
      i && i.CancelAccountUserTips && t.setData({
        logOffTip: i.CancelAccountUserTips.split("|")
      })
    }))
  },
  faceSubmit: function() {
    var t = this;
    n.showLoading("提交中..."), this.addLoginPageCommonExtPoint("New-putongzhaohuimima-clickputongzhaohui", i({}, this.getNormalPoint(), {
      fromTab: f[this.data.pageFrom]
    }));
    var e = {
      password: this.data.newPswd,
      username: this.data.account,
      mobile: this.data.mobile,
      ctKey: this.data.ctKey,
      requestId: this.data.requestId,
      type: "face"
    };
    o.default.tRequest({
      url: a.default.apiList.passwordConfirm,
      params: e
    }).then((function(e) {
      return e ? void(e.success ? t.getConfirmResult(t.data.requestId, "face") : "LY0513000104" == e.code || "LY0513000105" == e.code || "LY0513000109" == e.code ? (n.hideLoading(), t.showAccountMask(e.code)) : (n.hideLoading(), n.showAlert(e.message || "系统异常，请稍后再试.", "我知道了"))) : (n.hideLoading(), void n.showErrMsg())
    }))
  },
  setFacialPoint: function(t) {
    var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
    e.channel = 1 == this.options.fromHuix ? "慧行小程序" : "小程序", e.trafficType = this.options.trafficType, e.tdName = this.options.tdName, n.pushEvent(t, e)
  },
  mobileFormat: function(t) {
    if (h.isMobile(t) || /^\d{1,}\*{1,}\d{1,}$/.test(t)) {
      var e = t.indexOf("*") > -1 ? 2 : 1,
        i = t.substr(0, 3),
        o = t.substr(7, 4);
      this.setData({
        mobileStart: i,
        mobileEnd: o,
        mobileType: e
      }), t = h.isMobile(t) ? u.formatMobile(t) : "", this.setData({
        mobile: t
      })
    }
  },
  getRegisterPolling: function() {
    var t = n.getH5PostData("register-h5page-backdata");
    t && 1 == t.status && (m.globalData.train || (m.globalData.train = {}), m.globalData.train.autoLoginInfo = {
      account: t.account,
      pwd: t.pwd || "**********",
      regRequestId: t.regRequestId,
      noTrigger: t.noTrigger,
      pageSource: t.pageSource
    }, r.toLoginWithParams(m.globalData.train.loginPageArgs))
  },
  addLoginPageCommonExtPoint: function(t) {
    var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
    this.addLoginPageCommonPoint && this.addLoginPageCommonPoint(t, e)
  }
});