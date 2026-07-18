var e = require("../../../../@babel/runtime/helpers/interopRequireDefault").default,
  t = require("../../../../@babel/runtime/helpers/regeneratorRuntime"),
  a = require("../../../../@babel/runtime/helpers/asyncToGenerator"),
  i = (e(require("../../../../util/regenerator-runtime")), require("../../../home/index/util/index")),
  n = require("../../../../util/common"),
  s = require("../../../../util/encrypt");

function o(e, t, a) {
  (0, n.ev)("page/activetemplate/addMyMiniapp/sendMileage/index", 2e3, e, t, "加小程序活动", a || "点击")
}
Page({
  data: {
    img: "https://file.40017.cn/touchweixinqq/wxapp/act/img/addDesktop/",
    canGet: !1,
    customImage: "",
    actName: "奖品"
  },
  onLoad: function(e) {
    var t = "/page/activetemplate/addMyMiniapp/sendMileage/index?" + wx.tcUtil.JsonToQuery(e);
    (0, n.page)(t, 2e3), wx.setStorage({
      key: "last-add-myMiniapp-activity",
      data: t
    }), o("访问", "^进入^".concat(getApp().globalData.scene, "^").concat(this.options.wxrefid || "", "^"), "曝光")
  },
  onReady: function() {
    this.scrollAssignArea()
  },
  onShow: function() {
    var e = this;
    return a(t().mark((function a() {
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            "1104" == getApp().globalData.scene && e.closeStatus();
          case 1:
          case "end":
            return t.stop()
        }
      }), a)
    })))()
  },
  goGetIt: function(e) {
    var i = this;
    return a(t().mark((function a() {
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (2 == e.currentTarget.dataset.from && o("领取奖励", "^底部按钮^".concat(i.options.wxrefid || "", "^")), !i.data.isReceived) {
              t.next = 4;
              break
            }
            wx.showToast({
              title: "您已领取过奖励，请勿重复领奖哦",
              icon: "none"
            }), o("领取奖励", "^主领奖按钮^重复领奖^".concat(i.options.wxrefid || "", "^")), t.next = 11;
            break;
          case 4:
            return t.next = 6, i.checkIsAddedToMyMiniProgram();
          case 6:
            if (!t.sent) {
              t.next = 10;
              break
            }
            "1104" != getApp().globalData.scene ? (i.setData({
              showStatus: !0,
              statusImg: "https://file.40017.cn/touchweixinqq/wxapp/act/img/addDesktop/mini-fail.png",
              status: 2
            }), o("领取奖励", "^主领奖按钮^从桌面场景领奖^".concat(i.options.wxrefid || "", "^"))) : i.receivePrize(), t.next = 11;
            break;
          case 10:
            i.setData({
              showStatus: !0,
              statusImg: "https://file.40017.cn/touchweixinqq/wxapp/act/img/addDesktop/minu-guide.png",
              status: 1
            }), o("领取奖励", "^主领奖按钮^弹屏引导加小程序^".concat(i.options.wxrefid || "", "^"));
          case 11:
          case "end":
            return t.stop()
        }
      }), a)
    })))()
  },
  addMyminiapp: function() {
    this.setData({
      showStatus: !0,
      statusImg: "https://file.40017.cn/touchweixinqq/wxapp/act/img/addDesktop/minu-guide.png",
      status: 1
    })
  },
  checkIsAddedToMyMiniProgram: function() {
    return new Promise((function(e, t) {
      wx.checkIsAddedToMyMiniProgram ? wx.checkIsAddedToMyMiniProgram({
        success: function(t) {
          e(t.added), console.log(t)
        },
        fail: function(t) {
          e(!1)
        }
      }) : e(!1)
    }))
  },
  openGuide: function() {
    wx.navigateTo({
      url: "/page/home/webview/webview?src=" + encodeURIComponent("https://wx.17u.cn/weimob/userrule?id=78")
    }), o("领奖攻略", "^攻略^".concat(getApp().globalData.scene, "^").concat(this.options.wxrefid || "", "^"))
  },
  receivePrize: function(e) {
    var n = this;
    return a(t().mark((function e() {
      var a;
      return t().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return a = "", e.prev = 1, e.next = 4, (0, s.encryptData)({
              activityId: n.options.id || "",
              prizeId: n.options.pid || ""
            });
          case 4:
            a = e.sent, e.next = 10;
            break;
          case 7:
            return e.prev = 7, e.t0 = e.catch(1), e.abrupt("return", void wx.showToast({
              title: "领奖失败",
              icon: "none"
            }));
          case 10:
            (0, i.ajax3)({
              apis: [{
                method: "xcxaddtableactivityjoinv4",
                data: {
                  isReceived: wx.getStorageSync("addDesktop-received") || 0,
                  activityId: n.options.id || "",
                  prizeId: n.options.pid || "",
                  xeData: a.data,
                  xeVersion: a.version
                }
              }],
              complete: function(e) {
                var t = wx.tcUtil.get(e, "data.Data.xcxaddtableactivityjoinv4.code", -1);
                0 == t ? (wx.setStorage({
                  key: "addDesktop-received",
                  data: 1
                }), n.setData({
                  statusImg: "https://file.40017.cn/touchweixinqq/wxapp/act/img/addDesktop/success1.png",
                  showStatus: !0,
                  status: 2
                }), o("领取奖励", "^主领奖按钮^领奖成功^".concat(n.options.wxrefid || "", "^"))) : wx.showToast({
                  title: 3 == t ? "您已经参加过该活动，请勿重复参与" : "奖品发放失败，请稍后再试",
                  icon: "none",
                  duration: 2e3
                })
              }
            });
          case 11:
          case "end":
            return e.stop()
        }
      }), e, null, [
        [1, 7]
      ])
    })))()
  },
  closeSuccess: function() {
    2 == this.data.status && this.closeStatus()
  },
  closeStatus: function() {
    this.setData({
      statusImg: "",
      showStatus: !1,
      status: 0
    })
  },
  scrollAssignArea: function() {
    var e = this;
    this.createIntersectionObserver().relativeToViewport({
      top: -30
    }).observe(".h1", (function(t) {
      t.intersectionRatio ? (e.setData({
        showBtn: !1
      }), o("滑动", "^上滑^")) : (e.setData({
        showBtn: !0
      }), o("滑动", "^下滑^"))
    }))
  }
});