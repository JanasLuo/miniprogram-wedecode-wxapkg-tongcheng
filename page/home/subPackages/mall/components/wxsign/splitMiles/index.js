var t = require("../utils"),
  a = t.ajax,
  i = (t.go, t.trackEvent),
  e = getApp();
Component({
  properties: {
    dkTaskInfo: {
      type: Object,
      value: {}
    },
    isTaskCom: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    milesNumList: [],
    mileInfo: "",
    activityInfo: "",
    isShowTaskPopup: !1,
    isShowRecord: !1,
    sTitleList: ["日期", "战况", "投入", "赚取"],
    isJoined: !1,
    joinList: [{
      createTime: "-",
      finishStatus: -1,
      getMileageAmount: 0,
      payMileageAmount: 0,
      sendMileageStatus: -1
    }],
    isShowActivity: !0
  },
  methods: {
    init: function() {
      this.getMileInfo(), this.getActivityInfo();
      var t = this.getStartAndEndDate(),
        a = t.startDate,
        i = t.endDate;
      this.getActivityRecord(a, i, 1)
    },
    getMileInfo: function() {
      var t = this;
      a({
        url: "wxmpsign/share/mileage/getTodayTotalShareMileage",
        method: "get",
        data: {}
      }).then((function(a) {
        var i = a.data || {};
        if (200 == i.code) {
          var e = i.data || {};
          t.convertToMilesNumList(e.totalMileage), t.setData({
            mileInfo: e
          })
        } else t.setData({
          isShowActivity: !1
        })
      })).catch((function(t) {}))
    },
    convertToMilesNumList: function(t) {
      var a = t.toString(),
        i = (a.length < 7 ? a.padStart(7, "0") : a).split("");
      return this.setData({
        milesNumList: i
      }), i
    },
    getActivityInfo: function() {
      var t = this;
      a({
        url: "wxmpsign/share/mileage/getShareMileageConfig",
        method: "get",
        data: {}
      }).then((function(a) {
        var i = a.data || {};
        if (200 == i.code) {
          var e = i.data || {};
          e.sendMileageTime = e.sendMileageTime.substring(0, 2), e.lastestSignTime = e.lastestSignTime.substring(0, 2), t.setData({
            activityInfo: e
          })
        } else t.setData({
          isShowActivity: !1
        })
      })).catch((function(t) {}))
    },
    signUpActivity: function() {
      var t = this;
      if (this.data.isJoined) return this.setData({
        isShowTaskPopup: !0
      }), void i("点击", "^打卡任务^", "^按钮：已报名成功^");
      a({
        url: "wxmpsign/share/mileage/participateInShareMileage",
        method: "post",
        data: {}
      }).then((function(a) {
        var e = a.data || {};
        if (200 == e.code) {
          e.data, t.setData({
            isShowTaskPopup: !0
          }), t.init(), t.triggerEvent("getNewHeader", {});
          var n = t.data.dkTaskInfo || {};
          0 == n.status ? t.startTask() : 1 == n.status && t.finishTask(), t.data.isTaskCom && t.triggerEvent("refreshMR", {})
        } else wx.showToast({
          title: e.msg || "报名失败，稍后重试~",
          icon: "none"
        });
        i("点击", "^打卡任务^", "^按钮：报名参与^")
      })).catch((function(t) {}))
    },
    getActivityRecord: function(t, n, s) {
      var o = this;
      a({
        url: "wxmpsign/share/mileage/getUserParticipationInfo",
        method: "post",
        data: {
          startDate: t || "",
          limitAmount: s || 30,
          endDate: n || ""
        }
      }).then((function(t) {
        var a = t.data || {};
        if (200 == a.code) {
          var n = a.data || [],
            c = [];
          s ? (o.setData({
            isJoined: n.length > 0
          }), setTimeout((function() {
            var t = e.globalData.wxrefid || "",
              a = o.data.mileInfo || {};
            i("曝光", "^打卡任务^", "^refid:".concat(t, "^按钮：").concat(o.data.isJoined ? "已报名成功" : "报名参与", "^今日奖池：").concat(a.totalMileage, "^报名人数：").concat(a.participateCount, "^"))
          }), 500)) : n.length > 0 && (n.map((function(t) {
            t.createTime = t.createTime.substring(5, 10), c.push(t)
          })), o.setData({
            joinList: c
          }))
        }
      })).catch((function(t) {}))
    },
    closeTPopup: function() {
      this.setData({
        isShowTaskPopup: !1
      })
    },
    clickShareTask: function() {
      this.closeTPopup(), i("点击", "^打卡任务弹窗^", "^分享按钮^")
    },
    closeRecordPopup: function() {
      this.data.isShowRecord || (this.getActivityRecord(), i("点击", "^打卡任务^", "^按钮：记录^")), this.setData({
        isShowRecord: !this.data.isShowRecord
      })
    },
    getStartAndEndDate: function() {
      var t = new Date,
        a = t.getFullYear(),
        i = String(t.getMonth() + 1).padStart(2, "0"),
        e = String(t.getDate()).padStart(2, "0");
      return {
        startDate: "".concat(a, "-").concat(i, "-").concat(e, " 00:00:00"),
        endDate: "".concat(a, "-").concat(i, "-").concat(e, " 23:59:59")
      }
    },
    getAcInfo: function() {
      return this.data.activityInfo
    },
    a: function() {},
    startTask: function() {
      var t = this;
      a({
        url: "qiushiinnerapi/task/startTask",
        method: "post",
        data: {
          detailGuid: "taskDetail-2026-zsdyssjz",
          schemeGuid: "task-2025-nflygijg"
        }
      }).then((function(a) {
        0 == (a.data || {}).code && t.finishTask()
      })).catch((function(t) {
        console.log(t)
      }))
    },
    finishTask: function() {
      var t = this;
      a({
        url: "qiushiinnerapi/task/finishTask",
        method: "post",
        data: {
          detailGuid: "taskDetail-2026-zsdyssjz",
          schemeGuid: "task-2025-nflygijg"
        }
      }).then((function(a) {
        0 == (a.data || {}).code && t.triggerEvent("getMRTaskList", {})
      })).catch((function(t) {
        console.log(t)
      }))
    }
  },
  lifetimes: {
    attached: function() {
      this.init()
    },
    ready: function() {},
    detached: function() {}
  }
});