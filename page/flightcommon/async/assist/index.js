function e(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
require("../../../../@babel/runtime/helpers/Arrayincludes");
var t = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var a = arguments[t];
      for (var n in a) Object.prototype.hasOwnProperty.call(a, n) && (e[n] = a[n])
    }
    return e
  },
  a = e(require("../../util/iComponent")),
  n = require("../../util/request"),
  i = require("../../util/utils"),
  o = e(require("../../../../util/regenerator-runtime.js")),
  r = require("../../components/business/script/api.js"),
  c = require("../../wk/index").WuKongJS,
  s = getApp(),
  l = {
    mainTitle: "助力成功 恭喜解锁惊喜优惠",
    lockedImg: "https://file.40017.cn/flightnew/activity/images/locked.png?v=3",
    unlockImg: "https://file.40017.cn/flightnew/activity/images/unlock.png?v=3",
    helperMainTitle: "帮好友助力 解锁{value}优惠",
    redPacketTitle: "机票惊喜优惠"
  };
(0, a.default)({
  properties: {
    show: {
      type: Boolean,
      value: !1,
      observer: function(e) {
        e && this.data.refresh && this.handleQuery()
      }
    },
    zIndex: {
      type: String,
      value: "25000"
    },
    shareCode: {
      type: String,
      value: ""
    },
    actCode: {
      type: String,
      value: ""
    },
    refresh: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    openId: "",
    unionId: "",
    memberId: "",
    btnText: "知道了",
    mile: 0,
    price: 0,
    mainTitle: "",
    subTitle: "",
    packetTitle: "机票惊喜优惠",
    helpPopFlag: 0,
    roleFlag: 0,
    sponsorPopFlag: 0,
    taskStatus: 0,
    actName: "",
    actionCode: "",
    canShow: !1,
    canHelp: !0,
    isSuccess: !1,
    contentBg: "#fff",
    containerBg: "",
    helpSuccess: !1,
    config: null
  },
  ready: function() {
    var e = this;
    return function(e) {
      return function() {
        var t = e.apply(this, arguments);
        return new Promise((function(e, a) {
          return function n(i, o) {
            try {
              var r = t[i](o),
                c = r.value
            } catch (e) {
              return void a(e)
            }
            return r.done ? void e(c) : Promise.resolve(c).then((function(e) {
              n("next", e)
            }), (function(e) {
              n("throw", e)
            }))
          }("next")
        }))
      }
    }(o.default.mark((function t() {
      var a;
      return o.default.wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return e.initBase(), t.next = 3, e.configurationQuery();
          case 3:
            a = t.sent, e.setData({
              config: a
            }), e.handleQuery();
          case 6:
          case "end":
            return t.stop()
        }
      }), t, e)
    })))()
  },
  methods: {
    closeActionSheet: function() {
      this.triggerEvent("close")
    },
    initBase: function() {
      var e = wx.tcUtil.getUser(),
        t = e.openId,
        a = e.unionId,
        n = e.memberId;
      this.setData({
        openId: t,
        unionId: a,
        memberId: n
      })
    },
    configurationQuery: function() {
      var e = ["assistComponentConfig"];
      return new Promise((function(t) {
        (0, n.request)({
          url: r.passengerSwitchQuery,
          method: "POST",
          timeout: 1500,
          data: {
            key: e
          },
          header: {
            "Content-Type": "application/json"
          },
          success: function(e) {
            var a = e && e.data,
              n = a && a.assistComponentConfig || {},
              i = n.mainTitle,
              o = n.lockedImg,
              r = n.unlockImg,
              c = n.helperMainTitle,
              s = n.redPacketTitle,
              u = n.startDate,
              d = n.endDate;
            t(u && d && wx.tcDate().isBefore(d) && wx.tcDate().isAfter(u) ? {
              mainTitle: i || l.mainTitle,
              lockedImg: o || l.lockedImg,
              unlockImg: r || l.unlockImg,
              helperMainTitle: c || l.helperMainTitle,
              redPacketTitle: s || "机票惊喜优惠"
            } : l)
          },
          fail: function(e) {
            t(l)
          }
        })
      }))
    },
    getHelpText: function() {
      var e = this.data.helpPopFlag,
        t = "可助力";
      return 2 === e ? t = "好友已被助力" : 3 === e && (t = "无助力次数"), t
    },
    handleClick: function() {
      var e = this.data,
        t = e.canHelp,
        a = e.roleFlag,
        n = e.helpPopFlag,
        i = e.sponsorPopFlag,
        o = e.taskStatus,
        r = e.actName,
        c = e.actionCode,
        s = e.shareCode,
        l = e.btnText;
      t && 2 === a && 1 === n && 3 !== o ? this.handleHelp() : (this.closeActionSheet(), (2 === a && !t || 1 === a && i) && this.triggerEvent("confirm", a)), this.sendEvent({
        actionName: 1 === a ? "分享者好友已助力浮层点击按钮" : "助力者浮层点击按钮",
        actionCode: "2_10_" + (1 === a ? 2 : 4),
        extra: "用户身份: [" + (1 === a ? "分享者" : "被分享者") + "]^定制活动名称: [" + r + "]^活动编号:[" + c + "]^分享标识: [\n          " + s + "\n        ]" + (2 === a ? "^浮层场景: [" + this.getHelpText() + "]^浮层按钮文案: [" + l + "]" : "")
      })
    },
    handleQuery: function() {
      var e = this,
        a = this.data,
        o = a.actCode,
        r = a.shareCode,
        c = a.unionId,
        l = a.memberId,
        u = t({
          traceId: (0, i.getTraceId)(),
          channel: 852,
          unionId: c,
          memberId: l,
          deviceId: s.fp
        }, o ? {
          actCode: o
        } : {}, r ? {
          shareCode: r
        } : {});
      return new Promise((function(t) {
        var a = function(t) {
          !e.data.refresh && e.triggerEvent("show", t || {
            visible: !1
          })
        };
        (0, n.request)({
          url: "https://wx.17u.cn/flightedward/mileageact/query",
          data: u,
          method: "POST",
          success: function(t) {
            var n = (t && t.data || {}).obj;
            if (n) {
              var i = n.roleFlag,
                o = n.ljPrice,
                c = n.mileageValue,
                s = n.helpPopFlag,
                l = n.sponsorPopFlag,
                u = n.taskStatus,
                d = n.actName,
                g = n.actCode;
              if (e.setData({
                  mile: c || 0,
                  price: o || 0,
                  helpPopFlag: s || 0,
                  roleFlag: i || 0,
                  sponsorPopFlag: l || 0,
                  taskStatus: u || 0,
                  isSuccess: 2 === i && ([2, 3].includes(s) || 3 === u),
                  actName: d,
                  actionCode: g,
                  packetTitle: d || e.data.config.redPacketTitle
                }), 4 !== u) {
                if (1 === i) l && e.setData({
                  mainTitle: e.data.config.mainTitle,
                  subTitle: (c ? "送你" + c + "里程，" : "") + (o ? "下单可抵扣¥" + o : ""),
                  btnText: "去使用",
                  canShow: !0,
                  contentBg: "transparent",
                  containerBg: "background:url(" + e.data.config.unlockImg + ") no-repeat center;",
                  helpSuccess: !0
                });
                else if (2 === i) {
                  e.setData({
                    subTitle: "",
                    canShow: !0
                  });
                  var p = function() {
                    e.setData({
                      mainTitle: "好友已成功领券啦 无需助力",
                      btnText: "知道了",
                      contentBg: "#fff",
                      containerBg: "",
                      helpSuccess: !1
                    })
                  };
                  3 === u ? p() : 1 === s ? e.setData({
                    mainTitle: e.data.config.helperMainTitle.replace(/\{value\}/, o ? "¥" + o : ""),
                    btnText: "帮好友助力",
                    contentBg: "transparent",
                    containerBg: "background:url(" + e.data.config.lockedImg + ") no-repeat center;",
                    helpSuccess: !1
                  }) : 2 === s ? p() : 3 === s && e.setData({
                    mainTitle: "你已领取过奖励啦 无法帮好友助力",
                    btnText: "知道了",
                    contentBg: "#fff",
                    containerBg: "",
                    helpSuccess: !1
                  })
                }
                a({
                  ljPrice: o,
                  roleFlag: i,
                  mileageValue: c,
                  visible: e.data.canShow
                })
              } else {
                e.setData({
                  canShow: !1
                }), wx.showToast({
                  title: "好友助力活动已失效",
                  icon: "none",
                  duration: 2e3
                }), a();
                var h = "";
                switch (u) {
                  case 1:
                    h = "可参与";
                    break;
                  case 2:
                    h = "进行中";
                    break;
                  case 3:
                    h = "已完成";
                    break;
                  case 4:
                    h = "已失效"
                }
                e.sendEvent({
                  actionName: "助力失败toast呈现",
                  actionCode: "2_10_5",
                  extra: "用户身份: [" + (1 === i ? "分享者" : "被分享者") + "]^定制活动名称: [" + d + "]^活动状态:[" + h + "]^分享标识: [\n                    " + r + "\n                  ]"
                })
              }
              e.data.show && e.data.canShow && e.sendEvent({
                actionName: 1 === i ? "分享者好友已助力浮层曝光" : "助力者浮层曝光",
                actionCode: "2_10_" + (1 === i ? 1 : 3),
                extra: "用户身份: [" + (1 === i ? "分享者" : "被分享者") + "]^定制活动名称: [" + d + "]^活动编号:[" + g + "]^分享标识: [\n                    " + r + "\n                  ]" + (2 === i ? "^浮层场景: [" + e.getHelpText() + "]^浮层按钮文案: [" + e.data.btnText + "]" : "")
              })
            } else a()
          },
          fail: function() {
            t({}), a()
          }
        })
      }))
    },
    handleHelp: function() {
      var e = this,
        t = this.data,
        a = t.shareCode,
        o = t.unionId,
        r = t.memberId;
      wx.showLoading({
        title: "助力中"
      });
      var c = {
        traceId: (0, i.getTraceId)(),
        channel: 852,
        unionId: o,
        memberId: r,
        shareCode: a,
        deviceId: s.fp
      };
      return new Promise((function(t) {
        (0, n.request)({
          url: "https://wx.17u.cn/flightedward/mileageact/help",
          data: c,
          method: "POST",
          success: function(t) {
            wx.hideLoading(), t && t.data && t.data.success ? e.setData({
              btnText: "去使用",
              mainTitle: e.data.config.mainTitle,
              subTitle: (e.data.mile ? "送你" + e.data.mile + "里程，" : "") + (e.data.price ? "下单可抵扣¥" + e.data.price : ""),
              canHelp: !1,
              contentBg: "transparent",
              containerBg: "background:url(" + e.data.config.unlockImg + ") no-repeat center;",
              helpSuccess: !0
            }) : wx.showToast({
              title: "助力失败，请重试",
              icon: "none",
              duration: 2e3
            })
          },
          fail: function() {
            t({}), wx.hideLoading()
          }
        })
      }))
    },
    sendEvent: function(e) {
      c.sendEvent2(Object.assign({}, t({
        projectName: "国内机票",
        projectId: "1",
        rootPageName: "book1.5",
        rootPageCode: "2",
        subPageName: "b15定制活动浮层",
        subPageCode: "2_10"
      }, e)))
    }
  }
});