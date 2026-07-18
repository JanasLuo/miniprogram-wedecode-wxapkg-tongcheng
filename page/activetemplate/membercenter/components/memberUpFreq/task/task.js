require("../../../../../../@babel/runtime/helpers/Arrayincludes");
var t = require("../../../../../../@babel/runtime/helpers/objectSpread2"),
  e = require("../../../util/index"),
  a = e.ajax,
  i = e.go,
  n = e.showToast,
  r = e.formatTime,
  s = e.changeUrlParamValue,
  l = e.vmV3;
Component({
  properties: {
    type: {
      type: Number,
      value: 0
    },
    diffGradeScore: {
      type: Number,
      value: 0
    },
    gradeScore: {
      type: Number,
      value: 0
    }
  },
  data: {
    showType: -1,
    generalTask: null,
    _taskNormTitle: "",
    challengeTask: null,
    taskStatusMarginLeft: null,
    taskPrizeMarginRight: null,
    btnText: "",
    _timer: null,
    timeObj: null,
    _isFirst: !0,
    _isDoing: !1
  },
  lifetimes: {
    attached: function() {
      this.getMemberTaskDetail()
    },
    detached: function() {
      this.data._timer && clearInterval(this.data._timer), this.setData({
        _timer: null
      })
    }
  },
  methods: {
    onPageShow: function() {
      console.log("memberUpFreq-onPageShow-task"), this.data._isFirst || this.getMemberTaskDetail()
    },
    getMemberTaskDetail: function() {
      var e = this;
      a({
        url: "membertask/detail",
        method: "post"
      }).then((function(a) {
        var i = a.data || {};
        if (200 == i.code && i.data) {
          var n = i.data,
            r = n.generalTask,
            s = n.challengeTask,
            c = {},
            o = s ? 1 : r ? 0 : -1;
          1 == o ? (c.challengeTask = s, c.btnText = 1 == s.status ? "我要参加" : 2 == s.status ? "查看任务" : "去领奖") : 0 == o && (c.generalTask = r);
          var d = 1 == o ? s.endTime - i.sysTime : -1;
          d >= 0 && e.startCount(d), e.setData(t({
            showType: o,
            _taskNormTitle: "还差".concat(e.data.gradeScore || 0, "等级分").concat(1 == e.data.type ? "升级" : "保级")
          }, c)), 1 == o ? (l.evFreq("挑战任务模块^特殊", "曝光^标题：".concat(s.subTitle), "曝光"), wx.nextTick((function() {
            e.changeMargin()
          }))) : 0 == o && l.evFreq("挑战任务模块^一般", "曝光^标题：".concat(e.data._taskNormTitle, "^当前等级分：").concat(e.data.gradeScore), "曝光")
        }
      })).finally((function() {
        e.setData({
          _isFirst: !1
        })
      }))
    },
    changeMargin: function() {
      var t = this,
        e = this.createSelectorQuery();
      e.select("#taskStatus").boundingClientRect(), e.select(".task .left .sel").boundingClientRect(), e.select("#taskPrize").boundingClientRect(), e.select(".task .left .prize").boundingClientRect(), e.exec((function(e) {
        var a, i, n, r, s = ((null === (a = e[0]) || void 0 === a ? void 0 : a.width) - (null === (i = e[1]) || void 0 === i ? void 0 : i.width)) / 2,
          l = ((null === (n = e[2]) || void 0 === n ? void 0 : n.width) - (null === (r = e[3]) || void 0 === r ? void 0 : r.width)) / 2;
        t.setData({
          taskStatusMarginLeft: s,
          taskPrizeMarginRight: l
        })
      }))
    },
    startCount: function(t) {
      var e = this;
      if (this.data._timer && (clearInterval(this.data._timer), this.setData({
          _timer: null
        })), t > 0) {
        var a = setInterval((function() {
          if (t <= 0) return clearInterval(e.data._timer), e.setData({
            _timer: null
          }), void e.getMemberTaskDetail();
          e.setData({
            timeObj: r(t)
          }), t -= 1e3
        }), 1e3);
        this.setData({
          _timer: a
        })
      }
    },
    clickGeneralTaskHotel: function() {
      l.evFreq("挑战任务模块^一般", "点击：住酒店^标题：".concat(this.data._taskNormTitle, "^当前等级分：").concat(this.data.gradeScore), "点击"), this.goHome(this.data.generalTask.hotelUrl)
    },
    clickGeneralTaskFlight: function() {
      l.evFreq("挑战任务模块^一般", "点击：订机票^标题：".concat(this.data._taskNormTitle, "^当前等级分：").concat(this.data.gradeScore), "点击"), this.goHome(this.data.generalTask.flightUrl)
    },
    goHome: function(t) {
      var e = t;
      e = e.includes("wxrefid") ? s(e, "wxrefid", l.wxrefid) : "".concat(e).concat(e.includes("?") ? "&" : "?", "wxrefid=").concat(l.wxrefid), i(e)
    },
    clickChallengeTask: function() {
      var t = this.data.challengeTask;
      l.evFreq("挑战任务模块^特殊", "点击：".concat(this.data.btnText, "^标题：").concat(t.subTitle), "点击"), 1 != t.status ? i(t.detailUrl) : this.getReceive(t)
    },
    getReceive: function(t) {
      var e = this;
      if (!this.data._isDoing) {
        this.setData({
          _isDoing: !0
        });
        var r = "";
        a({
          url: "membertask/receive",
          method: "post",
          data: {
            type: 1,
            taskId: t.taskId
          }
        }).then((function(a) {
          var s = a.data || {};
          if (200 == s.code && s.data) return e.getMemberTaskDetail(), n("领取成功"), void setTimeout((function() {
            i(t.detailUrl)
          }), 100);
          r = s.msg || "领取失败，请稍后再试"
        })).catch((function() {
          r = "领取失败，请稍后再试"
        })).finally((function() {
          r && n(r), l.evFreq("挑战任务模块^特殊", "点击：".concat(e.data.btnText, "_").concat(r || "成功", "^标题：").concat(t.subTitle), "点击"), e.setData({
            _isDoing: !1
          })
        }))
      }
    }
  }
});