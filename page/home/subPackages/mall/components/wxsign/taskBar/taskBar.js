var t = require("../utils"),
  a = t.ajax,
  e = (t.go, t.trackEvent),
  i = (t.getFiveDays, t.getStorageSync, t.setStorageSync);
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
    isShowTaskBar: {
      type: Boolean,
      value: ""
    }
  },
  data: {
    taskInfo: {}
  },
  methods: {
    init: function() {
      this.getTaskDetail()
    },
    getTaskDetail: function() {
      var t = this;
      a({
        url: "qiushiinnerapi/task/detail",
        method: "post",
        data: {
          detailGuid: t.data.detailGuid,
          schemeGuid: t.data.schemeGuid
        }
      }).then((function(a) {
        var s = a.data || {};
        if (0 == s.code) {
          s = s.data || {};
          var d = wx.tcUtil.get(s, "taskDetails[0]", {}),
            n = new Date((new Date).toLocaleDateString()).getTime() + 864e5 - parseInt((new Date).getTime());
          "taskDetail-2025-hqishsam" == t.data.detailGuid && (d.btnText = "再赚里程", d.taskBarText = "完成一次火车票查询", i("".concat(t.data.detailGuid, "-status"), d.status, n)), t.setData({
            taskInfo: d
          }), 0 == d.status && t.startTask(), t.data.isShowTaskBar && 1 == d.status && e("点击", "^ 平台:【微信小程序】^ 首页签到弹窗 ^ 任务引导栏 ^ 页面加载 ^", "^ 任务 ID:".concat(t.data.detailGuid, "^ 任务状态:未完成^"))
        }
      })).catch((function(t) {}))
    },
    startTask: function() {
      var t = this;
      a({
        url: "qiushiinnerapi/task/startTask",
        method: "post",
        data: {
          detailGuid: t.data.detailGuid,
          schemeGuid: t.data.schemeGuid
        }
      }).then((function(a) {
        0 == (a.data || {}).code && "taskDetail-2025-hqishsam" == t.data.detailGuid && t.getTaskDetail()
      })).catch((function(t) {}))
    },
    doNewTask: function() {
      this.triggerEvent("closePopup"), e("点击", "^ 平台:【微信小程序】^ 首页签到弹窗 ^ 任务引导栏 ^ 再赚里程按钮 ^", "^里程签到结果:跳转成功^")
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