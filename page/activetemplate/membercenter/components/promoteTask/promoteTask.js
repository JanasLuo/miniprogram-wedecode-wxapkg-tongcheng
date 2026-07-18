require("../../../../../@babel/runtime/helpers/Arrayincludes");
var t = require("../../util/index"),
  e = t.ajaxTask,
  i = t.go,
  a = t.vm;
Component({
  properties: {
    pureDataPattern: /^_/
  },
  data: {
    isInit: !1,
    task: null,
    taskInfo: null,
    _isFirst: !0
  },
  lifetimes: {
    attached: function() {
      this.startMemberTask()
    },
    ready: function() {},
    detached: function() {}
  },
  pageLifetimes: {
    show: function() {
      console.log("promoteTask show", this.data._isFirst), this.data._isFirst || this.startMemberTask()
    },
    hide: function() {}
  },
  methods: {
    startMemberTask: function() {
      var t = this;
      e({
        url: "center/memberTask",
        method: "post",
        data: {}
      }).then((function(e) {
        var i = e.data,
          n = null,
          s = !1;
        if (1e4 == i.code && i.data) {
          for (var o = i.data.tasks, c = 0; c < o.length; c++) {
            var r = o[c];
            if ([1, 2, 3, 5].includes(r.status)) {
              n = r;
              break
            }
          }
          n ? (s = !0, wx.nextTick((function() {
            t.changeMargin()
          })), a.ev("升保级任务", "任务名称：".concat(n.subTitle), "显示")) : s = !1
        }
        t.setData({
          task: n,
          taskInfo: s ? t.getTaskInfo(n) : null,
          isInit: s,
          _isFirst: !1
        })
      })).catch((function() {
        t.setData({
          isInit: !1,
          _isFirst: !1
        })
      }))
    },
    getTaskInfo: function(t) {
      var e = {},
        i = t.status,
        a = null,
        n = "已领任务";
      return 1 == i ? (a = t.endTime, n = "未开始") : 2 == i ? a = t.recordEndTime : [3, 5].includes(i) && (a = t.prizeEndTime), e.expeired = a && a.split(" ")[0], e.tips = n, e
    },
    changeMargin: function() {
      var t = this,
        e = t.createSelectorQuery();
      e.select("#taskStatus").boundingClientRect(), e.select(".pace .l-top .sel").boundingClientRect(), e.select("#taskPrize").boundingClientRect(), e.select(".pace .l-top .prize").boundingClientRect(), e.exec((function(e) {
        var i, a, n, s;
        if (e[0] && e[1] && e[2] && e[3]) {
          var o = ((null === (i = e[0]) || void 0 === i ? void 0 : i.width) - (null === (a = e[1]) || void 0 === a ? void 0 : a.width)) / 2,
            c = ((null === (n = e[2]) || void 0 === n ? void 0 : n.width) - (null === (s = e[3]) || void 0 === s ? void 0 : s.width)) / 2;
          t.setData({
            taskStatusMarginLeft: o,
            taskPrizeMarginRight: c
          })
        }
      }))
    },
    clickButton: function() {
      var t, e, n;
      a.ev("升保级任务", "任务名称：".concat(this.data.task.subTitle, "^按钮文案：").concat(null === (t = this.data.task.action) || void 0 === t ? void 0 : t.buttonTitle), "点击"), i(null === (e = this.data.task) || void 0 === e || null === (n = e.action) || void 0 === n ? void 0 : n.buttonUrl)
    },
    clickAll: function() {
      a.ev("升保级任务^全部入口", "任务名称：".concat(this.data.task.subTitle), "点击");
      var t = "https://m.17u.cn/activity/sspa/challengeTask/taskcenter";
      t = "/page/home/webview/webview?needwrap=1&src=".concat(encodeURIComponent(t)), i(t)
    }
  }
});