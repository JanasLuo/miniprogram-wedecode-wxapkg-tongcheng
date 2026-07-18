var e = getApp(),
  t = "../../../util/",
  n = require(t + "api.js"),
  a = require(t + "userInfo.js"),
  i = require("../../../util/common.js"),
  o = require(t + "util.js"),
  c = "/page/pubBusiness/setting/usersafe";
Page({
  data: {
    Mobile: "",
    checkname: {},
    IsBind: !0
  },
  onLoad: function(e) {},
  onShow: function() {
    this.userdetail(), this.nameBoolean(), this.isbind()
  },
  changePhoneNum: function() {
    var e = this.data.Mobile;
    wx.getStorageSync("tongcheng.openid"), e && wx.tcCommon.showPrivacyAuthorization(1).then((function(t) {
      t.agree && wx.navigateTo({
        url: "/page/activetemplate/modmobile/index?mobile=" + encodeURIComponent(e)
      })
    })), i.ev(c, "2000", "修改手机号入口", "^操作:点击", "微信同程入口-修改手机号-小程序", "修改手机号入口")
  },
  userdetail: function() {
    var t = this;
    a.getUnionid((function() {
      o.requestData({
        url: n.userdetail,
        data: {
          openId: wx.getStorageSync("tongcheng.openid"),
          unionId: wx.getStorageSync("tongcheng.unionid"),
          encryOpenId: wx.getStorageSync("tongcheng.encryopenid")
        },
        header: {
          "Content-Type": "application/json",
          sectoken: e.globalData.TCsectoken
        },
        method: "POST",
        success: function(e) {
          0 == e.data.RspCode && t.setData({
            Mobile: e.data.Data.Mobile
          })
        }
      })
    }))
  },
  toBind1: function(e) {
    wx.navigateTo({
      url: "/page/activetemplate/bindnew/index?bindoption=%7B%22successAction%22%3A%22navigateBack%22%2C%22link%22%3A%22%22%7D"
    })
  },
  setName: function(e) {
    var t = e.currentTarget.dataset.kind,
      n = e.currentTarget.dataset.link;
    1 == t && wx.navigateTo({
      url: "/page/home/webview/webview?src=" + encodeURIComponent(n)
    }), 2 == t && wx.navigateTo({
      url: n
    }), i.ev(c, "2000", "实名认证", "^点击", "微信同程入口-我的-小程序", "个人设置")
  },
  goDysaudia: function() {
    var e = this;
    this.data.checkname && this.data.checkname.dysaudiaUrl && wx.tcCommon.showPrivacyAuthorization(1).then((function(t) {
      t.agree && wx.navigateTo({
        url: e.data.checkname.dysaudiaUrl
      })
    }))
  },
  nameBoolean: function() {
    var e = this;
    o.requestData({
      url: "https://wx.17u.cn/xcxpubapi/config/get?key=xcx.my.setting",
      success: function(t) {
        e.setData({
          checkname: t.data
        })
      }
    })
  },
  isbind: function() {
    var e = this;
    a.getUnionid((function(t, a, i, c) {
      o.requestData({
        url: n.isbindxcx,
        header: {
          "Content-Type": "application/json",
          sectoken: c
        },
        data: {
          openId: a,
          unionId: t,
          encryOpenId: wx.getStorageSync("tongcheng.encryopenid")
        },
        method: "POST",
        success: function(t) {
          0 == t.data.RspCode && e.setData({
            IsBind: t.data.Data.IsBind
          })
        }
      })
    }))
  },
  gologout: function() {
    this.data.IsBind ? wx.navigateTo({
      url: "/page/activetemplate/logout/logout?bind=1"
    }) : wx.navigateTo({
      url: "/page/activetemplate/logout/logout?bind=0"
    }), i.ev(c, "2000", "账号注销", " ^点击^", "微信同程入口-我的-小程序", "个人设置")
  }
});