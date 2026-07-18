var e, t = require("../../../@babel/runtime/helpers/typeof"),
  n = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var a in n) Object.prototype.hasOwnProperty.call(n, a) && (e[a] = n[a])
    }
    return e
  },
  a = "function" == typeof Symbol && "symbol" == t(Symbol.iterator) ? function(e) {
    return t(e)
  } : function(e) {
    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : t(e)
  },
  o = (require("../../../util/userInfo.js"), getApp()),
  i = "../../../util/",
  r = require(i + "api.js"),
  s = require(i + "userInfo.js"),
  c = require(i + "util.js"),
  g = require("../../../util/common.js"),
  u = require("../../flightcommon/wk/index.js").WuKongJS,
  l = "/page/pubBusiness/setting/setting",
  d = "",
  p = {
    gerenshezhi: (e = "个人设置", function(t, n) {
      g.eventTrackNoOpenId(l, 2e3, "微信同程入口-我的定制版-小程序", e)(t, n + "先知标签:" + d)
    })
  },
  h = "home_index_trip_card_info",
  f = wx.getStorageSync(h) || {};
f.num = parseInt(f.num) || 0, Page({
  data: {
    avatarDefault: "http://file.40017.cn/touchweixinqq/wxapp/img/myinfo/avatar.png",
    userInfo: "",
    Mobile: "",
    checked: !1,
    checkname: {},
    IsRealName: !1,
    diyChecked: !0,
    language: ["简体中文", "繁體中文", "English"],
    languageindex: 0,
    loadingShow: !0,
    isshowMyTools: !1,
    settingConfig: null,
    IsBind: !0,
    canIUseGetUserProfile: !1,
    headerInfo: {
      defImg: "https://file.40017.cn/touchweixinqq/wxapp/img/my/myversionb/profile1.png",
      nickName: "尊敬的会员"
    },
    careModeStatus: !1,
    showTrip: !0,
    tripChecked: f.num < 3 && getApp().globalData.homeTripCardData.show,
    showNewProfile: !1,
    userProfile: {}
  },
  handleTouchInput: function() {
    var e = this;
    wx.tcCommon.showPrivacyAuthorization().then((function(t) {
      t.agree && e.setData({
        focus: !0
      })
    }))
  },
  userdetail: function() {
    var e = this;
    s.getUnionid((function() {
      c.requestData({
        url: r.userdetail,
        data: {
          openId: wx.getStorageSync("tongcheng.openid"),
          unionId: wx.getStorageSync("tongcheng.unionid"),
          encryOpenId: wx.getStorageSync("tongcheng.encryopenid")
        },
        header: {
          "Content-Type": "application/json",
          sectoken: o.globalData.TCsectoken
        },
        method: "POST",
        success: function(t) {
          0 == t.data.RspCode && e.setData({
            Mobile: t.data.Data.Mobile,
            loadingShow: !1
          })
        },
        complete: function(t) {
          e.setData({
            loadingShow: !1
          })
        }
      })
    }))
  },
  focusPublic: function() {
    wx.navigateTo({
      url: "/page/home/webview/webview?src=" + encodeURIComponent("https://wx.17u.cn/weimob/zhuanti/wxydgz")
    })
  },
  switchChange: function(e) {
    var t = wx.getStorageSync("tongcheng.openid");
    e.detail.value ? g.ev(l, "2000", "显示首页广告", "^点击^打开^openid:" + t, "微信同程入口-我的-小程序", "个人设置") : g.ev(l, "2000", "显示首页广告", "^点击^关闭^openid:" + t, "微信同程入口-我的-小程序", "个人设置"), wx.setStorageSync("home-banner-close", !e.detail.value), e.detail.value && 2 == wx.getStorageSync("closebannerNum") && wx.setStorageSync("closebannerNum", 0), e.detail.value || wx.setStorageSync("closebannerNum", 2)
  },
  switchChangeCareMode: function(e) {
    var t = this;
    wx.showModal({
      title: "长辈模式",
      content: "字大，图标大，流程更简单，使用更轻松",
      cancelText: "不用了",
      confirmText: "确定进入",
      confirmColor: "#40c468",
      complete: function(e) {
        e.confirm ? (wx.reLaunch({
          url: "/page/home/care/index?from=3&changeType=1"
        }), s.setCareMode(1)) : t.setData({
          careModeStatus: !1
        }), g.ev("/page/pubBusiness/setting/setting", 2e3, "长辈版入口", "^点击^" + (e.confirm ? "允许" : "拒绝"), "微信同程入口-我的-小程序", "个人设置")
      }
    })
  },
  diyChange: function(e) {
    var t = wx.getStorageSync("tongcheng.openid");
    e.detail.value ? g.ev(l, "2000", "个性化搜索", "^点击^打开^openid:" + t, "微信同程入口-我的-小程序", "个人设置") : g.ev(l, "2000", "个性化搜索", "^点击^关闭^openid:" + t, "微信同程入口-我的-小程序", "个人设置"), wx.setStorageSync("diyIsClosed", !e.detail.value), u.sendEvent2({
      projectId: "3",
      pageUrl: l,
      rootPageName: "设置页",
      rootPageCode: "1",
      orgpagename: "我的",
      subPageName: "设置页",
      subPageCode: "1_1",
      actionName: "个性化授权点击",
      actionCode: "1_1_1",
      extra: "操作：" + (e.detail.value ? "开启" : "关闭")
    })
  },
  openUrl: function(e) {
    var t = e.currentTarget.dataset.url || "";
    t && wx.navigateTo({
      url: t
    })
  },
  switchRidingCode: function(e) {
    c.requestData({
      method: "POST",
      url: "https://wx.17u.cn/xcxhomeapi/home/converge",
      data: {
        method: "buscodeswitch",
        IsFreePayClosed: e,
        openId: wx.getStorageSync("tongcheng.openid"),
        unionId: wx.getStorageSync("tongcheng.unionid"),
        encryOpenId: wx.getStorageSync("tongcheng.encryopenid")
      },
      header: {
        sectoken: o.globalData.TCsectoken || ""
      },
      success: function(e) {}
    })
  },
  changePhoneNum: function() {
    var e = this.data.Mobile;
    wx.getStorageSync("tongcheng.openid"), e && wx.navigateTo({
      url: "/page/activetemplate/modmobile/index?mobile=" + encodeURIComponent(e)
    }), g.ev(l, "2000", "修改手机号入口", "^操作:点击", "微信同程入口-修改手机号-小程序", "修改手机号入口")
  },
  getUserProfile: function() {
    var e = this,
      t = getApp().globalData.userInfo || {};
    t.nickName || (t = wx.getStorageSync("tongcheng-userProfile") || {}), t.nickName ? e.setData({
      userProfile: t
    }) : s.getUnionid((function() {
      c.requestData({
        url: "https://wx.17u.cn/appapi/wxUserInfo/getUserInfo",
        data: {
          openId: wx.getStorageSync("tongcheng.openid"),
          unionId: wx.getStorageSync("tongcheng.unionid"),
          aesOpenId: wx.getStorageSync("tongcheng.aesOpenId"),
          aesUnionId: wx.getStorageSync("tongcheng.aesUnionId")
        },
        header: {
          "Content-Type": "application/json",
          sectoken: o.globalData.TCsectoken
        },
        method: "POST",
        success: function(n) {
          (t = wx.tcUtil.get(n, "data.retObj", {})).nickName && e.setData({
            userProfile: t
          })
        }
      })
    }))
  },
  memberInfo: function() {
    var e = this;
    s.getUnionid((function() {
      c.requestData({
        url: "https://wx.17u.cn/wechatmypubapi/myInfo/memberInfo",
        data: {
          openId: wx.getStorageSync("tongcheng.openid"),
          unionId: wx.getStorageSync("tongcheng.unionid"),
          aesOpenId: wx.getStorageSync("tongcheng.aesOpenId"),
          aesUnionId: wx.getStorageSync("tongcheng.aesUnionId")
        },
        header: {
          "Content-Type": "application/json",
          sectoken: o.globalData.TCsectoken
        },
        method: "POST",
        success: function(t) {
          var n = wx.tcUtil.get(t, "data.content", {});
          e.setData({
            IsBind: n.isBind
          })
        }
      })
    }))
  },
  toBind2: function(e) {
    wx.navigateTo({
      url: "/page/activetemplate/bindnew/index?bindoption=%7B%22successAction%22%3A%22navigateBack%22%2C%22link%22%3A%22%22%7D"
    }), g.ev(l, "2000", "头像去绑定", "^去绑定^", "微信同程入口-我的-小程序", "点击")
  },
  clearStorage: function() {},
  onLoad: function(e) {
    this.getSettingConfig(), this.getUserProfile(), e.isfrommydingzhi + "" == "true" && this.setData({
      isshowMyTools: !0
    }), e.foresightTag && (d = e.foresightTag), (f = wx.getStorageSync(h) || {}).num = parseInt(f.num) || 0, this.setData({
      showTrip: !0,
      tripChecked: f.num < 3 && getApp().globalData.homeTripCardData.show,
      canIUseGetUserProfile: !!wx.getUserProfile
    })
  },
  getSettingConfig: function() {
    var e = this;
    c.requestData({
      url: "https://wx.17u.cn/xcxpubapi/config/get?key=xcx.my.setting",
      success: function(t) {
        e.setData({
          settingConfig: t.data
        })
      }
    })
  },
  onChooseAvatar: function(e) {
    var t = e.detail.avatarUrl,
      n = this;
    this.getFileSize(t, (function(e) {
      e > 1048576 ? wx.compressImage({
        src: t,
        quality: 50,
        success: function(e) {
          n.uploadImg(e.tempFilePath)
        }
      }) : n.uploadImg(t)
    }))
  },
  getFileSize: function(e, t) {
    wx.getFileSystemManager().getFileInfo({
      filePath: e,
      success: function(e) {
        t && t(e.size)
      },
      fail: function(e) {
        t && t(0)
      }
    })
  },
  onBoundAvatarTap: function() {
    var e = this;
    wx.getUserProfile && wx.getUserProfile({
      desc: "获取头像昵称展示",
      success: function(t) {
        if (t.userInfo) {
          if (!t.userInfo.avatarUrl) return void wx.showToast({
            title: "更新失败，请先设置您的微信头像",
            icon: "none"
          });
          e.reportUserProfile(t.userInfo)
        }
      }
    })
  },
  refreshNickName: function(e) {
    var t = e.detail.value,
      n = this.data.userProfile;
    n.nickName = t, n.avatarUrl || (n.avatarUrl = this.data.headerInfo.defImg), this.reportUserProfile(n), g.ev(l, "2000", "昵称", "^点击修改^", "微信同程入口-我的-小程序", "个人设置")
  },
  uploadImg: function(e) {
    var t = this;
    wx.uploadFile({
      url: "https://wx.17u.cn/platformpubapi/risk/checkUploadImg",
      filePath: e,
      name: "file",
      formData: {},
      headers: {
        sectoken: getApp().globalData.TCsectoken || ""
      },
      success: function(e) {
        if (t.isJson(e.data)) {
          var n = JSON.parse(e.data),
            a = wx.tcUtil.get(n, "content", {});
          if (a.imgUrl) {
            var o = a.imgUrl,
              i = t.data.userProfile;
            i.avatarUrl = o, t.reportUserProfile(i)
          }
        }
      }
    })
  },
  isJson: function(e) {
    if ("string" == typeof e) try {
      var t = JSON.parse(e);
      return !("object" != (void 0 === t ? "undefined" : a(t)) || !t)
    } catch (e) {
      return !1
    }
  },
  reportUserProfile: function(e) {
    var t = this;
    c.$https({
      url: "https://wx.17u.cn/appapi/wxUserInfo/report",
      data: n({}, e),
      method: "POST",
      header: {
        sectoken: getApp().globalData.TCsectoken
      }
    }).then((function(n) {
      0 == n.retCode ? (wx.showToast({
        title: "更新成功",
        icon: "none"
      }), getApp().globalData.userInfo = e, wx.setStorage({
        data: e,
        key: "tongcheng-userProfile"
      }), t.getUserProfile()) : (getApp().globalData.userInfo.nickName = "", wx.showToast({
        title: "更新失败",
        icon: "none"
      }))
    })).catch((function(e) {
      wx.showToast({
        title: "更新失败",
        icon: "none"
      })
    }))
  },
  onShow: function() {
    var e = this;
    e.userdetail(), e.isactivate(), e.memberInfo(), wx.getStorageSync("home-banner-close") ? e.setData({
      checked: !1
    }) : e.setData({
      checked: !0
    }), wx.getStorageSync("diyIsClosed") ? e.setData({
      diyChecked: !1
    }) : e.setData({
      diyChecked: !0
    });
    var t = wx.getSystemInfoSync().SDKVersion;
    wx.tcUtil.compareVersion(t, "2.21.1") > 0 && this.setData({
      showNewProfile: !0
    })
  },
  setName: function(e) {
    var t = e.currentTarget.dataset.kind,
      n = e.currentTarget.dataset.link;
    1 == t && wx.navigateTo({
      url: "/page/home/webview/webview?src=" + encodeURIComponent(n)
    }), 2 == t && wx.navigateTo({
      url: n
    }), g.ev(l, "2000", "实名认证", "^点击", "微信同程入口-我的-小程序", "个人设置")
  },
  isactivate: function() {
    var e = this;
    s.getUnionid((function() {
      c.requestData({
        url: r.isactivate,
        data: {
          openId: wx.getStorageSync("tongcheng.openid"),
          unionId: wx.getStorageSync("tongcheng.unionid"),
          encryOpenId: wx.getStorageSync("tongcheng.encryopenid")
        },
        header: {
          "Content-Type": "application/json",
          sectoken: o.globalData.TCsectoken
        },
        method: "POST",
        success: function(t) {
          0 == t.data.RspCode && e.setData({
            IsRealName: t.data.Data.IsRealName
          })
        }
      })
    }))
  },
  goAbout: function() {
    wx.navigateTo({
      url: "/page/home/webview/webview?src=" + encodeURIComponent("https://wx.17u.cn/pub/page/about")
    }), g.ev(l, "2000", "关于同程艺龙", "^点击", "微信同程入口-我的-小程序", "个人设置")
  },
  goLicence: function() {
    wx.navigateTo({
      url: "/page/home/webview/webview?src=" + encodeURIComponent("https://wx.17u.cn/pub/page/about#page_3")
    }), g.ev(l, "2000", "营业执照", "^点击", "微信同程入口-我的-小程序", "个人设置")
  },
  chooseCan: function() {
    g.ev(l, "2000", "支持语言", "^操作:取消^" + o.globalData.scene, "微信同程入口-我的-小程序", "个人设置")
  },
  chooseLan: function(e) {
    var t = 1 * e.detail.value;
    if (0 != t) {
      this.setData({
        languageindex: 0
      });
      var n = 1 == t ? "zh-hk" : "en-hk";
      wx.navigateToMiniProgram({
        appId: "wx3b121da9fc8deed6",
        path: "page/home/index/index?locale=" + n + "&refid=2000334626&hgwallet=1"
      });
      getApp().globalData.lang = t + 1, g.ev(l, "2000", "支持语言", "^点击语种:" + ["简体中文", "繁体中文", "English"][t] + "^操作:确定^" + o.globalData.scene, "微信同程入口-我的-小程序", "个人设置")
    }
  },
  usersafe: function() {
    wx.navigateTo({
      url: "/page/pubBusiness/setting/usersafe"
    })
  },
  jumpSystemlimit: function() {
    wx.openSetting({
      success: function(e) {}
    })
  },
  jumpPrivacy: function() {
    wx.navigateTo({
      url: "/page/pubBusiness/setting/privacysetting"
    })
  },
  gotomytoolconfig: function() {
    wx.navigateTo({
      url: "/page/home/myinfonew/toolsconfig?foresightTag=" + d
    }), p.gerenshezhi("出行工具", "入口点击^")
  },
  tripChange: function(e) {
    var t = e.detail.value;
    getApp().globalData.homeTripCardData.show = t, getApp().globalData.homeTripCardData.settingShow = t, f.num = t ? 0 : 3, wx.setStorageSync(h, f), t && wx.showModal({
      title: "打开行程提醒",
      content: "将在首页提醒您24小时内的出行信息哦",
      showCancel: !1,
      confirmText: "我知道了"
    })
  },
  onSubscriptionTap: function(e) {
    this.data.settingConfig && this.data.settingConfig.subscriptionUrl && wx.navigateTo({
      url: this.data.settingConfig.subscriptionUrl
    })
  }
});