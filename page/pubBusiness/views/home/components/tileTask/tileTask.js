require("../../../../../../@babel/runtime/helpers/Arrayincludes");
var t = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");
var e = require("../../../../config"),
  a = require("../../../../util/storage"),
  i = require("../../../../util/tool"),
  n = require("../../../../util/wrapConfig"),
  o = require("../util");
Component((0, n.wrapComponentConfig)({
  properties: {
    privateStrategy: {
      type: Object,
      value: {}
    }
  },
  data: {
    avatarPic: "https://pic5.40017.cn/i/ori/1FFfbNMOWTS.png",
    taskList: [],
    wealData: {},
    initDone: !1,
    joinedInfo: {},
    joinedInfoWeal: {},
    privateContentData: {},
    privateContentDataWeal: {}
  },
  lifetimes: {
    attached: function() {
      (0, a.removeStorageSync)("home_tile_task_click"), this.init()
    }
  },
  pageLifetimes: {
    show: function() {
      (0, a.getStorageSync)("home_tile_task_click") && (this.init(), (0, a.removeStorageSync)("home_tile_task_click"))
    }
  },
  methods: {
    init: function() {
      var a = this;
      return function(t) {
        return function() {
          var e = t.apply(this, arguments);
          return new Promise((function(t, a) {
            return function i(n, o) {
              try {
                var r = e[n](o),
                  s = r.value
              } catch (t) {
                return void a(t)
              }
              return r.done ? void t(s) : Promise.resolve(s).then((function(t) {
                i("next", t)
              }), (function(t) {
                i("throw", t)
              }))
            }("next")
          }))
        }
      }(t().mark((function n() {
        var o, r, s, c, l, v;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.next = 2, (0, i.djRequest)({
                method: "POST",
                url: e.baseURL + "/vacation/webapp/home/tileTask",
                data: {}
              });
            case 2:
              o = t.sent, s = (r = o || {}).wealData, c = void 0 === s ? {} : s, l = r.taskList, v = void 0 === l ? [] : l, a.setData({
                taskList: v,
                wealData: c
              }, a.handlePrivateTask);
            case 5:
            case "end":
              return t.stop()
          }
        }), n, a)
      })))()
    },
    handlePrivateTask: function() {
      var t = this.data,
        e = t.taskList,
        a = void 0 === e ? [] : e,
        i = t.wealData,
        n = void 0 === i ? {} : i,
        o = t.initDone,
        r = a.find((function(t) {
          return "private" === t.taskType
        }));
      this.handlePrivateTaskItem(r), this.handlePrivateTaskItem(n), !o && this.trackView(), this.setData({
        taskList: a,
        wealData: n,
        initDone: !0
      })
    },
    handlePrivateTaskItem: function(t) {
      var e = this.data,
        i = e.joinedInfo.joined,
        n = e.joinedInfoWeal.joined,
        o = "home_tile_task_" + t.taskType;
      "private" === t.taskType ? t.hasDoneFinal = i : "privateWeal" === t.taskType && (t.hasDoneFinal = n && t.hasDone), t.isShowTip = !t.hasDoneFinal && !(0, a.getStorageSync)(o), t.btnText = t.hasDoneFinal ? t.btnAfter : t.btnPre
    },
    condition: function(t) {
      return t ? "已领取" : "未领取"
    },
    trackView: function() {
      var t = this;
      wx.nextTick((function() {
        (0, o.track)({
          action: "view",
          label: "瓷片区（任务中心版）"
        }), t.data.taskList.slice(1).forEach((function(e, a) {
          (0, o.track)({
            action: "view",
            label: "瓷片区任务模块",
            value: {
              iconname: e.taskTypeName,
              condition: t.condition(e.hasDoneFinal)
            },
            observer: {
              dom: ".other-task-" + (a + 1),
              ratio: .5
            }
          }, t)
        }))
      }))
    },
    trackViewPrivateTask: function(t) {
      var e = this;
      wx.nextTick((function() {
        var a = e.data,
          i = a.taskList,
          n = a.wealData,
          r = {
            private: {
              data: i.find((function(t) {
                return "private" === t.taskType
              })),
              dom: ".private-common",
              type: "销售组件"
            },
            privateWeal: {
              data: n,
              dom: ".private-weal",
              type: "福利官"
            }
          } [t];
        if (r && r.data) {
          var s = {
            iconname: r.data.taskTypeName,
            condition: e.condition(r.data.hasDoneFinal),
            type: r.type
          };
          (0, o.track)({
            action: "view",
            label: "瓷片区任务模块",
            value: s,
            observer: {
              dom: r.dom,
              ratio: .5
            }
          }, e)
        }
      }))
    },
    getInfo: function(t) {
      var e = this,
        a = t.detail,
        i = this.data.joinedInfo.joined;
      this.setData({
        joinedInfo: a
      }, (function() {
        e.handlePrivateTask(), void 0 === i && e.trackViewPrivateTask("private")
      }))
    },
    getInfoWeal: function(t) {
      var e = this,
        a = t.detail,
        i = this.data.joinedInfoWeal.joined;
      a.joined !== i && void 0 !== i && this.init(), this.setData({
        joinedInfoWeal: a
      }, (function() {
        e.handlePrivateTask(), void 0 === i && e.trackViewPrivateTask("privateWeal")
      }))
    },
    onClick: function(t) {
      var e = t.currentTarget.dataset.task,
        n = {
          iconname: e.taskTypeName,
          condition: e.hasDoneFinal ? "已领取" : "未领取"
        },
        r = {
          private: "销售组件",
          privateWeal: "福利官",
          privateActivity: "活动"
        } [e.taskType];
      r && (n.type = r), (0, o.track)({
        label: "瓷片区任务模块",
        value: n
      }), (0, a.setStorageSync)("home_tile_task_" + e.taskType, 1, (0, i.timeOfDayEnd)()), ["private", "privateWeal"].includes(e.taskType) && (0, a.setStorageSync)("home_tile_task_click", 1, 18e6), e.url && (0, i.openUrl)(e.url), this.handlePrivateTask()
    }
  }
}));