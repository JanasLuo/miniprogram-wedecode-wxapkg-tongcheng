var t = getApp(),
  e = require("../../../util/common.js"),
  a = require("../../flightcommon/wk/index.js").WuKongJS,
  i = "/page/pubBusiness/setting/privacysetting",
  n = require("../../../util/util.js"),
  o = require("../../../util/userInfo.js");
Page({
  data: {
    diyChecked: !0,
    manifestList: [{
      name: "个人信息收集与使用清单",
      url: "https://privacy-policy-w.elong.com/privacyApp/link/latest/versionHtml?appkey=9w3SMNjYbGvd&type=1"
    }, {
      name: "个人信息第三方共享清单",
      url: "https://privacy-policy-w.elong.com/privacyApp/link/latest/versionHtml?appkey=9w3SMNjYbGvd&type=2"
    }, {
      name: "系统权限申请和使用清单",
      url: "https://privacy-policy-w.elong.com/privacyApp/link/latest/versionHtml?appkey=9w3SMNjYbGvd&type=3"
    }, {
      name: "儿童隐私政策",
      url: "https://privacy-policy-w.elong.com/privacyApp/link/latest/versionHtml?appkey=9w3SMNjYbGvd&type=4"
    }, {
      name: "隐私政策",
      url: "https://privacy-policy-w.elong.com/privacyApp/link/latest/versionHtml?appkey=9w3SMNjYbGvd&type=0"
    }],
    privacyStatus: !0,
    forceClose: !1,
    thirdOrderShow: !0,
    orderChecked: !0,
    airobotChecked: !0,
    mailChecked: !0
  },
  onShow: function() {
    var t = this;
    wx.tcCommon.getPrivacyAuthorization(1).then((function(e) {
      t.refreshPrivacy(e)
    })), wx.getStorageSync("thirdOrderSwitch") ? this.getSwitchStatus("2") : this.getSwitchStatus("1,2"), this.getMailSwitchStatus()
  },
  orderChange: function(t) {
    t.detail.value ? e.ev(i, "2000", "第三方合作平台订单展示", "^点击^打开^", "微信同程入口-我的-小程序", "个人设置") : e.ev(i, "2000", "第三方合作平台订单展示", "^点击^关闭^", "微信同程入口-我的-小程序", "个人设置");
    var a = t.detail.value ? "1" : "2";
    this.refreshSwitchStatus("1", a)
  },
  airobotChange: function(t) {
    t.detail.value ? e.ev(i, "2000", "程心机器人", "^点击^打开^", "微信同程入口-我的-小程序", "个人设置") : e.ev(i, "2000", "程心机器人", "^点击^关闭^", "微信同程入口-我的-小程序", "个人设置");
    var a = t.detail.value ? "1" : "2";
    this.refreshSwitchStatus("2", a)
  },
  mailChange: function(t) {
    t.detail.value ? e.ev(i, "2000", "邮件订阅", "^点击^打开^", "微信同程入口-我的-小程序", "个人设置") : e.ev(i, "2000", "邮件订阅", "^点击^关闭^", "微信同程入口-我的-小程序", "个人设置");
    var a = t.detail.value ? "1" : "2";
    this.setData({
      mailChecked: t.detail.value
    }), this.refreshMailSwitchStatus(a), wx.setStorageSync("mailSwitchStatus", a)
  },
  refreshMailSwitchStatus: function(e) {
    n.requestData({
      url: "https://wx.17u.cn/wechatmypubapi/stMarketing/email/updateStatus",
      data: {
        openId: wx.getStorageSync("tongcheng.openid"),
        unionId: wx.getStorageSync("tongcheng.unionid"),
        switchStatus: e
      },
      header: {
        "Content-Type": "application/json",
        sectoken: t.globalData.TCsectoken
      },
      method: "POST",
      success: function(t) {},
      fail: function(t) {}
    })
  },
  getMailSwitchStatus: function() {
    var e = this;
    o.getUnionid((function() {
      n.requestData({
        url: "https://wx.17u.cn/wechatmypubapi/stMarketing/email/getStatus",
        data: {
          openId: wx.getStorageSync("tongcheng.openid"),
          unionId: wx.getStorageSync("tongcheng.unionid")
        },
        header: {
          "Content-Type": "application/json",
          sectoken: t.globalData.TCsectoken
        },
        method: "POST",
        success: function(t) {
          var a = wx.tcUtil.get(t, "data.content.switchStatus", {});
          e.setData({
            mailChecked: 1 == a
          }), wx.setStorageSync("mailSwitchStatus", a)
        },
        fail: function(t) {
          e.setData({
            mailChecked: !1
          })
        }
      })
    }))
  },
  getSwitchStatus: function(e) {
    var a = this;
    o.getUnionid((function() {
      n.requestData({
        url: "https://wx.17u.cn/wechatmypubapi/stSwitch/getStatus",
        data: {
          openId: wx.getStorageSync("tongcheng.openid"),
          unionId: wx.getStorageSync("tongcheng.unionid"),
          aesOpenId: wx.getStorageSync("tongcheng.aesOpenId"),
          aesUnionId: wx.getStorageSync("tongcheng.aesUnionId"),
          type: e || "1,2"
        },
        header: {
          "Content-Type": "application/json",
          sectoken: t.globalData.TCsectoken
        },
        method: "POST",
        success: function(t) {
          var e = wx.tcUtil.get(t, "data.content", {});
          if (e.switchList && e.switchList.length > 0) {
            var i = e.switchList.filter((function(t) {
                return "1" == t.type
              })),
              n = e.switchList.filter((function(t) {
                return "2" == t.type
              }));
            if (i.length > 0) {
              var o = 1 == i[0].switchStatus;
              a.setData({
                orderChecked: o
              }), wx.setStorageSync("thirdOrderSwitch", o)
            }
            if (n.length > 0) {
              var c = 1 == n[0].switchStatus;
              a.setData({
                airobotChecked: c
              }), wx.setStorageSync("aiChatRobotSwitch", c)
            }
          }
        }
      })
    }))
  },
  refreshSwitchStatus: function(e, a) {
    n.requestData({
      url: "https://wx.17u.cn/wechatmypubapi/stSwitch/updateStatus",
      data: {
        openId: wx.getStorageSync("tongcheng.openid"),
        unionId: wx.getStorageSync("tongcheng.unionid"),
        aesOpenId: wx.getStorageSync("tongcheng.aesOpenId"),
        aesUnionId: wx.getStorageSync("tongcheng.aesUnionId"),
        type: e || "",
        switchStatus: a
      },
      header: {
        "Content-Type": "application/json",
        sectoken: t.globalData.TCsectoken
      },
      method: "POST",
      success: function(t) {
        var i = 1 == a;
        "1" == e && wx.setStorageSync("thirdOrderSwitch", i), "2" == e && wx.setStorageSync("aiChatRobotSwitch", i)
      }
    })
  },
  refreshPrivacy: function(t) {
    t.agree ? wx.getStorageSync("diyIsClosed") && !wx.getStorageSync("activeTrigger") ? this.setData({
      diyChecked: !1,
      forceClose: !1
    }) : (this.setData({
      diyChecked: !0,
      forceClose: !1
    }), wx.getStorageSync("activeTrigger") && wx.setStorageSync("activeTrigger", !1), wx.setStorageSync("diyIsClosed", !1), getApp().globalData.diyIsClosed = !1) : (this.setData({
      forceClose: !0
    }), wx.getStorageSync("diyIsClosed") || (wx.setStorageSync("activeTrigger", !0), wx.setStorageSync("diyIsClosed", !0), getApp().globalData.diyIsClosed = !0)), this.setData({
      privacyStatus: t.agree
    })
  },
  diyChange: function(t) {
    var n = this;
    this.data.privacyStatus || wx.tcCommon.showPrivacyAuthorization(1).then((function(t) {
      n.refreshPrivacy(t)
    }));
    var o = wx.getStorageSync("tongcheng.openid");
    t.detail.value ? e.ev(i, "2000", "个性化搜索", "^点击^打开^openid:" + o, "微信同程入口-我的-小程序", "个人设置") : e.ev(i, "2000", "个性化搜索", "^点击^关闭^openid:" + o, "微信同程入口-我的-小程序", "个人设置"), wx.setStorageSync("diyIsClosed", !t.detail.value), getApp().globalData.diyIsClosed = !t.detail.value, a.sendEvent2({
      projectId: "3",
      pageUrl: i,
      rootPageName: "设置页",
      rootPageCode: "1",
      orgpagename: "我的",
      subPageName: "设置页",
      subPageCode: "1_1",
      actionName: "个性化授权点击",
      actionCode: "1_1_1",
      extra: "操作：" + (t.detail.value ? "开启" : "关闭")
    })
  },
  jumpInfo: function(t) {
    var e = t.currentTarget.dataset.index,
      a = "/page/home/webview/webview?src=" + encodeURIComponent(this.data.manifestList[e].url);
    wx.navigateTo({
      url: a
    })
  }
});