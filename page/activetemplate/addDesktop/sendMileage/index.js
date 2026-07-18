var t = require("../../../../@babel/runtime/helpers/interopRequireDefault").default,
  e = require("../../../../@babel/runtime/helpers/regeneratorRuntime"),
  i = require("../../../../@babel/runtime/helpers/asyncToGenerator"),
  a = (t(require("../../../../util/regenerator-runtime")), require("../../../home/index/util/index")),
  s = (t(require("../../../home/index/store/index")), require("../../../../util/common")),
  o = require("../../../../util/encrypt");
t(require("../../../../util/userInfo"));

function n(t, e, i) {
  (0, s.ev)("page/activetemplate/addDesktop/sendMileage/index", 2e3, t, e, "加桌活动", i || "公共")
}
Page({
  data: {
    img: "https://file.40017.cn/touchweixinqq/wxapp/act/img/addDesktop/",
    canGet: !1,
    customImage: "",
    showResult: !1,
    popContent: {},
    isShowAddPopup: !1,
    desktopCdTime: "",
    bannerImgUrl: ""
  },
  isReceivedGift: "",
  iosAddDesktop: !1,
  bannerJumpUrl: "",
  bannerName: "",
  isIosSystem: "",
  a: function() {},
  onLoad: function(t) {
    var e = wx.tcUtil.getSystemInfoSync(),
      i = "OV";
    switch (e.brand.toLocaleUpperCase()) {
      case "VIVO":
      case "OPPO":
        i = "OV";
        break;
      case "HONOR":
      case "HUAWEI":
        i = "HUAWEI";
        break;
      case "XIAOMI":
      case "REDMI":
        i = "XIAOMI"
    }
    var a = e.system.indexOf("iOS") >= 0;
    this.isIosSystem = a, this.iosAddDesktopSwitch(), this.setData({
      brand: i,
      isIos: a
    }), "OV" != i && n("桌面快捷方式", "^曝光^".concat(this.options.wxrefid || "", "^")), n("领取奖励", "^曝光^".concat(this.data.canGet ? "桌面" : "非桌面", "^").concat(i, "^").concat(this.options.wxrefid || "", "^"));
    var o = "/page/activetemplate/addDesktop/sendMileage/index?" + wx.tcUtil.JsonToQuery(t);
    (0, s.page)(o, 2e3), wx.setStorage({
      key: "last-add-tesktop-activity",
      data: o
    })
  },
  onReady: function() {
    this.scrollAssignArea()
  },
  onShow: function() {
    var t = getApp().globalData.scene;
    this.setData({
      canGet: "1023" == t || getApp().globalData.iOSFromDesktop
    }), this.data.canGet && (this.closeAddTips(), this.closeFailPop())
  },
  openRule: function() {
    wx.navigateTo({
      url: "/page/home/webview/webview?src=" + encodeURIComponent("https://wx.17u.cn/weimob/userrule?id=76")
    }), n("领奖攻略", "^攻略^".concat(getApp().globalData.scene, "^").concat(this.options.wxrefid || "", "^"))
  },
  footerBtnClick: function(t) {
    if (n("底部按钮", "^点击^非桌面^".concat(this.data.brand, "^").concat(this.options.wxrefid || "", "^")), this.isReceivedGift) {
      this.setData({
        showResult: !0,
        popContent: {
          title: "请勿重复领奖",
          sub: "您已领取过加桌奖励"
        }
      }), n("弹框", "^频道引流^".concat(this.bannerName, "^"), "曝光")
    } else this.data.isIos && this.iosAddDesktop ? this.isAddIosDesktop() : "OV" == this.data.brand ? (this.setData({
      showAddTips: !0
    }), n("桌面快捷方式", "^曝光^".concat(this.isIosSystem ? "ios" : "android", "^加桌方法:老^节点:").concat(this.data.isAddDesk ? "提示从桌面进入领取奖励" : "弹屏引导添加到桌面", "^"), "公共")) : this.setData({
      showHM: !0
    })
  },
  openSysQuick: function() {
    n("桌面快捷方式", "^点击^".concat(this.options.wxrefid || "", "^")), "OV" == this.data.brand ? this.setData({
      showAddTips: !0
    }) : this.openSysApi()
  },
  openSysApi: function(t) {
    this.setData({
      showHM: !1
    }), wx.openAppAuthorizeSetting ? wx.openAppAuthorizeSetting({
      success: function(t) {
        console.log(t)
      },
      fail: function(t) {
        console.log(t), wx.showToast({
          title: "请到系统设置中打开权限~",
          icon: "none"
        })
      }
    }) : wx.showToast({
      title: "请到系统设置中打开权限~",
      icon: "none"
    }), t && n("失败原因弹屏", "^打开桌面权限^")
  },
  openAddDesktop: function() {
    this.setData({
      showAddTips: !0,
      showHM: !1
    }), n("失败原因弹屏", "^添加桌面^")
  },
  closeFailPop: function() {
    this.setData({
      showFailPop: !1
    })
  },
  closeAddTips: function() {
    this.setData({
      showAddTips: !1
    })
  },
  goGetIt: function() {
    if (n("领取奖励", "^点击^".concat(this.data.canGet ? "桌面" : "非桌面", "^").concat(this.data.brand, "^").concat(this.options.wxrefid || "", "^")), this.data.canGet) this.receivePrize();
    else if (this.isReceivedGift) {
      this.setData({
        showResult: !0,
        popContent: {
          title: "请勿重复领奖",
          sub: "您已领取过加桌奖励"
        }
      }), n("弹框", "^频道引流^".concat(this.bannerName, "^"), "曝光")
    } else wx.tcUtil.getSystemInfoSync().system.indexOf("iOS") >= 0 && this.iosAddDesktop ? this.isAddIosDesktop() : (this.data.isAddDesk ? this.setData({
      showFailPop: !0
    }) : this.setData({
      showAddTips: !0
    }), n("桌面快捷方式", "^曝光^".concat(this.isIosSystem ? "ios" : "android", "^加桌方法:老^节点:").concat(this.data.isAddDesk ? "提示从桌面进入领取奖励" : "弹屏引导添加到桌面", "^"), "公共"))
  },
  iosAddDesktopSwitch: function() {
    var t = this;
    (0, a.ajax3)({
      url: "https://wx.17u.cn/xcxhomeapi/home/feconfig",
      apis: [{
        method: "feconfig",
        data: {
          ckey: "XcxAddTableV5",
          jpath: "IosQuickAddTableSwitch"
        }
      }],
      success: function(e) {
        t.iosAddDesktop = wx.tcUtil.get(e, "data.Data.feconfig.Enabled") || 0;
        var i = wx.tcUtil.get(e, "data.Data.feconfig.ImgUrl") || "";
        t.setData({
          bannerImgUrl: i
        }), t.bannerJumpUrl = wx.tcUtil.get(e, "data.Data.feconfig.JumpUrl") || "", t.bannerName = wx.tcUtil.get(e, "data.Data.feconfig.BannerName") || "undefined"
      },
      fail: function(t) {}
    })
  },
  openGuide: function() {
    wx.navigateTo({
      url: "/page/home/webview/webview?src=" + encodeURIComponent("https://leonidtq.ly.com/webleonid/weixin/addDesktop/index")
    })
  },
  getAbtest: function() {},
  receivePrize: function(t) {
    var s = this;
    return i(e().mark((function i() {
      var c;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return t && n("底部按钮", "^点击^".concat(s.data.canGet ? "桌面" : "非桌面", "^").concat(s.data.brand, "^").concat(s.options.wxrefid || "", "^")), c = "", e.prev = 2, e.next = 5, (0, o.encryptData)({
              activityId: s.options.id || "",
              prizeId: s.options.pid || ""
            });
          case 5:
            c = e.sent, e.next = 11;
            break;
          case 8:
            return e.prev = 8, e.t0 = e.catch(2), e.abrupt("return", void wx.showToast({
              title: "领奖失败",
              icon: "none"
            }));
          case 11:
            (0, a.ajax3)({
              apis: [{
                method: "xcxaddtableactivityjoinv4",
                data: {
                  isReceived: wx.getStorageSync("addDesktop-received") || 0,
                  activityId: s.options.id || "",
                  activityRefId: s.options.wxrefid || "",
                  prizeId: s.options.pid || "",
                  xeData: c.data,
                  xeVersion: c.version,
                  pid: s.options.sales || ""
                }
              }],
              complete: function(t) {
                var e = wx.tcUtil.get(t, "data.Data.xcxaddtableactivityjoinv4.code", -1),
                  i = wx.tcUtil.get(t, "data.Data.xcxaddtableactivityjoinv4.traffic", {});
                0 == e ? (i.title = "恭喜您领取成功", i.sub = "奖励已到账", wx.setStorage({
                  key: "addDesktop-received",
                  data: 1
                })) : 3 == e ? (i.title = "请勿重复领奖", i.sub = "您已领取过加桌奖励") : wx.showToast({
                  title: "奖品发放失败，请稍后再试",
                  icon: "none",
                  duration: 2e3
                });
                var a = !!i.title;
                s.setData({
                  showResult: a,
                  popContent: i
                }), n("奖励状态", ["领取成功", "领取失败", "发放失败", "重复领取"][e]), a && n("弹框", "^频道引流^".concat(s.bannerName, "^"), "曝光"), a && i.imageUrl && n("弹框", "^流量分发^".concat(s.options.wxrefid || "", "^"), "曝光")
              }
            });
          case 12:
          case "end":
            return e.stop()
        }
      }), i, null, [
        [2, 8]
      ])
    })))()
  },
  closeResult: function() {
    this.setData({
      popContent: {},
      showResult: !1
    })
  },
  goProjectFL: function() {
    this.data.popContent.redirectUrl && wx.homeUtil.navigateTo(this.data.popContent.redirectUrl), n("弹框", "^流量分发^".concat(this.options.wxrefid || "", "^"), "点击")
  },
  goAddPD: function() {
    wx.navigateTo({
      url: this.bannerJumpUrl
    }), n("弹框", "^频道引流^".concat(this.bannerName, "^"), "点击")
  },
  closeStatus: function() {
    1 == this.data.status && (wx.pageScrollTo({
      duration: 300,
      selector: ".body"
    }), n("领取失败弹屏", "查看步骤")), this.setData({
      statusImg: "",
      showStatus: !1,
      status: 0
    })
  },
  scrollAssignArea: function() {
    var t = this;
    this.createIntersectionObserver().relativeToViewport({
      top: -30
    }).observe(".h1", (function(e) {
      e.intersectionRatio ? (t.setData({
        showBtn: !1
      }), n("滑动", "^上滑^")) : (t.setData({
        showBtn: !0
      }), n("滑动", "^下滑^"))
    }))
  },
  closeAdd: function() {
    this.setData({
      isShowAddPopup: !1,
      desktopCdTime: ""
    }), clearInterval(this.adtTimer), n("桌面快捷方式", "^关闭^".concat(this.isIosSystem ? "ios" : "android", "^加桌方法:新^节点:").concat(this.data.isAddDesk ? "提示从桌面进入领取奖励" : "弹屏引导添加到桌面", "^"), "公共")
  },
  addDesktop: function() {
    this.setData({
      isShowAddPopup: !1,
      desktopCdTime: ""
    }), clearInterval(this.adtTimer), wx.tcUtil.addToDesktop(), n("桌面快捷方式", "^点击^".concat(this.isIosSystem ? "ios" : "android", "^加桌方法:新^节点:").concat(this.data.isAddDesk ? "提示从桌面进入领取奖励" : "弹屏引导添加到桌面", "^"), "公共")
  },
  isAddIosDesktop: function() {
    var t = this;
    clearInterval(this.adtTimer), this.setData({
      isShowAddPopup: !0,
      desktopCdTime: "5秒后自动前往"
    });
    var e = 4;
    this.adtTimer = setInterval((function() {
      t.setData({
        desktopCdTime: "".concat(e, "秒后自动前往")
      }), --e < 0 && (t.setData({
        isShowAddPopup: !1,
        desktopCdTime: ""
      }), clearInterval(t.adtTimer), wx.tcUtil.addToDesktop(), n("桌面快捷方式", "^点击^".concat(t.isIosSystem ? "ios" : "android", "^加桌方法:新^节点:").concat(t.data.isAddDesk ? "提示从桌面进入领取奖励" : "弹屏引导添加到桌面", "^"), "公共"))
    }), 1e3), n("桌面快捷方式", "^曝光^".concat(this.isIosSystem ? "ios" : "android", "^加桌方法:新^节点:").concat(this.data.isAddDesk ? "提示从桌面进入领取奖励" : "弹屏引导添加到桌面", "^"), "公共")
  }
});