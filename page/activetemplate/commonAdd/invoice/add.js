var e = "../../../../util/",
  t = require(e + "common.js"),
  a = require(e + "api.js"),
  n = require(e + "userInfo.js"),
  i = require(e + "util.js");
Page({
  data: {
    radioTypes: [{
      type: "2",
      name: "公司",
      checked: "true"
    }, {
      type: "3",
      name: "机关"
    }, {
      type: "1",
      name: "个人"
    }],
    invoiceType: "2",
    invoiceTitle: "",
    taxpayerNum: "",
    encryMemberId: "",
    Id: "",
    isCanEdit: !1,
    isShowLink: !1,
    isNew: !0,
    linkList: [],
    loadingShow: !1,
    hasMoreInfo: !1,
    companyTelephone: "",
    bankName: "",
    registerAddr: "",
    bankAccount: ""
  },
  onLoad: function(e) {
    var t = this;
    t.setData({
      invoiceType: e.invoiceType || "2",
      invoiceTitle: e.title || "",
      taxpayerNum: e.taxpayerNum || "",
      encryMemberId: e.memberId || "",
      Id: e.Id || "",
      registerAddr: e.SignUpAddress || "",
      companyTelephone: e.CompanyTelephone || "",
      bankName: e.BankName || "",
      bankAccount: e.BankAccount || "",
      hasMoreInfo: !!(e.SignUpAddress || e.CompanyTelephone || e.BankName || e.BankAccount)
    }), n.getUnionid((function(e) {
      t.setData({
        openId: wx.getStorageSync("tongcheng.openid"),
        unionId: wx.getStorageSync("tongcheng.unionid"),
        encryopenId: wx.getStorageSync("tongcheng.encryopenid")
      })
    })), e.invoiceType && t.setInvoiceType(e.invoiceType), e.title && e.taxpayerNum && t.setData({
      isCanEdit: !0
    }), e.title || e.taxpayerNum ? t.setData({
      isNew: !1
    }) : t.setData({
      isNew: !0
    }), t.setBtnStatus(t.data.invoiceTitle, t.data.taxpayerNum, t.data.invoiceType)
  },
  setInvoiceType: function(e) {
    for (var t = this, a = 0; a < t.data.radioTypes.length; a++) e == t.data.radioTypes[a].type ? t.data.radioTypes[a].checked = "true" : delete t.data.radioTypes[a].checked;
    t.setData({
      radioTypes: t.data.radioTypes
    })
  },
  radioChange: function(e) {
    var t = this;
    t.setData({
      invoiceType: e.detail.value
    }), t.setBtnStatus(t.data.invoiceTitle, t.data.taxpayerNum, t.data.invoiceType)
  },
  bindTitleInput: function(e) {
    var t = this;
    if (t.setData({
        invoiceTitle: e.detail.value,
        isShowLink: !0
      }), t.data.invoiceTitle) {
      var a = t.data.invoiceTitle.substring(0, 1),
        n = new RegExp("^[0-9一-龥]+$").test(a);
      console.log(n + ";" + t.data.invoiceType), n && "1" != t.data.invoiceType && t.getInvoiceQueryList(t.data.invoiceTitle)
    } else t.setData({
      linkList: [],
      isShowLink: !1
    });
    t.setBtnStatus(t.data.invoiceTitle, t.data.taxpayerNum, t.data.invoiceType)
  },
  getInvoiceQueryList: function(e) {
    var t = this;
    i.requestData({
      url: a.commonInfoUrl + "Invoice/CompanyInfos?keyword=" + e + "&OpenId=" + t.data.openId + "&encryopenId=" + t.data.encryopenId,
      data: {},
      method: "GET",
      header: {
        "content-type": "application/json"
      },
      success: function(e) {
        var a = e.data,
          n = a.Data.records || [];
        "0" == a.RspCode && n && n.length > 0 && t.data.isShowLink ? t.setData({
          linkList: n
        }) : t.setData({
          isShowLink: !1
        })
      },
      complete: function() {
        var e = setTimeout((function() {
          clearTimeout(e)
        }), 200)
      }
    })
  },
  selectTitle: function(e) {
    var t = this,
      a = e.currentTarget.dataset.title,
      n = e.currentTarget.dataset.taxpayernum;
    t.setData({
      invoiceTitle: a,
      taxpayerNum: n,
      isShowLink: !1,
      linkList: []
    }), t.setBtnStatus(t.data.invoiceTitle, t.data.taxpayerNum, t.data.invoiceType)
  },
  closeSelect: function(e) {
    if ("page" == e.target.dataset.id) {
      var t = this;
      t.setData({
        isShowLink: !1,
        linkList: []
      }), t.setBtnStatus(t.data.invoiceTitle, t.data.taxpayerNum, t.data.invoiceType)
    }
  },
  deletTxt: function() {
    var e = this;
    e.setData({
      invoiceTitle: "",
      taxpayerNum: "",
      isShowLink: !1,
      linkList: []
    }), e.setBtnStatus(e.data.invoiceTitle, e.data.taxpayerNum, e.data.invoiceType)
  },
  bindIdentFocus: function() {
    this.setData({
      linkList: [],
      isShowLink: !1
    })
  },
  bindIdentInput: function(e) {
    var t = this;
    t.setData({
      taxpayerNum: e.detail.value,
      linkList: [],
      isShowLink: !1
    }), t.setBtnStatus(t.data.invoiceTitle, t.data.taxpayerNum, t.data.invoiceType)
  },
  setBtnStatus: function(e, t, a) {
    console.log(a);
    var n = this,
      i = t,
      o = e;
    null != e && (o = e.replace(/\s/g, "")), null != t && (i = t.replace(/\s/g, "")), 2 == a ? o && i ? n.setData({
      isCanEdit: !0
    }) : n.setData({
      isCanEdit: !1
    }) : o ? n.setData({
      isCanEdit: !0
    }) : n.setData({
      isCanEdit: !1
    })
  },
  submit: function() {
    var e = this;
    if (e.data.invoiceTitle) {
      if ("2" == e.data.invoiceType) {
        if (!e.data.taxpayerNum) return void e.showtoast("纳税人识别号不能为空", "none");
        if (e.data.taxpayerNum.length < 15) return void e.showtoast("请输入正确的纳税人识别号", "none")
      }!(e.data.registerAddr || e.data.companyTelephone || e.data.bankName || e.data.bankAccount) || e.data.registerAddr && e.data.companyTelephone && e.data.bankName && e.data.bankAccount ? ("1" == e.data.invoiceType && e.setData({
        taxpayerNum: " "
      }), e.setData({
        loadingShow: !0
      }), e.data.isNew ? e.addInv(!0) : e.addInv(!1)) : e.showtoast("请输入完整的更多发票信息或者不填写更多发票信息", "none")
    } else e.showtoast("发票抬头不能为空", "none")
  },
  addInv: function(e) {
    var t, n = this;
    t = e ? a.commonInfoUrl + "Invoice/AddInvoice" : a.commonInfoUrl + "Invoice/EditInvoice", console.log("纳税人识别号：" + n.data.taxpayerNum), i.requestData({
      url: t,
      data: {
        Id: n.data.Id,
        MemberId: n.data.encryMemberId,
        OpenId: n.data.openId,
        unionId: n.data.unionId,
        encryopenId: n.data.encryopenId,
        Type: n.data.invoiceType || "2",
        Title: n.data.invoiceTitle,
        TaxpayerNum: n.data.taxpayerNum,
        SignUpAddress: n.data.registerAddr,
        CompanyTelephone: n.data.companyTelephone,
        BankName: n.data.bankName,
        BankAccount: n.data.bankAccount
      },
      method: "POST",
      header: {
        "content-type": "application/json"
      },
      success: function(e) {
        var t = e.data;
        "0" == t.RspCode ? n.goback() : (n.setData({
          loadingShow: !1
        }), n.showtoast(t.Message, "none"))
      },
      complete: function() {
        setTimeout((function() {
          n.setData({
            loadingShow: !1
          })
        }), 1e3)
      }
    })
  },
  deleteInv: function(e) {
    var a = this;
    t.ev("page/activetemplate/commonAdd/contact/add", 2e3, "发票抬头", "^点击^删除发票抬头^内页^", "微信同程入口-我的-小程序", "常用信息"), t.alert("确认要删除发票抬头么", "", !0, "取消", "", (function(e) {
      e.confirm && (a.showtoast("删除中...", "none"), a.deleteRequest())
    }))
  },
  deleteRequest: function(e) {
    var t = this;
    i.requestData({
      url: a.commonInfoUrl + "Invoice/DeleteInvoice",
      data: {
        encryMemberId: t.data.encryMemberId,
        openId: t.data.openId,
        encryopenId: t.data.encryopenId,
        invoiceId: t.data.Id
      },
      method: "POST",
      header: {
        "content-type": "application/json"
      },
      success: function(e) {
        var a = e.data;
        "0" == a.RspCode ? t.goback() : t.showtoast(a.Message, "none")
      },
      complete: function() {
        setTimeout((function() {
          wx.hideLoading()
        }), 1e3)
      }
    })
  },
  goback: function() {
    setTimeout((function() {
      var e = getCurrentPages();
      e[e.length - 1], e[e.length - 2].setData({
        showBottom: "showAni",
        showBottomText: "更新成功",
        isNeedRefresh: !0
      }), wx.navigateBack()
    }), 300)
  },
  showtoast: function(e, t) {
    wx.showToast({
      title: e,
      icon: t,
      duration: 1500
    })
  },
  bindAddrInput: function(e) {
    console.log(e), this.setData({
      registerAddr: e.detail.value
    })
  },
  bindTelephoneInput: function(e) {
    this.setData({
      companyTelephone: e.detail.value
    })
  },
  bindBankNameInput: function(e) {
    this.setData({
      bankName: e.detail.value
    })
  },
  bindAccountInput: function(e) {
    this.setData({
      bankAccount: e.detail.value
    })
  },
  changeInvoice: function() {
    this.data.hasMoreInfo ? this.setData({
      hasMoreInfo: !1
    }) : this.setData({
      hasMoreInfo: !0
    })
  }
});