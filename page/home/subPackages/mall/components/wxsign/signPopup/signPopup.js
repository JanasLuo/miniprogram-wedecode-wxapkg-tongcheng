var t = require("../utils"),
  n = t.ajax,
  e = (t.go, t.trackEvent),
  a = (t.getFiveDays, t.participatedYesterday),
  i = (t.subscription, t.setStorageSync),
  o = t.getStorageSync,
  s = require("../../../../../../../page/components/subscription/subscriptionCom");
getApp();
Component({
  properties: {
    isShowSignPopup: {
      type: Boolean,
      value: ""
    },
    fissionInfo: {
      type: Object,
      value: {}
    },
    isMore: {
      type: Boolean,
      value: !1
    }
  },
  observers: {
    isShowSignPopup: function(t, n) {
      t && (this.init(), o("sign_popup_sub") && this.setData({
        isSub: !0
      }))
    }
  },
  data: {
    signWeekDate: "",
    signInfo: {},
    signMileage: "",
    isSub: !1
  },
  methods: {
    init: function() {
      this.getSignInfo(!0)
    },
    getShowDate: function() {
      var t, n, e = this.data.signInfo || {},
        a = !!e.todaySigned,
        i = (Number(e.periodContinuedSignDays) || 0) % 7,
        o = new Date;
      o.setHours(12, 0, 0, 0);
      var s = Number(e.signMileage) || 0;
      a && 0 == i ? (t = i - 6, n = i) : a || 2 != s ? a ? (t = 1 - i, n = 7 - i) : (t = -i, n = 7 - i - 1) : (t = 0, n = 6);
      var c = new Date(o);
      c.setDate(c.getDate() + t);
      var g = new Date(o);
      g.setDate(g.getDate() + n);
      var r = function(t) {
          return t < 10 ? "0" + t : "" + t
        },
        u = function(t) {
          return t.getFullYear() + "-" + r(t.getMonth() + 1) + "-" + r(t.getDate())
        };
      return {
        beginDate: u(c),
        endDate: u(g)
      }
    },
    getsignCalendar: function(t) {
      var a = this,
        i = this.getShowDate(),
        o = i.beginDate,
        s = i.endDate;
      console.log("signCalendar", o, s), n({
        url: "wxmpsign/sign/signCalendar",
        method: "post",
        data: {
          beginDate: o,
          endDate: s
        }
      }).then((function(n) {
        var i = n.data || {};
        if (200 == i.code) {
          i = i.data || {};
          var o = new Date(i.today).getTime();
          i.dateInfo && i.dateInfo.forEach((function(t, n) {
            t.day = t.date.substr(-5).replace("-", "."), o > new Date(t.date).getTime() ? t.pass = !0 : t.pass = !1, t.active = !1, t.days = n + 1, i.today == t.date && (t.isToday = !0)
          }));
          var s = 0;
          if (i.dateInfo.forEach((function(t) {
              s += t.mileage
            })), a.setData({
              signWeekDate: i,
              totalMile: s
            }), console.log("signCalendar", s, a.data.signWeekDate), t) {
            var c = a.data.signInfo || {};
            e("曝光", "^平台:【微信小程序】^ 签到激励 ^ 连续签到领里程弹窗 ^ 页面加载^", "^弹窗状态: ".concat(a.data.isMore ? "二次弹出" : "首次弹出", "^ 当前签到天数:").concat(c.periodContinuedSignDays, "^ 累计最高里程:").concat(s, " 里程^")), 2 != a.data.fissionInfo.status && a.data.signInfo.todaySigned && a.data.signInfo.canSign && e("曝光", "^ 平台:【微信小程序】^ 签到激励 ^ 分享任务栏 ^ 邀好友赚里程 ^", "^ 分享奖励里程:+".concat(a.data.fissionInfo.todaySignMileageCount, "里程^")), e("曝光", "签到—订阅消息授权", "^状态:".concat(a.data.isSub ? "已订阅" : "未订阅", "^调用账户:[public]^模板类型:[一次性]^模板ID:[6QKGIzWMQTKOdoJ61PiST50BE0hO-myJ0MrByFbLKtA]^调用类型:[弹窗曝光]^"))
          }
        }
      })).catch((function(t) {}))
    },
    getSignInfo: function(t) {
      var e = this;
      n({
        url: "wxmpsign/sign/getSignInfo",
        method: "post",
        data: {}
      }).then((function(n) {
        var a = n.data || {};
        200 == a.code && (a = a.data || {}, e.setData({
          signInfo: a
        }), e.getsignCalendar(t))
      })).catch((function(t) {}))
    },
    saveSignInfo: function() {
      var t = this;
      t.data.signInfo.todaySigned || n({
        url: "wxmpsign/sign/saveSignInfo",
        method: "post",
        data: {}
      }).then((function(n) {
        var i = n.data || {};
        200 == i.code ? (i = i.data || {}, t.setData({
          signMileage: i.totalIncome
        }), t.triggerEvent("refreshSignData", {}), a(), e("曝光", "^ 平台:【微信小程序】^ 签到激励 ^ 分享任务栏 ^ 邀好友赚里程 ^", "^ 分享奖励里程:+".concat(i.totalIncome, "里程^")), e("点击", "^ 平台:【微信小程序】^ 签到激励 ^ 签到弹窗 ^ 签到领取按钮 ^", "^ 操作结果:签到成功^ 本次获得里程:".concat(i.signMileage, "^ 当前连续天数:").concat(i.periodContinuedSignDays, "^"))) : (wx.showToast({
          title: i.msg || "签到失败~",
          icon: "none"
        }), e("点击", "^ 平台:【微信小程序】^ 签到激励 ^ 签到弹窗 ^ 签到领取按钮 ^", "^ 操作结果:签到失败")), t.getSignInfo()
      }))
    },
    closePopup: function() {
      this.setData({
        isShowSignPopup: !1
      })
    },
    finishTask: function() {
      console.log("finist");
      var t = this.selectComponent("#taskBar");
      t && t.finishTask()
    },
    clickShareFission: function() {
      console.log("clickShareFission2"), this.triggerEvent("clickShareFission", {}), e("点击", "^ 平台:【微信小程序】^ 签到激励 ^ 分享任务栏 ^ 去分享按钮 ^", "^ 分享渠道:【微信】^")
    },
    subscription: function() {
      var t = ["6QKGIzWMQTKOdoJ61PiST50BE0hO-myJ0MrByFbLKtA"],
        n = this;
      1 != s.canSubscribe() ? s.Subscription(t, "public", "一次性", "按钮").then((function(a) {
        if ("accept" == a[t]) {
          var o = new Date((new Date).toLocaleDateString()).getTime() + 864e5 - parseInt((new Date).getTime());
          i("sign_popup_sub", !0, o), wx.showToast({
            title: "订阅成功~",
            icon: "none"
          }), n.setData({
            isSub: !0
          })
        } else "reject" == a[t] && wx.showToast({
          title: "请在【设置-通知管理】打开消息提醒才能订阅成功哦~",
          icon: "none"
        });
        e("点击", "签到—订阅消息授权", "^状态:".concat("accept" == a[t] ? "已订阅" : "未订阅", "^调用账户:[public]^模板类型:[一次性]^模板ID:[6QKGIzWMQTKOdoJ61PiST50BE0hO-myJ0MrByFbLKtA]^调用类型:[弹窗曝光]^"))
      })).catch((function(t) {
        wx.showToast({
          title: "订阅失败~",
          icon: "none"
        }), e("点击", "签到—订阅消息授权", "^状态:未订阅^调用账户:[public]^模板类型:[一次性]^模板ID:[6QKGIzWMQTKOdoJ61PiST50BE0hO-myJ0MrByFbLKtA]^调用类型:[弹窗曝光]^")
      })) : wx.showToast({
        title: "订阅失败~",
        icon: "none"
      })
    },
    a: function() {}
  },
  lifetimes: {
    attached: function() {},
    ready: function() {},
    detached: function() {}
  }
});