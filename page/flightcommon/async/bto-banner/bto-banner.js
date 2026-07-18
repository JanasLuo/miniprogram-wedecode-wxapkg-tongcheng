var e, t = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var a = arguments[t];
      for (var n in a) Object.prototype.hasOwnProperty.call(a, n) && (e[n] = a[n])
    }
    return e
  },
  a = require("../../util/iComponent"),
  n = (e = a) && e.__esModule ? e : {
    default: e
  },
  r = require("../../util/request"),
  o = require("../../wk/index.js").WuKongJS;
(0, n.default)({
  properties: {
    projectSource: {
      type: Number,
      value: 0
    },
    pageSource: {
      type: String,
      value: ""
    },
    odPair: {
      type: Object,
      value: {}
    },
    traceInfo: {
      type: Object,
      value: {
        projectId: 1
      }
    },
    timestamp: {
      type: Number,
      value: 0
    },
    bannerPopShow: {
      type: Boolean,
      value: !1
    },
    newUiAb: {
      type: String,
      value: ""
    }
  },
  data: {
    bannerQuery: null,
    days: null,
    source: "票",
    actType: "",
    amount: null,
    traffics: "",
    wkInfo: {},
    extra: "",
    newUi: !1
  },
  lifetimes: {
    attached: function() {
      this.getBannerQuery()
    }
  },
  observers: {
    timestamp: function(e) {
      e && this.getBannerQuery()
    },
    bannerPopShow: function(e) {
      e && this.wuKongEvent({
        subPageName: "省钱任务弹窗",
        subPageCode: "省钱任务弹窗",
        actionName: "活动弹窗曝光",
        actionCode: "活动弹窗曝光"
      })
    },
    newUiAb: function(e) {
      this.setData({
        newUi: -1 !== ["A", "B", "D", "E", "F"].indexOf(e)
      })
    }
  },
  methods: {
    bannerClick: function() {
      this.wuKongEvent({
        actionName: "广告位点击",
        actionCode: "广告位点击"
      }), this.triggerEvent("click")
    },
    getBannerQuery: function() {
      var e = this,
        a = this.data,
        n = a.projectSource,
        o = a.pageSource,
        i = a.odPair,
        u = wx.tcUtil.getUser(),
        s = {
          unionId: u.unionId,
          openId: u.openId,
          memberId: u.memberId,
          projectNo: n,
          invoker: o,
          channel: "852",
          odPair: i,
          version: 1
        };
      return this.setData({
        bannerQuery: null,
        days: null,
        source: "票",
        actType: "",
        amount: null,
        traffics: "",
        wkInfo: {},
        extra: ""
      }), new Promise((function(a) {
        (0, r.request)({
          url: "https://wx.17u.cn/mihawkapi/bto/querybanner",
          method: "POST",
          data: s,
          $strategy: {
            sampling: .01
          },
          header: {
            "Content-Type": "application/json"
          },
          success: function(r) {
            if (r.data && r.data.success && r.data.data) {
              var o = r.data.data;
              o && o.showConfig && o.showConfig.b15RewardPopupImgUrl && !o.canParticipateXTask && e.triggerEvent("bannerPop", !0);
              var i = o.qualifiedTraffics || [],
                u = "",
                s = "";
              i.forEach((function(e, t) {
                u += e.name, s += e.name, t !== i.length - 1 && (u += "/", s += "^")
              })), u = "订" + u, i.length > 3 && (u = "完成任务");
              var c = 1 == o.actType ? "返现" : 2 == o.actType ? "立减" : "",
                d = e.data.odPair,
                p = d.departureCity,
                l = void 0 === p ? "" : p,
                v = d.arrivalCity,
                g = void 0 === v ? "" : v,
                f = d.departureCityCode,
                h = void 0 === f ? "" : f,
                m = d.arrivalCityCode,
                b = void 0 === m ? "" : m,
                y = d.departureAirport,
                w = void 0 === y ? "" : y,
                C = d.arrivalAirport,
                P = void 0 === C ? "" : C,
                E = d.departureAirportCode,
                S = void 0 === E ? "" : E,
                I = d.arrivalAirportCode,
                j = void 0 === I ? "" : I,
                k = d.departureStationCode,
                N = void 0 === k ? "" : k,
                O = d.arrivalStationCode,
                T = void 0 === O ? "" : O,
                q = d.departureStation,
                x = void 0 === q ? "" : q,
                A = d.arrivalStation,
                D = "起抵城市:[" + l + "-" + g + "]^起抵机场:[" + w + "-" + P + "]^起抵城市三字码:[" + h + "-" + b + "]^起抵机场三字码:[" + S + "-" + j + "]^出发到达火车站三字码:[" + N + "-" + T + "]^出发到达站点：[" + x + "-" + (void 0 === A ? "" : A) + "]^一起订活动类型:[" + c + "]^品类:[" + (o.participateStatus ? "火车票子任务" : s) + "]^活动形式:[" + (1 == o.taskMode ? "n选n" : "n选1") + "]";
              if (2 == n) {
                var U = (i || []).map((function(e) {
                  return e.name + "-" + (e.amount || "")
                })).join("^");
                D += "^返现金额:[" + o.amount + "]^返现子任务金额:[" + U + "]^活动编号:[" + o.actCode + "]"
              }
              e.setData({
                bannerQuery: o,
                traffics: u,
                actType: c,
                amount: o.amount,
                source: 1 === n ? "机票" : 2 === n ? "火车" : "票",
                days: o.taskDurationDays,
                wkInfo: t({
                  chn: "wechat"
                }, e.data.traceInfo, {
                  subPageName: "一起订广告位",
                  subPageCode: "一起订广告位",
                  extra: D
                })
              }), e.wuKongEvent({
                actionName: "广告位加载",
                actionCode: "广告位加载"
              }), e.triggerEvent("pre-paticipate-info", o), e.triggerEvent("show", !0)
            } else e.triggerEvent("show", !1);
            a()
          },
          fail: function() {
            e.triggerEvent("show", !1), a()
          }
        })
      }))
    },
    closeBannerPop: function() {
      this.setData({
        bannerPopShow: !1
      }), this.triggerEvent("bannerPopClose"), this.wuKongEvent({
        subPageName: "省钱任务弹窗",
        subPageCode: "省钱任务弹窗",
        actionName: "活动弹窗点击",
        actionCode: "活动弹窗点击"
      })
    },
    wuKongEvent: function(e) {
      o.sendEvent2 && o.sendEvent2(Object.assign({}, this.data.wkInfo, e)), console.log("一起订广告位", Object.assign({}, this.data.wkInfo, e))
    }
  }
});