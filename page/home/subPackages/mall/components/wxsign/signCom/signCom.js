var t = require("../../../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  a = require("../../../../../../../@babel/runtime/helpers/asyncToGenerator"),
  e = require("../utils"),
  i = e.ajax,
  n = e.go,
  s = e.trackEvent,
  o = e.getFiveDays,
  d = e.participatedYesterday,
  c = (getApp(), wx.tcUtil.debounce);
Component({
  properties: {},
  observers: {},
  data: {
    signWeekDate: {},
    signInfo: "",
    signMileage: "",
    headerTop: "",
    remainCoin: 0
  },
  methods: {
    getInfo: function() {
      var e = this;
      return a(t().mark((function a() {
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              e.getsignCalendar(), e.getSignInfo(), e.getTrainTaskDetail(), e.getMileInfo();
            case 1:
            case "end":
              return t.stop()
          }
        }), a)
      })))()
    },
    getsignCalendar: function() {
      var t = this,
        a = {};
      a.beginDate = o()[0], a.endDate = o()[4], i({
        url: "wxmpsign/sign/signCalendar",
        method: "post",
        data: a
      }).then((function(a) {
        var e = a.data || {};
        if (200 == e.code) {
          e = e.data || {};
          var i = new Date(e.today).getTime();
          e.dateInfo && e.dateInfo.forEach((function(t, a) {
            t.day = t.date.substr(-5).replace("-", "."), i > new Date(t.date).getTime() ? t.pass = !0 : t.pass = !1, t.active = !1, t.days = a + 1, e.today == t.date && (t.isToday = !0)
          })), t.setData({
            signWeekDate: e
          }), console.log("signCalendar", t.data.signWeekDate)
        }
      })).catch((function(t) {
        console.log(t)
      }))
    },
    getSignInfo: function() {
      var t = this,
        a = this;
      i({
        url: "wxmpsign/sign/getSignInfo",
        method: "post",
        data: {}
      }).then((function(e) {
        var i = e.data || {};
        200 == i.code && (i = i.data || {}, a.setData({
          signInfo: i
        }), console.log("signInfo", i), t.triggerEvent("getSignData", {
          todaySigned: i.todaySigned
        }), 0 == i.todaySigned && s("曝光", "火车票首页tab栏", "^签到按钮：立即签到 ^"))
      })).catch((function(t) {
        console.log(t)
      }))
    },
    getMileInfo: function() {
      var t = this;
      i({
        url: "wxmpsign/home/top",
        method: "post",
        data: {}
      }).then((function(a) {
        var e = a.data || {};
        200 == e.code && (e = e.data || {}, t.setData({
          headerTop: e,
          remainCoin: e.remainCoin
        }))
      }))
    },
    saveSignInfo: function() {
      var t = this;
      i({
        url: "wxmpsign/sign/saveSignInfo",
        method: "post",
        data: {}
      }).then((function(a) {
        var e = a.data || {};
        if (200 == e.code) {
          e = e.data || {}, t.setData({
            signMileage: e.totalIncome,
            isSign: !0
          }), wx.showToast({
            title: "签到成功~",
            icon: "none"
          });
          var i = t.data.trainTaskDetail || {},
            n = t.data.trainTaskScheme || {};
          t.startTask(i, n.schemeGuid), d()
        } else wx.showToast({
          title: e.msg || "签到失败明日再来",
          icon: "none"
        });
        t.getInfo(), s("点击", "火车票首页tab栏", "^签到按钮：立即签到 ^")
      })).catch((function(a) {
        wx.showToast({
          title: "签到失败明日再来",
          icon: "none"
        }), t.getInfo()
      }))
    },
    getTrainTaskDetail: function() {
      var t = this;
      i({
        url: "qiushiinnerapi/task/detail",
        method: "post",
        data: {
          detailGuid: "taskDetail-2025-hqishsam",
          schemeGuid: "task-2025-nflygijg"
        }
      }).then((function(a) {
        var e = a.data || {};
        if (0 == e.code) {
          e = e.data || {};
          var i = wx.tcUtil.get(e, "taskDetails[0]", {}),
            n = wx.getStorageSync("train_toListTime");
          1 == i.status && t.isToday(n) && t.finishTask(i, e.taskScheme.schemeGuid), t.setData({
            trainTaskDetail: i,
            trainTaskScheme: e.taskScheme
          });
          var o = t.data.signInfo || {};
          (t.data.isSign || o.todaySigned) && s("曝光", "火车票首页tab栏", "^搜索按钮：".concat(0 == i.status || 1 == i.status ? "去搜索" : 2 == i.status ? "领奖励" : "", " ^"))
        }
      })).catch((function(t) {
        console.log(t)
      }))
    },
    isToday: function(t) {
      var a = new Date,
        e = new Date(a.getFullYear(), a.getMonth(), a.getDate()).getTime();
      return t >= e && t <= e + 864e5 - 1
    },
    startTask: function(t, a) {
      var e = this;
      i({
        url: "qiushiinnerapi/task/startTask",
        method: "post",
        data: {
          detailGuid: t.detailGuid || "",
          schemeGuid: a || ""
        }
      }).then((function(a) {
        0 == (a.data || {}).code && 0 == t.taskType && "taskDetail-2025-hqishsam" == t.detailGuid && e.getTrainTaskDetail()
      })).catch((function(t) {
        console.log(t)
      }))
    },
    finishTask: function(t, a) {
      var e = this;
      i({
        url: "qiushiinnerapi/task/finishTask",
        method: "post",
        data: {
          detailGuid: t.detailGuid || "",
          schemeGuid: a || ""
        }
      }).then((function(a) {
        0 == (a.data || {}).code && 0 == t.taskType && "taskDetail-2025-hqishsam" == t.detailGuid && e.getTrainTaskDetail()
      })).catch((function(t) {
        console.log(t)
      }))
    },
    sendTaskPrize: function(t, a) {
      var e = this;
      i({
        url: "qiushiinnerapi/task/sendTaskPrize",
        method: "post",
        data: {
          detailGuid: t.detailGuid || "",
          schemeGuid: a || ""
        }
      }).then((function(a) {
        0 == (a.data || {}).code ? (0 == t.taskType && "taskDetail-2025-hqishsam" == t.detailGuid && (e.getTrainTaskDetail(), e.getMileInfo()), wx.showToast({
          title: "领取成功",
          icon: "none"
        })) : e.getTrainTaskDetail()
      })).catch((function(t) {
        console.log(t)
      }))
    },
    trainTipsClick: c((function() {
      var t = this.data.trainTaskDetail,
        a = this.data.trainTaskScheme.schemeGuid;
      0 == t.status ? this.startTask(t, a) : 1 == t.status ? n("/page/home/index/index?wxrefid=2000376870&tab=0") : 2 == t.status && this.sendTaskPrize(t, a, !0), s("点击", "火车票首页tab栏", "^搜索按钮：".concat(0 == t.status || 1 == t.status ? "去搜索" : 2 == t.status ? "领奖励" : "", " ^"))
    }), 200, !0)
  },
  pageLifetimes: {
    show: function() {
      this.getInfo()
    },
    hide: function() {}
  },
  lifetimes: {
    attached: function() {
      this.getInfo();
      var t = getApp().globalData.scene;
      s("曝光", "火车票首页tab栏", "^访问^微信场景值:".concat(t, "^")), console.log("signCom-attached")
    },
    ready: function() {},
    detached: function() {}
  }
});