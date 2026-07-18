var e = require("../../../../../@babel/runtime/helpers/defineProperty"),
  t = (require("../../../../../util/util"), require("../../../../../util/userInfo"), require("../../util/index")),
  i = t.ajax,
  a = t.go,
  s = t.vm,
  r = t.showToast;
Component({
  properties: {
    isTab: {
      type: Boolean,
      value: !1
    },
    eliteIndex: {
      type: Boolean,
      value: !1
    },
    eliteCode: {
      type: String,
      value: ""
    },
    needAnmite: {
      type: Boolean,
      value: !1
    },
    iselite: {
      type: Boolean,
      value: !1
    },
    currentLevel: {
      type: String,
      value: ""
    },
    currentScore: {
      type: String,
      value: ""
    },
    pageName: {
      type: String,
      value: ""
    },
    wxrefid: {
      type: String,
      value: ""
    },
    home: {
      type: Object,
      value: {}
    },
    eliteTips: {
      type: Array,
      value: []
    },
    animate: {
      type: Boolean,
      value: !1,
      observer: function(e, t) {
        var i = this;
        console.log("是否动画", e), setTimeout((function() {
          i.toLeft(e)
        }), 500)
      }
    }
  },
  data: {
    navScrollLeft: 0,
    lineOffsetLeft: 0,
    arrowOfffserLeft: 0,
    currentIndex: -1,
    isShowMark: !1,
    isShowAward: !1,
    isShowRule: !1,
    isShowEliteCrile: !1,
    isCheckAward: !1,
    awardPopup: !1,
    isFirst: !0,
    ruleContent: "",
    activityData: {},
    prizeList: "",
    awardPrize: "",
    IsInvitePopUp: !1,
    LineWidth: "",
    MiddleTab: !1,
    arrowwidth: "",
    rotateLine: !1,
    tasksIndexleft: "",
    needAnmiteleft: "",
    isTaskOverTime: !1,
    loading: !0,
    HighLightIndex: -1
  },
  lifetimes: {
    attached: function() {
      this.properties.eliteIndex && (s.wxrefid = this.properties.wxrefid, s.evVal = "^当前业务载体：MSBC241113dfe0e479c70d41699a1389fef903b736_黑卡会员^等级会员当前等级：黑卡^等级分：".concat(this.properties.home.gradeScore, "^")), this.properties.eliteCode ? this.getEliteTask(this.properties.eliteCode) : this.getPopUp()
    }
  },
  pageLifetimes: {
    show: function() {
      this.data.isFirst || (this.properties.eliteCode ? this.getEliteTask(this.properties.eliteCode) : this.getPopUp())
    }
  },
  methods: {
    getPopUp: function() {
      var e = this;
      i({
        url: "elitetask/popTask",
        method: "post",
        data: {}
      }).then((function(t) {
        var i = t.data || {};
        200 == i.code && i.data && (i.data.pop && e.setData({
          isShowMark: !0,
          isShowEliteCrile: !0,
          taskPopImage: i.data.taskAlertImageUrl
        }), e.getEliteTask(i.data.activityCode), s.evEliteTask("Page1等级会员中心首页^直升任务弹窗^", "", "".concat(e.properties.pageName), "显示"))
      }))
    },
    getEliteTask: function(e) {
      var t = this,
        a = this;
      i({
        url: "elitetask/detail",
        method: "post",
        data: {
          activityCode: e,
          home: !!this.properties.eliteCode
        }
      }).then((function(e) {
        var i = e.data || {};
        if (200 == i.code && i.data) {
          var r = !1,
            o = t.properties.eliteCode ? 20 : 50,
            n = "",
            l = i.data.itemTasks && i.data.itemTasks.length,
            c = i.data.itemTasks && i.data.itemTasks.every((function(e) {
              return 4 == e.state
            }));
          c && a.setData({
            isTaskOverTime: !0
          }), a.triggerEvent("refreshTaskEvent", {
            isShowList: l > 0 && !c
          });
          var p = i.data.itemTasks.findIndex((function(e) {
            return 2 === e.state
          }));
          a.properties.eliteTips && a.properties.eliteTips.length > 0 && a.properties.iselite && a.properties.home && (n = a.properties.eliteTips[0].title);
          var d = -1;
          if (i.data.itemTasks && i.data.itemTasks.forEach((function(e, a) {
              var o = e.prizeList && e.prizeList.map((function(e) {
                return e.name
              }));
              e.subtitle = e.prizeList ? o.join("或") : "";
              var l = [];
              switch (+e.state) {
                case 2:
                  t.properties.eliteCode || l.push("再住".concat(e.taskDiff, "晚可领奖")), e.tips = l, e.btnTxt = "去下单", e.unable = !0, e.unlock = !0, e.title = "再住".concat(e.taskDiff, "晚");
                  break;
                case 3:
                  r = e.prizeList.every((function(e) {
                    return !e.stockEnough
                  })), e.prizeList.forEach((function(e, t) {
                    e.active = !1
                  })), !r && e.prizeList.length > 1 && (l.push("任选一"), e.tips = l), e.btnTxt = r ? "补货中" : "领取奖励", e.samllTip = !!e.tips, e.unable = !!r, e.unlock = !r, e.title = "已完成".concat(e.taskDiff, "晚挑战"), !r && d < 0 && (d = a);
                  break;
                case 4:
                  e.btnTxt = "去使用", e.unlock = !0, e.title = "已完成".concat(e.taskDiff, "晚挑战");
                  break;
                case 5:
                  e.btnTxt = "补货中", e.title = "已完成".concat(e.taskDiff, "晚挑战");
                  break;
                default:
                  e.title = "入住满".concat(e.taskTarget, "晚可解锁"), e.btnTxt = "未解锁", e.unable = !0, e.unlock = !1
              }
              e.tips && i.data.additional && n && e.tips.push(n), t.properties.wxrefid && t.properties.pageName && s.evEliteTask("".concat(t.properties.eliteIndex ? "黑卡页面" : "Page1等级会员中心首页", "^").concat(t.properties.eliteIndex ? "黑卡连住" : "黑卡任务"), "任务名称：".concat(e.taskName), "".concat(t.properties.pageName), "显示")
            })), t.properties.eliteIndex && !t.properties.iselite && (i.data.itemTasks = i.data.itemTasks.slice(0, 5)), i.data.itemTasks) switch (+i.data.itemTasks.length) {
            case 2:
              o = 50;
              break;
            case 3:
              o = 24;
              break;
            default:
              o = 10
          }
          t.setData({
            currentIndex: d > 0 ? d : p > 0 ? p : 0,
            activityData: i.data,
            lineWidth: o,
            taskItem: i.data.itemTasks,
            HighLightIndex: p
          }), setTimeout((function() {
            var e = [];
            i.data.itemTasks && i.data.itemTasks.forEach((function(t, s) {
              var r = a.createSelectorQuery();
              r.select(".elite-tasks-mask").boundingClientRect(), r.selectAll(".elite-tasks-cell").boundingClientRect(), r.selectAll(".a-arrow").boundingClientRect(), r.selectAll(".elite-tasks-index-left").boundingClientRect(), r.exec((function(r) {
                var o = 0;
                if ((r[1] && r[1].length) == l) {
                  var n = r[0] && r[0].width;
                  t.style = r[1][s], e.push(r[1][s]);
                  for (var c = l - 1; c >= 0; c--) o += r[1][c].width;
                  a.setData({
                    activityData: i.data,
                    allowScroll: r[1][l - 1].right - n,
                    scrollViewWidth: n,
                    arrowwidth: r[2][0] && r[2][0].width,
                    tasksIndexleft: r[3][0] && r[3][0].width,
                    friseIndexleft: a.properties.eliteCode ? "" : r[1][l - 1].right - o + r[1][0].width / 2 - r[2][0].width / 2,
                    arrowOfffserLeft: a.properties.eliteCode ? "" : r[1][l - 1].right - o + r[1][0].width / 2 - r[2][0].width / 2,
                    navScrollLeft: a.properties.needAnmiteleft ? r[1][l - 1].right : "",
                    loading: !1
                  }), d > 0 && setTimeout((function() {
                    a.switchNav()
                  }), 20)
                }
              }))
            }))
          }), 200), t.properties.wxrefid && t.properties.pageName && l > 0 && s.evEliteTask("".concat(t.properties.eliteIndex ? "黑卡页面" : "Page1等级会员中心首页", "^").concat(t.properties.eliteIndex ? "黑卡连住" : "黑卡任务"), "任务名称：".concat(i.data.name), "".concat(t.properties.pageName), "显示")
        } else a.setData({
          loading: !1
        })
      }))
    },
    taskClick: function(e) {
      var t = e.currentTarget.dataset.item;
      if (this.properties.iselite || !this.properties.eliteIndex) {
        switch (+t.state) {
          case 2:
            a(t.orderUrl);
            break;
          case 3:
            if (t.unable) return void r("奖品".concat(t.btnTxt, "~"));
            1 != t.prizeList.length ? this.setData({
              isShowMark: !0,
              isShowAward: !0,
              prizeList: t.prizeList
            }) : this.getAward(e, t, t.prizeList[0]);
            break;
          case 4:
            a(t.prizeUrl);
            break;
          default:
            r("当前任务".concat(t.btnTxt))
        }
        s.evEliteTask("".concat(this.properties.eliteIndex ? "黑卡页面" : "Page1等级会员中心首页", "^").concat(this.properties.eliteIndex ? "黑卡连住" : "黑卡任务", "^任务按钮"), "按钮名称：".concat(t.btnTxt), "".concat(this.properties.pageName), "点击")
      } else this.unlock()
    },
    chooseAward: function(t) {
      var i = t.currentTarget.dataset.item,
        a = t.currentTarget.dataset.idx,
        o = this.data.prizeList;
      i.stockEnough ? (o.forEach((function(e, t) {
        e.active = !1
      })), this.setData(e({
        prizeList: o
      }, "prizeList[" + a + "].active", !0)), s.evEliteTask("".concat(this.properties.eliteIndex ? "黑卡页面" : "Page1等级会员中心首页", "^").concat(this.properties.eliteIndex ? "黑卡连住" : "黑卡任务", "^领奖弹窗^选择奖品"), "奖品名称：".concat(i.name, "^索引号：").concat(a), "".concat(this.properties.pageName), "点击")) : r("奖品已兑换完~")
    },
    getAward: function(e, t, a) {
      var o = this;
      s.evEliteTask("".concat(this.properties.eliteIndex ? "黑卡页面" : "Page1等级会员中心首页", "^").concat(this.properties.eliteIndex ? "黑卡连住" : "黑卡任务", "^领奖弹窗^立即领奖"), "", "".concat(this.properties.pageName));
      var n = e.currentTarget.dataset.type,
        l = {},
        c = 1 == n ? this.data.prizeList.filter((function(e) {
          return 1 == e.active
        })) : "";
      1 != n || 0 != c.length ? (l = 1 == n ? {
        prizeGuid: c[0].guid,
        taskGuid: this.data.activityData.itemTasks[this.data.currentIndex].taskGuid
      } : {
        prizeGuid: a.guid,
        taskGuid: t.taskGuid
      }, i({
        url: "elitetask/receive",
        method: "post",
        data: l
      }).then((function(e) {
        var t = e.data || {};
        200 == t.code && t.data ? (o.setData({
          isShowAward: !1,
          awardPopup: !0,
          isShowMark: !0,
          awardPrize: 1 == n ? c[0] : a
        }), setTimeout((function() {
          o.closedMask(), o.getPopUp()
        }), 2e3)) : r(t.msg || "领取失败~")
      }))) : r("请选择一份奖励哦~")
    },
    toLeft: function(e) {
      e ? this.setData({
        navScrollLeft: 1e3
      }) : this.setData({
        navScrollLeft: 0
      })
    },
    switchNav: function(e) {
      for (var t = this.data, i = t.activityData, a = t.currentIndex, r = t.allowScroll, o = t.scrollViewWidth, n = t.tasksIndexleft, l = t.friseIndexleft, c = e ? e.currentTarget.dataset.current : a, p = this.data.activityData.itemTasks.length, d = this.data.arrowwidth, h = e ? e.currentTarget.dataset.item : i.itemTasks[a], u = 0, f = p >= 4 ? o : this.data.activityData.itemTasks[p - 1].style.right, k = n ? n + r : r, g = p - 1; g >= c; g--) u += h.style.width;
      r > 0 && h.style.left <= k ? (this.setData({
        currentIndex: c,
        navScrollLeft: h.style.left
      }), this.properties.eliteIndex && this.setData({
        arrowOfffserLeft: l || h.style.width / 2 - d / 2
      })) : (this.setData({
        currentIndex: c,
        navScrollLeft: h.style.left,
        arrowOfffserLeft: f - u + h.style.width / 2 - d / 2,
        rotateLine: this.animateLine(p, c)
      }), this.properties.eliteIndex && this.setData({
        arrowOfffserLeft: f - u + h.style.width / 2 - d / 2
      })), s.evEliteTask("".concat(this.properties.eliteIndex ? "黑卡页面" : "Page1等级会员中心首页", "^").concat(this.properties.eliteIndex ? "黑卡连住" : "黑卡任务", "^选中任务"), "任务名称：".concat(h.taskName, "^索引号：").concat(c), "".concat(this.properties.pageName), "点击")
    },
    animateLine: function(e, t) {
      if (e <= 4) {
        if (t >= e / 2) return !0
      } else if (t >= e - 2) return !0;
      return !1
    },
    closedMask: function() {
      this.setData({
        isShowMark: !1,
        isShowRule: !1,
        isShowAward: !1,
        awardPopup: !1,
        isShowEliteCrile: !1,
        isCheckAward: !1
      })
    },
    checkAward: function(e) {
      var t = e.currentTarget.dataset.item;
      t.prizeList && t.prizeList.length > 0 ? this.setData({
        isShowMark: !0,
        isCheckAward: !0,
        prizeList: t.prizeList
      }) : r("暂无奖品~")
    },
    checkRule: function(e) {
      var t = e.currentTarget.dataset.item;
      !this.properties.iselite && this.properties.eliteIndex ? this.unlock() : this.setData({
        ruleContent: t,
        isShowMark: !0,
        isShowRule: !0
      })
    },
    jumpUrl: function() {
      !this.properties.iselite && this.properties.eliteIndex ? this.unlock() : a(this.data.activityData.taskCenterUrl), s.evEliteTask("".concat(this.properties.eliteIndex ? "黑卡页面" : "Page1等级会员中心首页", "^").concat(this.properties.eliteIndex ? "黑卡连住" : "黑卡任务", "^全部详情"), "", "".concat(this.properties.pageName), "点击")
    },
    unlock: function() {
      r("您还不是黑卡会员哦~")
    }
  }
});