function e(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var t = e(require("../../../../mergeTraincommon/new/script/reqService")),
  i = e(require("../../../../mergeTraincommon/new/script/api")),
  a = require("../../../../mergeTraincommon/script/tUtil.js"),
  s = require("../../../12306/helper.js"),
  o = require("../../../../mergeTraincommon/script/codeVerify"),
  n = require("../../../../mergeTraincommon/new/script/masterFlow"),
  r = getApp();
Component({
  properties: {
    certNo: {
      type: String,
      value: ""
    },
    passengerName: {
      type: String,
      value: ""
    },
    isLogOff: {
      type: Boolean,
      value: !1,
      observer: function(e) {
        !0 === e && (this.logOffTemp = this.selectComponent("#logoffTemp"))
      }
    },
    showFindPswd: {
      type: Boolean,
      value: !1
    },
    mobile: {
      type: String,
      value: ""
    },
    useComponentName: {
      type: String,
      value: ""
    }
  },
  data: {
    newUi: !1,
    type: 1,
    failCodeTips: "",
    comboForH6: !1,
    hasComboH6Data: !1,
    openKp: 0,
    isUseShelfSku: "",
    isUseHxFailBianjie: "",
    logOffTip: [],
    hxProductsList: null
  },
  methods: {
    init: function(e) {
      var s = this;
      this.errorRef = e.errorRef || "", this.setData({
        newUi: e.newUi,
        pageRef: e.pageRef,
        type: e.type || 1,
        comboForH6: e.comboForH6,
        isNewXList: e.isNewXList,
        failCodeTips: this.setFailCodeTips(e.code, e.type),
        urlOpts: e.urlOpts,
        code: e.code || "",
        errorInfo: "",
        isFromHuix: +e.isFromHuix || 0,
        backUrl: e.backUrl || "",
        productType: e.productType,
        hxDetails: e.hxDetails,
        isUseShelfSku: e.isUseShelfSku,
        isUseHxFailBianjie: e.urlOpts.isUseHxFailBianjie
      }), e.step && (this.step = e.step), this.data.showFindPswd && a.pushEvent("zcsb-zhmm", {
        code: this.data.code
      }), this.data.comboForH6 && this.setComboForH6(), 0 == e.openKp || e.urlOpts.pswErrRelogin || (this.setData({
        openKp: e.openKp
      }), this.ishasKp()), t.default.apiPost(i.default.apiList.getConfiguration, {
        key: "CancelAccountUserTips"
      }).then((function(e) {
        var t = (e || {}).iTrainConfig;
        t && t.CancelAccountUserTips && s.setData({
          logOffTip: t.CancelAccountUserTips.split("|")
        })
      }))
    },
    setFailCodeTips: function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "999",
        t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
        i = 1 == t ? {
          1208: "验证码输入错误，12306注册失败",
          400: "由于网络超时，12306注册失败",
          1214: "验证码无效，12306注册失败",
          1306: "由于证件号已被注册，12306注册失败",
          1200: "由于系统超时，12306注册失败",
          999: "由于发生未知错误，12306注册失败",
          1303: "由于证件非法，12306注册失败",
          1307: "由于手机号已被注册，12306注册失败",
          1309: "由于邮箱已被注册，12306注册失败",
          1212: "验证码已失效，12306注册失败"
        } : {
          101: "网络开小差，请稍后再试",
          1210: "网络开小差，请稍后再试，为避免影响出行，建议您选择免账号购票",
          1208: "验证码输入错误，12306找回密码失败",
          1402: "输入的手机号或证件号不正确，找回失败",
          1404: "由于信息有误，12306找回密码失败",
          1408: "手机号未核验，找回失败，建议您使用注册邮箱找回或在车站注销后重新注册",
          1310: "验证码获取次数超限，请明日再试",
          400: "由于网络超时，12306找回密码失败",
          1403: "12306找回密码错误",
          999: "由于发生未知错误，12306找回失败",
          self001: "找回密码失败，请检查电子邮箱及证件号信息",
          1418: "手机号多次输错，60分钟内不可再找回密码",
          1419: "新旧密码不能相同",
          1420: "手机号错误，找回密码失败"
        },
        a = i[e];
      return "setNewPwd" == this.data.pageRef ? a || this.data.errorInfo || "您的新密码设置失败" : a || (1 == t ? "由于发生未知错误，12306注册失败" : "由于发生未知错误，12306找回失败")
    },
    setComboForH6: function() {
      var e = this.data.urlOpts,
        t = void 0;
      try {
        t = JSON.parse(decodeURIComponent(e.combo)), this.setData({
          hasComboH6Data: !0
        })
      } catch (e) {
        t = {}
      }
      var i = {};
      i.TagMsg = t.tagMsg || t.TagMsg, i.Title = t.comboTitle || t.Title;
      var s = 0;
      try {
        s = t.voucherCombo || 0
      } catch (e) {}
      this.setData({
        "newFreeAcc.pageTitle": t.mainTitle || t.MainTitle,
        "newFreeAcc.pageEntryMsg": t.entryMsg || t.EntryMsg,
        "newFreeAcc.pagePrice": e.comboPrice || t.TotalPrice,
        "newFreeAcc.pageTags": i,
        "newFreeAcc.comboForH6": 1,
        "newFreeAcc.discount": s,
        "newFreeAcc.rightBtn": t.RightBtnText || "去购票"
      });
      var o = 1 == this.data.type ? "注册失败" : "找回密码失败",
        n = this.step;
      a.pushEvent("wx-std12306miandenglu-show", {
        pageName: o,
        step: n
      }), "facialFaill" != this.errorRef || 2 != this.data.newFreeAcc.pageType && 4 != this.data.newFreeAcc.pageType || a.pushEvent("renlianzhaohuimimashezhixinmima-shibaiye-miandenglu-show")
    },
    freeAccBtn: function() {
      var e = this.data.type;
      "facialFaill" == this.errorRef && a.pushEvent("renlianzhaohuimimashezhixinmima-shibaiye-miandenglu-click"), a.pushEvent(1 == e ? "12306zhuceshibai-h3-mianzhanghaogoupiao-click" : "12306zhaohuimimashibai-h3-mianzhanghaogoupiao-click", {
        step: this.step
      }), this.freeAccBuy()
    },
    freeAccBuy: function() {
      return this.data.comboForH6 ? void this.h6backTrainbook(null, this.step) : void 0
    },
    reTry: function() {
      this.triggerEvent("reTry")
    },
    goLogOff: function(e) {
      this.logOffTemp.hide();
      var t = {
        sceneData: {
          OperateType: 0,
          certNo: this.data.certNo.replace(/\s/g, ""),
          passengerName: this.data.passengerName,
          certType: 1
        }
      };
      if (1 == this.data.isFromHuix && 1 == this.data.isUseHxFailBianjie) {
        var i = this.data.hxSkuItem;
        t["lake:goods-shelves-forverify"] = [i]
      } else if (this.kp && this.kp.isDemo) {
        var s = JSON.parse(JSON.stringify(this.kp));
        s.Description = "", t["lake:goods-shelves-forverify"] = [s]
      }
      o.goShortUrl({
        shortChannel: 1 == this.data.isFromHuix ? 2 : 1,
        shortCode: "0",
        shortSource: "logoff",
        shortCount: 1,
        handleSceneFlag: "3w4oy563jsf3",
        handleData: t
      });
      var n = "zcsb-zxfa-click";
      e && 1 == e.currentTarget.dataset.pop && (n = "zcsb-zxtc-click"), a.pushEvent(n, {
        channel: 1 == this.data.isFromHuix ? "慧行小程序" : "小程序"
      })
    },
    h6backTrainbook: function(e, t) {
      var i = void 0,
        o = r.globalData.LoginShelfProduct || {};
      if (this.data.isNewXList) i = a.findPageUrlAt("/mergeTrain/detail/detail");
      else if ("3" == this.data.urlOpts.buyTicketType) {
        i = a.findPageUrlAt("/bookFirst/bookFirst");
        var h = getCurrentPages();
        this.bookPage = i > -1 ? h[i] : "", e && this.bookPage && this.bookPage.verifyNotice({
          detail: o
        }, t)
      }
      var c = [{
        key: "skuCode",
        value: o.skuCode
      }, {
        key: "buyTicketType",
        value: 3
      }];
      if (s.setCheckKpToBookUrl(c), n.replaceSeatPasswayShelfProduct(decodeURIComponent(this.data.urlOpts.trainId), decodeURIComponent(this.data.urlOpts.seatName), 3, o), this.data.isNewXList) {
        var l = 1 == this.data.type ? 4 : 5;
        if (e ? l = t ? 1 == t ? 9 : 10 : 1 == this.data.type ? 7 : 14 : t && (l = 1 == t ? 11 : 12), this.setLoginBtnCode(l), !e) {
          var p = 1 == this.data.type ? "注册失败" : "找回密码失败";
          a.pushEvent("wx-std12306miandenglu-select", {
            pageName: p
          })
        }
      }
      if (i > -1) {
        var u = getCurrentPages();
        wx.navigateBack({
          delta: u.length - i - 1
        })
      } else a.showToast("非法路径")
    },
    setLoginBtnCode: function(e) {
      a.setStorage(s.login_btn_code, e)
    },
    goLogin: function() {
      if ("12306kp" != this.data.urlOpts.pageFrom)
        if (1 == this.data.isFromHuix) this.goH5Page();
        else {
          s.toLoginWithParams(r.globalData.train.loginPageArgs);
          var e = "1306" == this.data.code ? "zhengjianhaoyizhucetishi-denglu-click" : "shoujihaoyizhucetishi-denglu-click";
          a.pushEvent(e)
        }
      else this.goH5Page("login")
    },
    makePhone: function() {
      wx.makePhoneCall({
        phoneNumber: "12306"
      });
      var e = "1306" == this.data.code ? "zhengjianhaoyizhucetishi-12306kefu-click" : "shoujihaoyizhucetishi-12306kefu-click";
      a.pushEvent(e)
    },
    goH5Page: function(e) {
      var t = getCurrentPages(),
        i = t[t.length - 2] || {};
      i.setH5Data && i.setH5Data({
        data: e || "",
        backUrl: this.data.backUrl
      }), wx.navigateBack({
        delta: 1
      })
    },
    ishasKp: function() {
      this.selectComponent("#kpTemp").init(null, 3)
    },
    setKp: function(e) {
      this.kp = e.detail;
      var t = 1 == this.data.type ? "注册失败" : "找回失败";
      a.pushEvent("zg-yindaomianheyan-show", {
        scene: t,
        step: this.step
      })
    },
    buyKp: function(e) {
      this.h6backTrainbook(e, this.step);
      var t = 1 == this.data.type ? "注册失败" : "找回失败";
      a.pushEvent("zg-yindaomianheyan-click", {
        scene: t,
        step: this.step
      })
    },
    goFind: function() {
      var e = "/page/mergeTrain/12306/forgetpswd/forgetpswd?openKp=" + this.data.openKp + "&cardNo=" + this.data.certNo.replace(/\s/g, "") + "&phone=" + this.data.mobile;
      1 == this.data.isFromHuix && (e += "&fromHuix=1&productType=" + this.data.productType + "&hxDetails=" + this.data.hxDetails + "&isUseShelfSku=" + this.data.isUseShelfSku + "&isUseHxFailBianjie=" + this.data.isUseHxFailBianjie + "&backUrl=" + this.data.backUrl + "&hxFailType=1"), wx.redirectTo({
        url: e
      })
    },
    logOffExplain: function() {
      a.pushEvent("zcsb-zxtxxi-click", {
        channel: 1 == this.data.isFromHuix ? "慧行小程序" : "小程序"
      }), this.logOffTemp.show()
    },
    logOffCancel: function() {
      this.logOffTemp.hide()
    },
    setHxShelf: function(e) {
      e && e.detail && this.setData({
        hxProductsList: e.detail.originForget
      })
    }
  }
});