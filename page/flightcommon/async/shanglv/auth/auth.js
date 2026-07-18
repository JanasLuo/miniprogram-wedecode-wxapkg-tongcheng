var t = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var a = arguments[e];
      for (var i in a) Object.prototype.hasOwnProperty.call(a, i) && (t[i] = a[i])
    }
    return t
  },
  e = require("../../../components/base/common/utils"),
  a = require("../../../util/request"),
  i = require("../../../components/business/passenger/scripts/utils.js"),
  n = require("../../../wk/index").WuKongJS;
Component({
  fuzzyTimer: null,
  properties: {
    passenger: {
      type: Object,
      value: {
        name: "",
        isMe: !1,
        certNo: ""
      }
    },
    sceneId: {
      type: String,
      value: "2000020106"
    },
    show: {
      type: Boolean,
      value: !1,
      observer: function(t, e) {
        t && this.init()
      }
    },
    wkInfo: {
      type: Object,
      value: {}
    }
  },
  data: {
    userInfo: {},
    config: {},
    invoiceList: [],
    agreementList: [],
    maxHeight: 0,
    companyName: "",
    companyNo: "",
    userName: "",
    certNo: "",
    showBeneficiary: !1,
    fuzzySearch: [],
    pop: {
      status: 1,
      position: "bottom"
    },
    currentRule: {},
    isSubmiting: !1,
    isAuth: !1
  },
  attached: function() {
    var t = wx.tcUtil.getUser();
    this.setData({
      userInfo: t,
      maxHeight: Math.floor(.9 * (0, e.getClientHeightRpx)())
    }), this.getConfig()
  },
  methods: {
    init: function() {
      var t = this.data.passenger;
      t && t.name && t.certNo && t.name.indexOf("*") < 0 && t.certNo.indexOf("*") < 0 ? this.setData({
        showBeneficiary: !0,
        userName: t.name,
        certNo: t.certNo
      }) : this.setData({
        showBeneficiary: !1,
        userName: "",
        certNo: ""
      }), this.changePop(1), this.sendEvent({
        actionName: "弹窗曝光",
        actionCode: "tcbg",
        extra: "是否本人[" + this.data.passenger.isMe + "]^refid[" + this.data.sceneId + "]"
      })
    },
    getConfig: function() {
      var t = this;
      (0, a.request)({
        url: "https://wx.17u.cn/flightactivityapi/shanglv/xcx/popConfig",
        method: "POST",
        data: {
          channel: 852,
          unionId: this.data.userInfo.unionId,
          certSceneId: this.data.sceneId,
          pageSize: 1
        },
        success: function(e) {
          if (e && e.data && e.data.success) {
            var a = e.data.data || {};
            t.setData({
              agreementList: a.btAgreementList || [],
              invoiceList: a.invoiceList || [],
              config: a.elementConfigVO || {}
            }), t.data.invoiceList.length && t.setData({
              companyName: t.data.invoiceList[0].companyName,
              companyNo: t.data.invoiceList[0].companyTax
            }), t.sendEvent({
              actionName: "请求发票",
              actionCode: "qqfp",
              extra: "有无发票[" + (t.data.invoiceList.length ? "有" : "无") + "]^refid[" + t.data.sceneId + "]"
            })
          }
        }
      })
    },
    closePop: function() {
      this.triggerEvent("close", {
        isAuth: this.data.isAuth
      })
    },
    handleInput: function(t) {
      var e = t.currentTarget.dataset.type,
        a = (t.detail.value || "").trim();
      this.setData(function(t, e, a) {
        return e in t ? Object.defineProperty(t, e, {
          value: a,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : t[e] = a, t
      }({}, e, a)), "companyName" == e && this.getCompany(a)
    },
    notMeClick: function() {
      this.setData({
        showBeneficiary: !this.data.showBeneficiary
      })
    },
    ruleClick: function(t) {
      var e = t.currentTarget.dataset.item || {};
      this.setData({
        currentRule: e
      }), this.changePop(2)
    },
    changePop: function(t) {
      this.setData({
        pop: {
          status: t,
          position: 3 == t ? "center" : "bottom"
        }
      })
    },
    closeRulePop: function() {
      this.changePop(1)
    },
    resetFuzzySearch: function() {
      this.setData({
        fuzzySearch: []
      })
    },
    getCompany: function(t) {
      var e = this;
      this.fuzzyTimer && clearTimeout(this.fuzzyTimer), this.fuzzyTimer = setTimeout((function() {
        t ? (0, a.request)({
          url: "https://wx.17u.cn/flightactivityapi/shanglv/queryCompanyNo",
          method: "POST",
          data: {
            keyword: t,
            maxPageSize: 10
          },
          success: function(t) {
            console.log(t), t && t.data && t.data.success ? e.setData({
              fuzzySearch: t.data.data || []
            }) : e.resetFuzzySearch()
          },
          fail: function(t) {
            e.resetFuzzySearch()
          }
        }) : e.resetFuzzySearch()
      }), 500)
    },
    setCompany: function(t) {
      var e = this,
        a = t.currentTarget.dataset.company || {};
      setTimeout((function() {
        e.setData({
          companyName: a.ci_name,
          companyNo: a.ci_tyshxydm,
          fuzzySearch: []
        })
      }), 100)
    },
    handFuzzyOutClick: function(t) {
      this.resetFuzzySearch()
    },
    sumitAuth: function() {
      var t = this,
        e = this.submitVerify();
      return e ? void wx.showToast({
        title: e,
        icon: "none"
      }) : void(this.data.isSubmiting || (this.data.isSubmiting = !0, wx.showLoading({
        title: "提交中"
      }), this.sendEvent({
        actionName: "点击提交",
        actionCode: "djtj",
        extra: "有无发票[" + (this.data.invoiceList.length ? "有" : "无") + "]^是否本人[" + this.data.passenger.isMe + "]^refid[" + this.data.sceneId + "]"
      }), (0, a.request)({
        url: "https://wx.17u.cn/flightactivityapi/shanglv/xcx/popAuth",
        method: "POST",
        data: {
          channel: 852,
          unionId: this.data.userInfo.unionId,
          refId: this.data.sceneId,
          companyName: this.data.companyName,
          taxpayerNumber: this.data.companyNo,
          benefitsName: this.data.userName,
          benefitsCertNo: this.data.certNo,
          billAuthCertFlag: !1
        },
        success: function(e) {
          t.data.isSubmiting = !1, wx.hideLoading(), e && e.data && e.data.success ? (t.setData({
            isAuth: !0
          }), t.changePop(3)) : (t.closePop(), wx.showToast({
            title: "认证失败，之后再试试吧",
            icon: "none"
          }))
        },
        fail: function(e) {
          t.data.isSubmiting = !1, wx.hideLoading(), t.closePop(), wx.showToast({
            title: "认证失败，之后再试试吧",
            icon: "none"
          })
        }
      })))
    },
    submitVerify: function() {
      return this.data.companyName ? this.data.companyName.length < 4 || this.data.companyName.length > 50 ? "请输入正确的公司名称" : this.data.companyNo ? this.data.companyNo.length < 15 || this.data.companyNo.length > 20 ? "请输入正确的纳税人识别号" : this.data.userName ? this.data.userName.length < 2 || this.data.userName.length > 18 || !/^[a-z·\u4e00-\u9fa5]+$/i.test(this.data.userName) ? "请输入正确的权益人姓名" : this.data.certNo ? i.isIDCard(this.data.certNo) ? new RegExp("^[a-zA-Z一-龥]+$").test(this.data.userName) ? "" : "姓名只能包含中文或者英文，不能有空格、符号等特殊字符!" : "请输入正确的身份证号" : "请输入身份证号" : "请输入权益人姓名" : "请输入纳税人识别号" : "请输入公司名称"
    },
    sendEvent: function(e) {
      n.sendEvent2(Object.assign({}, t({
        projectName: "国内机票",
        projectId: "1",
        rootPageName: "商旅浮层",
        rootPageCode: "slfc",
        subPageName: "火车票商旅浮层",
        subPageCode: "hcslfc"
      }, e), this.data.wkInfo))
    }
  }
});