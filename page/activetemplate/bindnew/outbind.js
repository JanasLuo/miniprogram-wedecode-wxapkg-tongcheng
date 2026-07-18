var e = require("../../../util/userInfo"),
  t = (require("../../../util/api"), require("../../../util/util")),
  a = require("../../../util/common"),
  n = -1;
Page({
  data: {
    mobileShow: "",
    MileBalance: null,
    ElongBalance: null,
    mindObj: null,
    fromType: 0,
    state: 0,
    isvalidateCode: !1,
    validateCode: "",
    getCodeText: "获取验证码",
    iscounting: !1,
    cangetCode: !0,
    cansubmit: !1
  },
  onLoad: function(e) {
    this.setData({
      fromType: "1" == e.fromType ? 1 : 0,
      mobileShow: e.mobile
    }), this.initData(), "1" == e.fromType ? wx.setNavigationBarTitle({
      title: "注销提醒"
    }) : wx.setNavigationBarTitle({
      title: "解绑提醒"
    })
  },
  initData: function() {
    var a = this;
    e.getUnionid((function(e, n, o, i) {
      t.requestData({
        url: "https://wx.17u.cn/xcxpubapi/member/userinfobymobile_ext",
        header: {
          "Content-Type": "application/json",
          sectoken: i
        },
        data: {
          openId: n,
          unionId: e,
          aesOpenId: wx.getStorageSync("tongcheng.aesOpenId"),
          aesUnionId: wx.getStorageSync("tongcheng.aesUnionId"),
          mobile: a.data.mobileShow
        },
        method: "POST",
        success: function(e) {
          a.setData({
            MileBalance: e.data.Data.MileBalance,
            ElongBalance: e.data.Data.ElongBalance,
            GradeName: e.data.Data.GradeName,
            IsBlackCard: e.data.Data.IsBlackCard
          })
        }
      })
    }))
  },
  confirm: function() {
    this.sendCode()
  },
  sendCode: function() {
    var e = this,
      t = this.sendvalidateCode();
    t && t.then((function(t) {
      t && (e.sendCodeSuccess(), e.showmsgbox())
    }))
  },
  showmsgbox: function() {
    this.setData({
      isvalidateCode: !0
    })
  },
  hidemsgbox: function() {
    this.setData({
      isvalidateCode: !1
    })
  },
  codeInput: function(e) {
    var t = this;
    this.setData({
      validateCode: e.detail.value
    }, (function() {
      t.data.validateCode && t.data.validateCode.length >= 4 ? t.setData({
        cansubmit: !0
      }) : t.setData({
        cansubmit: !1
      })
    }))
  },
  sendvalidateCode: function() {
    if (!this.data.iscounting) {
      var n = this;
      return new Promise((function(o) {
        e.getUnionid((function(e, i, s, d) {
          t.requestData({
            url: "https://wx.17u.cn/xcxpubapi/member/sendmessge_ext",
            header: {
              "Content-Type": "application/json",
              sectoken: d
            },
            data: {
              openId: i,
              unionId: e,
              encryopenId: wx.getStorageSync("tongcheng.encryopenid") || "",
              aesOpenId: wx.getStorageSync("tongcheng.aesOpenId"),
              aesUnionId: wx.getStorageSync("tongcheng.aesUnionId"),
              mobile: n.data.mobileShow
            },
            method: "POST",
            success: function(e) {
              e.data.Data.IsSuccess ? o(!0) : (a.alert(e.data.Data.ErrMsg || "发送验证码失败，请稍后重试"), o(!1))
            }
          })
        }))
      }))
    }
    this.showmsgbox()
  },
  submit: function() {
    0 == this.data.fromType ? this.outbindflow() : 1 == this.data.fromType && this.loutoutflow()
  },
  loutoutflow: function() {
    var n = this;
    e.getUnionid((function(e, o, i, s) {
      t.requestData({
        url: "https://wx.17u.cn/xcxpubapi/member/cancelbymobile_ext",
        header: {
          "Content-Type": "application/json",
          sectoken: s
        },
        data: {
          openId: o,
          unionId: e,
          encryopenId: wx.getStorageSync("tongcheng.encryopenid") || "",
          aesOpenId: wx.getStorageSync("tongcheng.aesOpenId"),
          aesUnionId: wx.getStorageSync("tongcheng.aesUnionId"),
          mobile: n.data.mobileShow,
          validateCode: n.data.validateCode
        },
        method: "POST",
        success: function(e) {
          e.data.Data.IsSuccess ? (n.hidemsgbox(), n.setData({
            state: 1
          })) : a.alert(e.data.Data.ErrMsg)
        }
      })
    }))
  },
  outbindflow: function() {
    var n = this;
    e.getUnionid((function(e, o, i, s) {
      t.requestData({
        url: "https://wx.17u.cn/xcxpubapi/member/outbindbymobile_ext",
        header: {
          "Content-Type": "application/json",
          sectoken: s
        },
        data: {
          openId: o,
          unionId: e,
          encryopenId: wx.getStorageSync("tongcheng.encryopenid") || "",
          aesOpenId: wx.getStorageSync("tongcheng.aesOpenId"),
          aesUnionId: wx.getStorageSync("tongcheng.aesUnionId"),
          mobile: n.data.mobileShow,
          validateCode: n.data.validateCode
        },
        method: "POST",
        success: function(e) {
          e.data.Data.IsSuccess ? (n.hidemsgbox(), n.setData({
            state: 1
          })) : a.alert(e.data.Data.ErrMsg)
        }
      })
    }))
  },
  sendCodeSuccess: function() {
    var e = this,
      t = this;
    console.log("sendCodeSuccess");
    var a = 30,
      o = function() {
        var n = "重新获取(".concat(a, ")");
        e.data.validateMobile, t.setData({
          getCodeText: n,
          iscounting: !0
        })
      };
    o(), n = setInterval((function() {
      --a > 0 ? o() : (clearInterval(n), e.data.validateMobile, t.setData({
        getCodeText: "获取验证码",
        iscounting: !1
      }))
    }), 1e3)
  },
  rebindpage: function() {
    wx.navigateBack({
      delta: 2
    })
  }
});