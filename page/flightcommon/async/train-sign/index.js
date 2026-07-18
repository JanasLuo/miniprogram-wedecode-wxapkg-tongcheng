var a, e = require("../../util/iComponent"),
  n = (a = e) && a.__esModule ? a : {
    default: a
  },
  t = require("../../util/request"),
  i = require("../../wk/index.js").WuKongJS;
(0, n.default)({
  options: {
    virtualHost: !0
  },
  properties: {
    versionType: {
      type: String,
      value: "old"
    },
    timestamp: {
      type: Number,
      value: 0
    }
  },
  data: {
    isNeedSignInfo: null,
    isShowPop: !1,
    wkInfo: {
      projectName: "火车票",
      projectId: 2,
      rootPageName: "B1",
      rootPageCode: "B1"
    },
    signStatus: -1,
    signMileage: 0,
    abTest: ""
  },
  observers: {
    timestamp: function(a) {
      a && this.getSign()
    }
  },
  lifetimes: {
    attached: function() {
      this.getSign()
    }
  },
  methods: {
    getSign: function() {
      var a = this,
        e = {
          channel: 852,
          unionId: wx.tcUtil.getUser().unionId
        };
      (0, t.request)({
        url: "https://wx.17u.cn/mihawkapi/trainSign/detail",
        method: "POST",
        data: e,
        $strategy: {
          sampling: .01
        },
        success: function(e) {
          if (e.data && e.data.success && e.data.data && e.data.data.isNeedSignInfo) {
            var n = e.data.data.isNeedSignInfo;
            a.setData({
              isNeedSignInfo: n,
              abTest: e.data.data.abTest || ""
            }), a.bindSendEvent("B1qiandao_show"), a.triggerEvent("canShow", !0)
          } else a.setData({
            isNeedSignInfo: !1
          }), a.bindSendEvent("Banner_load", {
            abTest: e.data && e.data.data && e.data.data.abTest || ""
          }), a.triggerEvent("canShow", !1)
        },
        fail: function(e) {
          a.setData({
            isNeedSignInfo: !1
          }), a.triggerEvent("canShow", !1)
        }
      })
    },
    getSignData: function(a) {
      var e = a.detail || {},
        n = e.isSign,
        t = e.signMileage;
      this.bindSendEvent("Banner_back", {
        abTest: this.data.abTest,
        isSign: n,
        signMileage: t
      }), this.setData({
        signStatus: n ? 1 : 0,
        signMileage: t || 0
      })
    },
    handleSign: function() {
      1 != this.data.signStatus && (this.bindSendEvent("B1qiandao_click"), this.bindSendEvent("B1qiandaobox_show"), this.setData({
        isShowPop: !0
      }))
    },
    bindSendEvent: function(a, e) {
      try {
        var n = "",
          t = "new" == this.data.versionType ? "new" : "old";
        switch (a) {
          case "Banner_load":
            n = JSON.stringify(e, null, 2), this.wuKongEvent({
              subPageName: "webbanner",
              subPageCode: "webbanner",
              actionName: "load",
              actionCode: "load",
              extra: "组件回传数据:" + n
            });
            break;
          case "Banner_back":
            n = JSON.stringify(e, null, 2), this.wuKongEvent({
              subPageName: "webbanner",
              subPageCode: "webbanner",
              actionName: "back",
              actionCode: "back",
              extra: "组件回传数据:" + n
            });
            break;
          case "B1qiandao_show":
            this.wuKongEvent({
              subPageName: "qiandao",
              subPageCode: "qiandao",
              actionName: "show",
              actionCode: "show",
              extra: '"B1":"' + t + '"^"场景":"签到banner曝光"'
            });
            break;
          case "B1qiandao_click":
            this.wuKongEvent({
              subPageName: "qiandao",
              subPageCode: "qiandao",
              actionName: "click",
              actionCode: "click",
              extra: '"B1":"' + t + '"^"场景":"签到banner点击"'
            });
            break;
          case "B1qiandaobox_show":
            this.wuKongEvent({
              subPageName: "qiandaobox",
              subPageCode: "qiandaobox",
              actionName: "show",
              actionCode: "show",
              extra: '"B1":"' + t + '"^"场景":"签到成功弹窗曝光"'
            })
        }
      } catch (a) {}
    },
    wuKongEvent: function(a) {
      i.sendEvent2 && i.sendEvent2(Object.assign({}, this.data.wkInfo, a))
    }
  }
});