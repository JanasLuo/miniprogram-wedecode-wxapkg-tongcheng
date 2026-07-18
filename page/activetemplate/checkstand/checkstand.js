var e, a = "../../../util/",
  t = require(a + "userInfo.js"),
  r = require(a + "api.js"),
  c = require(a + "common.js"),
  n = require(a + "util.js");
getApp();
Page({
  data: {
    countdown: "",
    netSuccess: !0,
    orderInfo: {},
    ProjectId: "",
    ProjectSerialId: "",
    MemberId: "",
    loadingShow: !0,
    IsWxAppOrderPage: 0,
    OrderDetailUrl: "",
    timeDown: !1,
    tiptext: {},
    errMsg: ""
  },
  changeTime: function(a) {
    var t, r, c, n = this;
    if (a > 0) {
      t = parseInt(a / 1e3 / 60 / 60 % 60), r = (r = parseInt(a / 1e3 / 60 % 60)) < 10 ? "0" + r : r, c = (c = parseInt(a / 1e3 % 60)) < 10 ? "0" + c : c, a -= 1e3;
      var o = (t = t < 10 ? "0" + t : t).toString() + r.toString() + c.toString();
      n.setData({
        countdown: o
      }), e = setTimeout((function() {
        n.changeTime(a)
      }), 1e3)
    } else clearTimeout(e), n.setData({
      countdown: "000000",
      timeDown: !0
    }, (function() {
      n.handleTimeDone()
    }))
  },
  handleTimeDone: function() {
    var e = this;
    wx.showModal({
      title: "支付失败",
      content: "支付时间已过期",
      confirmText: "查看订单",
      cancelText: "弹框关闭",
      success: function(a) {
        a.confirm ? (1 == e.data.IsWxAppOrderPage && wx.redirectTo({
          url: e.data.OrderDetailUrl
        }), 0 == e.data.IsWxAppOrderPage && wx.redirectTo({
          url: "/page/home/webview/webview?src=" + encodeURIComponent(e.data.OrderDetailUrl)
        })) : a.cancel && console.log("用户点击取消")
      }
    })
  },
  GetPayOrderDetail: function(e, a, c, o) {
    t.getOpenid((function(t, d) {
      n.requestData({
        url: r.GetPayOrderDetail,
        data: {
          OpenId: t,
          ProjectId: e,
          ProjectSerialId: a,
          EncryptOpenId: d,
          MemberId: c
        },
        header: {
          "Content-Type": "application/json"
        },
        method: "POST",
        success: function(e) {
          "function" == typeof o && o(e.data)
        }
      })
    }))
  },
  payLock: !0,
  wxapppay: function() {
    var e = this;
    this.payLock ? (this.payLock = !1, wx.showToast({
      icon: "loading",
      mask: !0
    }), t.getOpenid((function(a, t) {
      n.requestData({
        url: r.wxapppay,
        data: {
          OpenId: a,
          ProjectId: e.data.ProjectId,
          ProjectSerialId: e.data.ProjectSerialId,
          EncryptOpenId: t,
          MemberId: e.data.MemberId
        },
        header: {
          "Content-Type": "application/json"
        },
        method: "POST",
        success: function(a) {
          if (0 == a.data.RspCode) {
            var t = "requestPayment";
            1 == a.data.Data.VideoIdPay && (t = "requestOrderPayment"), wx[t]({
              timeStamp: a.data.Data.TimeStamp,
              nonceStr: a.data.Data.NonceStr,
              package: a.data.Data.Package,
              signType: a.data.Data.SignType,
              paySign: a.data.Data.Sign,
              success: function() {
                c.savePrepayid(a.data.Data.Package.replace("prepay_id=", ""), e.data.ProjectId, e.data.ProjectSerialId), c.ev("page/activetemplate/checkstand/checkstand", "2000", "公共收银台", "^项目ID:".concat(e.data.ProjectId, "^项目订单号:").concat(e.data.ProjectSerialId, "^支付状态:1^^"), "微信小程序-公共收银台", "支付按钮点击"), 1 == e.data.IsWxAppOrderPage && wx.redirectTo({
                  url: e.data.OrderDetailUrl
                }), 0 == e.data.IsWxAppOrderPage && wx.redirectTo({
                  url: "/page/home/webview/webview?src=" + encodeURIComponent(e.data.OrderDetailUrl)
                }), e.payLock = !0
              },
              fail: function(a) {
                a.errMsg.indexOf("requestPayment:fail") >= 0 && "requestPayment:fail cancel" != a.errMsg && (1 == e.data.IsWxAppOrderPage && wx.redirectTo({
                  url: e.data.OrderDetailUrl
                }), 0 == e.data.IsWxAppOrderPage && wx.redirectTo({
                  url: "/page/home/webview/webview?src=" + encodeURIComponent(e.data.OrderDetailUrl)
                })), e.payLock = !0, a.errMsg.indexOf("requestPayment:fail cancel") > -1 ? c.ev("page/activetemplate/checkstand/checkstand", "2000", "公共收银台", "^项目ID:".concat(e.data.ProjectId, "^项目订单号:").concat(e.data.ProjectSerialId, "^支付状态:2^^"), "微信小程序-公共收银台", "支付按钮点击") : a.errMsg.indexOf("requestPayment:fail") > -1 && c.ev("page/activetemplate/checkstand/checkstand", "2000", "公共收银台", "^项目ID:".concat(e.data.ProjectId, "^项目订单号:").concat(e.data.ProjectSerialId, "^支付状态:3^失败原因:").concat(a.errMsg, "^"), "微信小程序-公共收银台", "支付按钮点击")
              }
            })
          } else wx.showModal({
            title: "支付失败",
            content: a.data.Message,
            showCancel: !1,
            confirmText: "返回订单",
            success: function() {
              1 == e.data.IsWxAppOrderPage && wx.redirectTo({
                url: e.data.OrderDetailUrl
              }), 0 == e.data.IsWxAppOrderPage && wx.redirectTo({
                url: "/page/home/webview/webview?src=" + encodeURIComponent(e.data.OrderDetailUrl)
              })
            }
          }), e.payLock = !0, c.ev("page/activetemplate/checkstand/checkstand", "2000", "公共收银台", "^项目ID:".concat(e.data.ProjectId, "^项目订单号:").concat(e.data.ProjectSerialId, "^支付状态:3^失败原因:").concat(a.data.Message, "^"), "微信小程序-公共收银台", "支付按钮点击")
        },
        fail: function() {
          e.payLock = !0
        },
        complete: function() {
          wx.hideToast()
        }
      })
    }), (function() {
      wx.hideToast(), e.payLock = !0
    }))) : console.log("test:支付已锁")
  },
  returnOrder: function() {
    wx.switchTab({
      url: "/page/home/myinfonew/myinfonew"
    })
  },
  onLoad: function(e) {
    var a = this,
      t = e.ProjectId,
      r = e.ProjectSerialId,
      n = e.MemberId || "";
    c.page("page/activetemplate/checkstand/checkstand?ProjectId=" + t + "&ProjectSerialId=" + r, 2e3), c.ev("page/activetemplate/checkstand/checkstand", "2000", "公共收银台页面参数", "^项目ID:".concat(t, "^项目订单号:").concat(r, "^会员ID:").concat(n, "^"), "微信小程序-公共收银台", "页面OnLoad"), a.GetPayOrderDetail(t, r, n, (function(t) {
      t && 0 == t.RspCode && t.Data ? (a.setData({
        orderInfo: t.Data,
        ProjectId: e.ProjectId,
        ProjectSerialId: e.ProjectSerialId,
        MemberId: n,
        loadingShow: !1,
        IsWxAppOrderPage: t.Data.IsWxAppOrderPage,
        OrderDetailUrl: t.Data.OrderDetailUrl
      }), a.getTiptext(), t.Data.IsCountDown && a.changeTime(t.Data.CountDownMilliseconds), 1 == t.Data.IsAutoPayWindow && a.wxapppay()) : a.setData({
        netSuccess: !1,
        loadingShow: !1,
        errMsg: t.Message || "额......服务器罢工了"
      })
    }))
  },
  getTiptext: function() {
    var e = this;
    n.requestData({
      url: "https://wx.17u.cn/xcxpubapi/config/get?key=xcx.my.operation.checkstand",
      success: function(a) {
        e.setData({
          tiptext: a.data
        })
      }
    })
  }
});