var t, e = require("../../util/iComponent"),
  a = (t = e) && t.__esModule ? t : {
    default: t
  },
  i = require("../../util/request"),
  s = require("../../wk/index");
(0, a.default)({
  properties: {
    abResult: {
      type: String,
      value: ""
    },
    extendStyle: {
      type: String,
      value: ""
    }
  },
  observers: {
    abResult: function(t) {
      this.init()
    }
  },
  data: {
    text1: "",
    text2: "",
    text3: "查看权益",
    show: !1,
    hasInit: !0
  },
  attached: function() {},
  pageLifetimes: {
    show: function() {
      this.data.hasInit && this.getWelfareStatus()
    }
  },
  methods: {
    init: function() {
      var t = this.data.abResult;
      if ("A" === t || "B" === t || "C" === t) {
        this.setData({
          show: !0
        });
        var e = {
          A: {
            text1: "学生特惠，五一出行权益"
          },
          B: {
            text1: "学生党五一狂喜 出行超省钱"
          },
          C: {
            text1: "学生五一出行",
            text2: "最高可省￥500"
          }
        };
        t && e[t] && this.setData({
          text1: e[t].text1 || "",
          text2: e[t].text2 || ""
        }), this.getWelfareStatus(), this.triggerEvent("show", {
          show: !0
        })
      } else this.triggerEvent("show", {
        show: !1
      })
    },
    getWelfareStatus: function() {
      var t = this,
        e = {
          account: wx.tcUtil.getUser().unionId,
          channel: 852,
          batchCode: "BCPEEALDCX7GN",
          userPlatformId: "3"
        };
      (0, i.request)({
        url: "https://wx.17u.cn/mihawkapi/welfare/checkRecharge",
        method: "POST",
        data: e,
        success: function(e) {
          var a = e ? e.data : null;
          a && a.success && a.data && 99 === a.data.status ? t.setData({
            text3: "立即领取",
            hasInit: !0
          }) : t.setData({
            text3: "查看权益"
          }), t.ev("操作类型:[曝光]^活动文案:[" + t.data.text1 + t.data.text2 + "]^点击按钮:[" + t.data.text3 + "]")
        }
      })
    },
    receiveClick: function() {
      wx.navigateTo({
        url: "/page/home/webview-ac/webview-ac?src=" + encodeURIComponent("https://wx.17u.cn/wxmembercenterh5/html/max/trialcard/home?activity=AC7T7GWD78ZD&batch=BCPEEALDCX7GN")
      }), this.triggerEvent("btnClick"), this.ev("操作类型:[点击]^活动文案:[" + this.data.text1 + this.data.text2 + "]^点击按钮:[" + this.data.text3 + "]")
    },
    ev: function(t) {
      s.WuKongJS.sendEvent2({
        projectId: "1",
        rootPageName: "book2",
        rootPageCode: "book2",
        subPageName: "学生五一活动入口",
        subPageCode: "学生五一活动入口",
        actionCode: "学生五一活动入口",
        actionName: "学生五一活动入口",
        extra: t
      })
    }
  }
});