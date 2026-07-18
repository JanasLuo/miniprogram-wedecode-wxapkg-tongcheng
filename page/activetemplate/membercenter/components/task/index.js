var t = require("../../../../../@babel/runtime/helpers/createForOfIteratorHelper"),
  e = require("../../util/index"),
  a = require("../../../../../util/util"),
  s = require("../../../../../util/userInfo");
Component({
  properties: {
    mutexTask: {
      type: Object,
      value: null
    },
    titleInfo: {
      type: Object,
      value: {
        title: "会员专属任务",
        sub: "我的奖励",
        subUrl: "/page/home/webview/webview?needwrap=1&src=https%3A%2F%2Fwx.17u.cn%2Fmemberfrontend%2Fapp%2Fprize4%23%2Fprizes%3FlevelOneIds%3D%255B%252218%2522%255D"
      }
    }
  },
  data: {
    tasksLadder: [],
    tasksCommon: [],
    isMutex: !1,
    _isFirst: !0
  },
  pageLifetimes: {
    show: function() {
      this.data._isFirst || this.getTaskList()
    }
  },
  lifetimes: {
    attached: function() {
      this.getTaskList()
    }
  },
  methods: {
    getTaskList: function() {
      var t = this;
      this.getTaskData("listLadderTaskByMember").then((function(a) {
        console.log(a);
        var s = a.data || !1,
          n = wx.tcUtil.get(a, "data.data", !1);
        if (!s || 1e4 != s.code || !n || n.length < 3) console.log(n), t.handleLadderData(n), t.getTaskCommon(n || []);
        else if (s && 1e4 == s.code && n) {
          t.handleLadderData(n), t.setData({
            tasksLadder: n.slice(0, 3)
          });
          var i = t.createIntersectionObserver();
          i.relativeToViewport({
            bottom: -100
          }).observe(".task", (function(t) {
            i.disconnect(), e.vm.ev("挑战任务^任务入口", "", "显示")
          }))
        }
      })).catch((function(e) {
        t.getTaskCommon([])
      })).finally((function() {
        t.setData({
          _isFirst: !1
        })
      }))
    },
    getTaskCommon: function(t) {
      var a = this;
      this.getTaskData("listTaskByMember").then((function(s) {
        console.log(s);
        var n = s.data || !1,
          i = wx.tcUtil.get(s, "data.data.tasks", !1);
        n && 1e4 == n.code && n.data && i && i.length > 0 ? (a.setData({
          tasksLadder: t,
          tasksCommon: i.slice(0, 3 - t.length)
        }), e.vm.ev("挑战任务^任务入口", "", "显示")) : t && t.length && (a.setData({
          tasksLadder: t.slice(0, 3)
        }), e.vm.ev("挑战任务^任务入口", "", "显示"))
      })).catch((function(s) {
        t && t.length && (a.setData({
          tasksLadder: t.slice(0, 3)
        }), e.vm.ev("挑战任务^任务入口", "", "显示"))
      }))
    },
    getTaskData: function(t) {
      return new Promise((function(e, n) {
        (0, s.getUnionid)((function(s, i, o, c) {
          (0, a.requestData)({
            url: "https://wx.17u.cn/taskplat/api/".concat(t),
            method: "post",
            header: {
              "Content-Type": "application/json;",
              platform: "WX_MP",
              userToken: c
            },
            data: {},
            success: function(t) {
              e(t)
            },
            fail: function(t) {
              n(!1)
            }
          })
        }), (function() {
          n(!1)
        }))
      }))
    },
    handleLadderData: function(e) {
      e && e.forEach((function(e) {
        var a = {
          allCount: 0,
          successCount: 0
        };
        if (1 == e.task.ladderModel) {
          a.allCount = e.ladderList.length;
          var s, n = 0,
            i = t(e.ladderList);
          try {
            for (i.s(); !(s = i.n()).done;) {
              var o = s.value;
              4 != o.status && 3 != o.status || n++
            }
          } catch (t) {
            i.e(t)
          } finally {
            i.f()
          }
          a.successCount = n
        } else a.allCount = e.task.allCount, a.successCount = e.task.successCount;
        e.task.DTcount = a
      }))
    },
    clickTask: function(t) {
      console.log(t);
      var e = t.currentTarget.dataset.item,
        a = t.currentTarget.dataset.ladder;
      this.handleTask(e, a)
    },
    handleTask: function(t, e, a) {
      if (t) {
        if (e);
        else if (!a && 1 == t.status && 1 == t.mutex) return this.data.mutexTask = t, this.triggerEvent("qIndex", !0), this.setData({
          isMutex: !0
        }), void console.log(this.data);
        this.jumpMyDetail(t, e)
      } else console.log("没有数据")
    },
    myPrize: function() {
      (0, e.go)(this.data.titleInfo.subUrl), e.vm.ev("挑战任务^我的奖励入口", "", "")
    },
    moreTask: function() {
      (0, e.go)("/page/home/webview/webview?src=https%3A%2F%2Fm.17u.cn%2Factivity%2Fsspa%2FchallengeTask%2Ftaskcenter&needwrap=1"), e.vm.ev("挑战任务^更多任务入口", "", "")
    },
    myDetail: function(t, e, a) {
      var s = t.currentTarget.dataset.item,
        n = t.currentTarget.dataset.ladder;
      this.jumpMyDetail(s, n)
    },
    jumpMyDetail: function(t, a) {
      var s = "";
      a ? (s = "https://m.17u.cn/activity/sspa/challengeTask/taskLadderDetail?activityCode=".concat(t.task.activityCode), e.vm.ev("挑战任务^任务入口", "挑战任务主标题：".concat(t.task.title, "^挑战任务按钮文案：").concat(t.task.action.buttonTitle, "^挑战任务ID：").concat(t.task.id), "")) : (s = "https://m.17u.cn/activity/sspa/challengeTask/taskDetail?taskId=".concat(t.guid), e.vm.ev("挑战任务^任务入口", "挑战任务主标题：".concat(t.title, "^挑战任务按钮文案：").concat(t.action.buttonTitle, "^挑战任务ID：").concat(t.id), "")), (0, e.go)("/page/home/webview/webview?needwrap=1&src=".concat(encodeURIComponent(s)))
    },
    cancel: function() {
      var t = this;
      this.setData({
        isMutex: !1
      }, (function() {
        t.triggerEvent("qIndex", !1)
      }))
    },
    confirm: function() {
      var t = this,
        a = this;
      this.setData({
        isMutex: !1
      }, (function() {
        t.triggerEvent("qIndex", !1), a.handleTask(a.data.mutexTask, !1, !0)
      }));
      var s = this.data.mutexTask || {};
      e.vm.ev("挑战任务^更多任务入口", "互斥任务弹窗领取点击^挑战任务主标题：".concat(s.title, "^挑战任务ID:").concat(s.id), "挑战任务^互斥任务弹窗", "")
    }
  }
});