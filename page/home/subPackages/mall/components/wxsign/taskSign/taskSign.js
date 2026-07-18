var t = require("../utils"),
  i = t.ajax,
  a = (t.go, t.trackEvent),
  e = t.getFiveDays,
  n = t.getStorageSync,
  s = t.participatedYesterday;
getApp();
Component({
  properties: {
    detailGuid: {
      type: String,
      value: ""
    },
    schemeGuid: {
      type: String,
      value: ""
    },
    isShowTaskSign: {
      type: Boolean,
      value: ""
    },
    isNeedSignInfo: {
      type: Boolean,
      value: ""
    }
  },
  observers: {
    isShowTaskSign: function(t, i) {
      t && (this.init(!0), console.log("isShowTaskSign"))
    }
  },
  data: {
    signWeekDate: {},
    signInfo: {},
    signMileage: "",
    isSaveSign: !1
  },
  methods: {
    init: function() {
      this.getsignCalendar(), this.getSignInfo()
    },
    getsignCalendar: function(t) {
      var n = this,
        s = {};
      s.beginDate = e()[0], s.endDate = e()[4], i({
        url: "wxmpsign/sign/signCalendar",
        method: "post",
        data: s
      }).then((function(i) {
        var e = i.data || {};
        if (200 == e.code) {
          e = e.data || {};
          var s = new Date(e.today).getTime();
          e.dateInfo && e.dateInfo.forEach((function(t, i) {
            t.day = t.date.substr(-5).replace("-", "."), s > new Date(t.date).getTime() ? t.pass = !0 : t.pass = !1, t.active = !1, t.days = i + 1, e.today == t.date && (t.isToday = !0)
          })), n.setData({
            signWeekDate: e
          }), console.log("signCalendar", n.data.signWeekDate), 0 != e.todaySigned || n.data.isSaveSign || (n.setData({
            isSaveSign: !0
          }), n.saveSignInfo()), t && a("曝光", "^ 平台:【微信小程序】^ 首页签到弹窗 ^ 签到弹窗 ^ 页面加载 ^", "^ 弹窗状态:首次弹出^ 连续签到天数:".concat(e.periodContinuedSignDays, "天^"))
        }
      })).catch((function(t) {}))
    },
    getSignInfo: function() {
      var t = this,
        a = this;
      i({
        url: "wxmpsign/sign/getSignInfo",
        method: "post",
        data: {}
      }).then((function(i) {
        var e = i.data || {};
        200 == e.code && (e = e.data || {}, a.setData({
          signInfo: e
        }), console.log("signInfo", e), t.triggerEvent("getSignData", {
          isSign: e.todaySigned,
          signMileage: e.tomorrowMileage
        }))
      })).catch((function(t) {}))
    },
    saveSignInfo: function() {
      var t = this;
      i({
        url: "wxmpsign/sign/saveSignInfo",
        method: "post",
        data: {}
      }).then((function(i) {
        var e = i.data || {};
        200 == e.code ? (e = e.data || {}, t.setData({
          signMileage: e.totalIncome
        }), s(), a("曝光", "^ 平台:【微信小程序】^ 首页签到弹窗 ^ 签到弹窗 ^ 页面加载 ^", "^签到状态：【签到成功】^")) : wx.showToast({
          title: "领取失败明日再来",
          icon: "none"
        }), t.init()
      })).catch((function(i) {
        wx.showToast({
          title: "领取失败明日再来",
          icon: "none"
        }), t.init()
      }))
    },
    closePopup: function() {
      this.setData({
        isShowTaskSign: !1
      }), this.triggerEvent("closeSignTask", {
        isClose: !0
      })
    },
    finishTask: function() {
      if (n("".concat(this.data.detailGuid, "-status"))) {
        var t = this;
        i({
          url: "qiushiinnerapi/task/finishTask",
          method: "post",
          data: {
            detailGuid: t.data.detailGuid,
            schemeGuid: t.data.schemeGuid
          }
        }).then((function(i) {
          0 == (i.data || {}).code && t.sendTaskPrize()
        })).catch((function(t) {}))
      }
    },
    sendTaskPrize: function() {
      i({
        url: "qiushiinnerapi/task/sendTaskPrize",
        method: "post",
        data: {
          detailGuid: this.data.detailGuid,
          schemeGuid: this.data.schemeGuid
        }
      }).then((function(t) {
        (t.data || {}).code
      })).catch((function(t) {}))
    }
  },
  lifetimes: {
    attached: function() {
      this.data.isNeedSignInfo && this.getSignInfo()
    },
    ready: function() {},
    detached: function() {}
  }
});