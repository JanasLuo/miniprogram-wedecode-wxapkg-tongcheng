var e, t = require("../../util/iComponent"),
  a = (e = t) && e.__esModule ? e : {
    default: e
  },
  o = require("../../util/request"),
  r = require("../../wk/index"),
  n = require("./common");
(0, a.default)({
  properties: {
    source: {
      type: Number,
      value: 1
    },
    pageId: {
      type: String,
      value: ""
    },
    flightNo: {
      type: String,
      value: ""
    },
    takeOffTime: {
      type: String,
      value: ""
    },
    departureCity: {
      type: String,
      value: ""
    },
    arrivalCity: {
      type: String,
      value: ""
    },
    departureCityCode: {
      type: String,
      value: ""
    },
    arrivalCityCode: {
      type: String,
      value: ""
    },
    traceInfo: {
      type: Object,
      value: {
        projectId: "1",
        rootPageName: "feedback",
        rootPageCode: "feedback"
      }
    },
    wrapStyle: {
      type: String,
      default: ""
    },
    strategyStyle: {
      type: Boolean,
      value: !1
    },
    discount: {
      type: Object,
      value: {
        already: 0,
        remain: 0,
        cashback: 0,
        real: 0
      }
    },
    orderNo: {
      type: String,
      value: ""
    },
    tripType: {
      type: Number,
      value: 1
    }
  },
  data: {
    skyline: !1,
    scoreList: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    starList: [{
      value: 1,
      text: "非常不满意"
    }, {
      value: 2,
      text: "比较不满意"
    }, {
      value: 3,
      text: "一般"
    }, {
      value: 4,
      text: "比较满意"
    }, {
      value: 5,
      text: "非常满意"
    }],
    faceList: [{
      value: 1,
      text: "非常不满意"
    }, {
      value: 2,
      text: "比较不满意"
    }, {
      value: 3,
      text: "一般"
    }, {
      value: 4,
      text: "比较满意"
    }, {
      value: 5,
      text: "非常满意"
    }],
    type2component: {
      1: "s-option",
      2: "m-option",
      6: "comment",
      7: "star",
      8: "score",
      27: "face"
    },
    topicInfos: [],
    questionData: {},
    showFeedback: !1,
    needSubmitBtn: !1,
    submitBtnDisabled: !1,
    timeStamp: (new Date).getTime(),
    replySuccess: !1,
    discountBtnStatus: 0
  },
  lifetimes: {
    attached: function() {
      this.setData({
        skyline: "skyline" === this.renderer
      }), this.getQuestionnaire()
    }
  },
  methods: {
    checkShow: function() {
      var e = this.data.topicInfos;
      if (console.log("checkShow", e), e && e.length) {
        var t = !0,
          a = !1,
          o = void 0;
        try {
          for (var r, n = e[Symbol.iterator](); !(t = (r = n.next()).done); t = !0) {
            var i = r.value;
            this.checkTopicShow(i)
          }
        } catch (e) {
          a = !0, o = e
        } finally {
          try {
            !t && n.return && n.return()
          } finally {
            if (a) throw o
          }
        }
      }
    },
    checkTopicShow: function(e) {
      var t = this.data.topicInfos,
        a = !0;
      if (!e.defaultShow) {
        var o = e.logic;
        if (o && o.length) {
          var r = [],
            i = !0,
            c = !1,
            s = void 0;
          try {
            for (var u, l = function() {
                var e = u.value;
                r.push((function() {
                  var a = t.find((function(t) {
                    return t.code === e.dependentCode
                  }));
                  if (a) {
                    if (!a.topicShow) return !1;
                    if (a.type === n.QUEST_TYPE.Score || a.type === n.QUEST_TYPE.Star) {
                      var o = a.replyResultInfo && a.replyResultInfo[0] ? a.replyResultInfo[0].content : null;
                      return null !== o && Number(o) >= e.dependentValue[0] && Number(o) <= e.dependentValue[1]
                    }
                    if (a.type === n.QUEST_TYPE.Single || a.type === n.QUEST_TYPE.Multiple || a.type === n.QUEST_TYPE.Emoji) {
                      var r = a.replyResultInfo && a.replyResultInfo[0] ? a.replyResultInfo.map((function(e) {
                        return e.content
                      })) : null;
                      return r && Array.isArray(r) && r.some((function(t) {
                        return e.dependentValue.includes(t)
                      }))
                    }
                  }
                  return !0
                }))
              }, d = o[Symbol.iterator](); !(i = (u = d.next()).done); i = !0) l()
          } catch (e) {
            c = !0, s = e
          } finally {
            try {
              !i && d.return && d.return()
            } finally {
              if (c) throw s
            }
          }
          a = r.every((function(e) {
            return e()
          }))
        }
      }
      e.topicShow = a
    },
    itemClick: function(e) {
      var t = e.detail,
        a = this.data.topicInfos,
        o = a.findIndex((function(e) {
          return e.code === t.code
        })); - 1 !== o && (a[o] = t), this.checkShow(), this.setData({
        topicInfos: a
      }), this.clickTrack(t)
    },
    clearpop: function() {
      var e = this.data.topicInfos;
      e.slice(1).forEach((function(e) {
        e.replyResultInfo = null, e.subResultValue = ""
      })), this.checkShow(), this.setData({
        topicInfos: e
      })
    },
    reply: function() {
      this.submit(), this.clickTrack()
    },
    submit: function() {
      var e = this,
        t = wx.tcUtil.getUser(),
        a = t.openId,
        r = t.unionId,
        i = this.data,
        c = i.questionData,
        s = i.topicInfos,
        u = i.flightNo,
        l = i.takeOffTime,
        d = i.departureCity,
        p = i.arrivalCity,
        f = i.source,
        y = i.pageId,
        h = (i.submitBtnDisabled, s.filter((function(e) {
          return e.topicShow && e.replyResultInfo && e.replyResultInfo[0]
        }))).map((function(e) {
          var t = JSON.parse(JSON.stringify(e.replyResultInfo || null));
          if (e.type === n.QUEST_TYPE.Single || e.type === n.QUEST_TYPE.Multiple) {
            var a = t.findIndex((function(e) {
              return -1 === e.order
            }));
            a > -1 && (t[a].content = e.subResultValue)
          }
          return {
            code: e.code,
            resultInfos: t
          }
        })),
        g = {
          channel: "852",
          openId: a,
          unionId: r,
          replyInfo: {
            code: c.code,
            version: c.version,
            replyTopicInfos: h
          },
          flightNo: u,
          takeOffTime: l,
          departureCity: d,
          arrivalCity: p,
          source: f,
          pageId: y
        };
      (0, o.request)({
        url: n.API_URL.reply,
        method: "POST",
        data: g,
        success: function(t) {
          t.data && t.data.success ? (wx.showToast({
            title: c.prizeName ? c.prizeName + "已到账，感谢您的反馈～" : "提交成功，感谢您的反馈～",
            icon: "none",
            duration: 2e3
          }), e.setData({
            replySuccess: !0
          }), setTimeout((function() {
            e.setData({
              showFeedback: !1
            })
          }), 1800)) : wx.showToast({
            title: "提交失败，请稍后重试",
            icon: "none",
            duration: 2e3
          })
        },
        fail: function(e) {
          console.log(e), wx.showToast({
            title: "提交失败，请稍后重试",
            icon: "none",
            duration: 2e3
          })
        }
      })
    },
    close: function() {
      this.setData({
        showFeedback: !1
      }), this.clickTrack()
    },
    discountClick: function(e) {
      var t = e.detail;
      this.setData({
        discountBtnStatus: t ? 1 : 2
      }), t && (this.triggerEvent("discountClick"), this.close(), wx.showToast({
        title: "已为您自动勾选优惠，共节省¥" + this.data.discount.real,
        icon: "none",
        duration: 2e3
      })), this.clickTrack()
    },
    clickTrack: function(e) {
      for (var t = wx.tcUtil.getUser().unionId, a = this.data, o = a.topicInfos, n = a.questionData, i = a.timeStamp, c = a.traceInfo, s = a.discountBtnStatus, u = a.discount, l = a.strategyStyle, d = a.departureCity, p = a.arrivalCity, f = a.departureCityCode, y = a.arrivalCityCode, h = a.takeOffTime, g = a.orderNo, v = a.pageId, I = a.source, m = -1, S = o.length - 1; S >= 0; S--)
        if (o[S].replyResultInfo && o[S].replyResultInfo[0]) {
          m = S;
          break
        } var C = parseInt(((new Date).getTime() - i) / 1e3),
        T = n.abExpNo,
        k = u ? "^优惠状态:已优惠金额¥" + u.already + ",待可用优惠¥" + u.remain + ",真实可用优惠¥" + u.real + ",返现¥" + u.cashback : "";
      r.WuKongJS.sendEvent2({
        projectId: c.projectId,
        rootPageName: c.rootPageName,
        rootPageCode: c.rootPageCode,
        subPageName: "问卷调研",
        subPageCode: "问卷调研",
        actionCode: "问卷调研点击",
        actionName: "问卷调研点击",
        extra: "问卷点击^" + n.code + "^" + t + "^起抵城市:" + d + "-" + p + "^起抵三字码:" + f + "-" + y + "^查询日期:" + h + "^当前问卷交互形式:" + n.interactionStyle + "^用户是否填写:" + (-1 === m ? "否" : "是") + "^问题填写至:[" + (m + 1) + "]^是否点击关闭:" + (e ? "否" : "是") + "^问卷展示关闭时长:" + (e ? "未知" : C) + "^pageId:" + v + "^渠道:" + I + "^是否承接策略:" + (l ? "是" : "否") + "^点击选项:" + (e ? e.directResult : "") + "^订单号:" + g + "^展示优惠交互类型:" + ("A" === T ? "直接引导" : "文案引导") + "^全部勾选优惠选择:" + ["空", "是", "否"][s] + k
      })
    },
    getQuestionnaire: function() {
      var e = this,
        t = wx.tcUtil.getUser(),
        a = t.openId,
        i = t.unionId,
        c = this.data,
        s = c.source,
        u = c.pageId,
        l = c.traceInfo,
        d = c.tripType,
        p = {
          channel: "852",
          openId: a,
          unionId: i,
          source: s,
          pageId: u,
          tripType: d,
          new: !0
        };
      (0, o.request)({
        url: n.API_URL.getForOrder,
        method: "POST",
        data: p,
        success: function(t) {
          if (t.data && t.data.success && t.data.data && t.data.data.topicInfos && t.data.data.topicInfos.length) {
            var a = t.data.data,
              o = a.topicInfos.map((function(e) {
                return e.replyResultInfo = null, e.subResultValue = "", e.placeholder = wx.tcUtil.get(e, "optionInfos[0].placeholder", ""), e
              }));
            e.data.topicInfos = o, e.checkShow(), e.setData({
              questionData: a,
              topicInfos: o,
              showFeedback: !0
            }), e.triggerEvent("show", !0), e.triggerEvent("showData", {
              code: a.code
            });
            var n = "问卷曝光^" + a.code + "^" + i + "^起抵城市:" + e.data.departureCity + "-" + e.data.arrivalCity + "^起抵三字码:" + e.data.departureCityCode + "-" + e.data.arrivalCityCode + "^查询日期:" + e.data.takeOffTime + "^pageId:" + e.data.pageId + "^渠道:" + e.data.source + "^订单号:" + e.data.orderNo;
            r.WuKongJS.sendEvent2({
              projectId: l.projectId,
              rootPageName: l.rootPageName,
              rootPageCode: l.rootPageCode,
              subPageName: "问卷调研",
              subPageCode: "问卷调研",
              actionCode: "问卷调研曝光",
              actionName: "问卷调研曝光",
              extra: n
            });
            try {
              var c = e.createIntersectionObserver();
              c.relativeToViewport({
                bottom: -100
              }).observe(".feedback", (function(e) {
                e && e.intersectionRatio > 0 && (r.WuKongJS.sendEvent2({
                  projectId: l.projectId,
                  rootPageName: l.rootPageName,
                  rootPageCode: l.rootPageCode,
                  subPageName: "问卷调研",
                  subPageCode: "问卷调研",
                  actionCode: "问卷调研有效曝光",
                  actionName: "问卷调研有效曝光",
                  extra: n
                }), c.disconnect())
              }))
            } catch (e) {
              console.log(e)
            }
          } else e.triggerEvent("show", !1)
        },
        fail: function(t) {
          console.log(t), e.triggerEvent("show", !1)
        }
      })
    }
  }
});