var t, e = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var a = arguments[e];
      for (var r in a) Object.prototype.hasOwnProperty.call(a, r) && (t[r] = a[r])
    }
    return t
  },
  a = require("../../util/iComponent"),
  r = (t = a) && t.__esModule ? t : {
    default: t
  },
  o = require("../../util/request"),
  i = require("../../wk/index");
(0, r.default)({
  options: {
    virtualHost: !0
  },
  properties: {
    show: {
      type: Boolean,
      value: !1
    },
    projectSource: {
      type: Number,
      value: 1
    },
    subProjectSource: {
      type: Number,
      value: 1
    },
    pageSource: {
      type: String,
      value: ""
    },
    odPair: {
      type: Object,
      value: {},
      observer: function(t, e) {
        e.departureDate && this.getInfo()
      }
    },
    traceInfo: {
      type: Object,
      value: {
        projectId: "1",
        rootPageName: "",
        rootPageCode: ""
      }
    },
    actCode: {
      type: String,
      value: ""
    },
    actVersion: {
      type: Number,
      value: 0
    }
  },
  data: {
    currentTab: 0,
    tabList: [{
      title: "省钱任务",
      subTitle: ""
    }, {
      title: "权益说明",
      subTitle: ""
    }, {
      title: "服务保障",
      subTitle: "出行更省心"
    }],
    scrollTop: 0,
    panelInfo: null,
    wukongExtra: {
      od: "",
      project: ""
    }
  },
  observers: {
    show: function(t) {
      t && this.data.panelInfo && this.sendEvent({
        actionName: "一起订浮层加载",
        actionCode: "一起订浮层加载",
        extra: this.data.wukongExtra.od + "^一起订活动类型:[返现]^参与状态:[" + (this.data.panelInfo.preParticipateStatus ? "已参与" : "未参与") + "]^操作按钮:[单按钮]^" + this.data.wukongExtra.project + "^操作按钮名称:[知道了]"
      })
    }
  },
  lifetimes: {
    attached: function() {
      var t = this.data,
        e = t.projectSource,
        a = t.odPair;
      a || (a = {}), this.data.wukongExtra.od = 1 == e ? "起抵城市:[" + (a.departureCityName || "") + "-" + (a.arrivalCityName || "") + "]^起抵机场:[" + (a.departureAirportName || "") + "-" + (a.arrivalAirportName || "") + "]^起抵城市三字码:[" + (a.departureCityCode || "") + "-" + (a.arrivalCityCode || "") + "]^启抵机场三字码:[" + (a.departureAirportCode || "") + "-" + (a.arrivalAirportCode || "") + "]" : "出发到达城市:[" + (a.departureCityName || "") + "-" + (a.arrivalCityName || "") + "]^出发到达站点:[" + (a.departureStationName || "") + "-" + (a.arrivalStationName || "") + "]^出发到达城市id:[" + (a.departureStationCode || "") + "-" + (a.arrivalStationCode || "") + "]", this.getInfo()
    }
  },
  methods: {
    btnClick: function() {
      this.setData({
        panelShow: !0
      })
    },
    tabClick: function(t) {
      var e = t.currentTarget.dataset.index;
      this.setData({
        currentTab: e,
        scrollTop: 0
      }), this.sendEvent({
        actionName: "切换tab",
        actionCode: "切换tab",
        extra: "tab名称:[" + ["一起订任务", "权益说明", "保障说明"][e] + "]^" + this.data.wukongExtra.project
      })
    },
    close: function(t) {
      var e = t ? t.currentTarget.dataset.type : null;
      this.setData({
        show: !1
      }), this.triggerEvent("close"), this.data.panelInfo && e && this.sendEvent({
        actionName: "一起订浮层点击",
        actionCode: "一起订浮层点击",
        extra: this.data.wukongExtra.od + "^一起订活动类型:[返现]^参与状态:[" + (this.data.panelInfo.preParticipateStatus ? "已参与" : "未参与") + "]^操作按钮:[单按钮]^用户操作:[" + ["", "关闭", "知道了"][e] + "]^" + this.data.wukongExtra.project
      })
    },
    afterClose: function() {
      this.setData({
        currentTab: 0
      })
    },
    getInfo: function() {
      var t = this,
        e = wx.tcUtil.getUser(),
        a = e.openId,
        r = e.unionId,
        i = e.memberId,
        n = this.data,
        s = n.projectSource,
        c = n.subProjectSource,
        u = n.pageSource,
        l = n.odPair,
        d = n.actCode,
        p = n.actVersion,
        f = {
          channel: 852,
          projectNo: s,
          subProjectNo: c,
          unionId: r,
          openId: a,
          memberId: i,
          invoker: u,
          pageSource: u,
          odPair: l,
          actCode: d,
          actVersion: p,
          version: 1
        };
      (0, o.request)({
        url: "https://wx.17u.cn/mihawkapi/bto/querypanel",
        method: "POST",
        data: f,
        $strategy: {
          sampling: .01
        },
        success: function(e) {
          if (e.data && e.data.success) {
            var a = e.data.data;
            t.setData({
              panelInfo: a
            }, (function() {
              if (a.clientInfo.canParticipate) {
                var e = wx.tcfw.getStorageSync("bto-panel-show-" + s);
                e && e == wx.tcDate().format("YYYY-MM-DD") ? t.triggerEvent("canShow", !1) : (t.triggerEvent("canShow", !0), wx.tcfw.setStorageSync("bto-panel-show-" + s, wx.tcDate().format("YYYY-MM-DD")))
              } else t.triggerEvent("canShow", !1)
            })), a.floatingLayerInfo && t.setData({
              "tabList[0].subTitle": a.floatingLayerInfo.taskDesc.subTitle,
              "tabList[1].subTitle": a.floatingLayerInfo.equityDesc.subTitle,
              "tabList[2].subTitle": a.floatingLayerInfo.serviceDesc.subTitle
            }), a.newImgShowEnabled && t.setData({
              "tabList[0].subTitle": a.floatingLayerImgInfo.taskSubTitle,
              "tabList[1].subTitle": a.floatingLayerImgInfo.equitySubTitle
            }), a.clientInfo && a.clientInfo.names && (t.data.wukongExtra.project = "品类:[" + a.clientInfo.names.join("^") + "]^活动形式:[" + (1 == a.taskMode ? "n选n" : "n选1") + "]^活动编号:[" + a.actCode + "]")
          } else t.triggerEvent("canShow", !1)
        },
        fail: function(e) {
          t.triggerEvent("canShow", !1)
        }
      })
    },
    participateFinance: function() {
      this.close(), this.triggerEvent("participate")
    },
    sendEvent: function(t) {
      i.WuKongJS.sendEvent2(e({}, this.data.traceInfo, {
        subPageName: "一起订浮层",
        subPageCode: "一起订浮层"
      }, t))
    }
  }
});