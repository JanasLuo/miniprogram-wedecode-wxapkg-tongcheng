var t, a = require("../../util/iComponent"),
  e = (t = a) && t.__esModule ? t : {
    default: t
  },
  d = require("./processBar"),
  i = require("../../util/request"),
  r = require("../../wk/index").WuKongJS;
(0, e.default)({
  behaviors: [d.processBar],
  properties: {
    takeOffTime: {
      type: String,
      value: ""
    },
    extendStyle: {
      type: String,
      value: ""
    },
    depCityName: {
      type: String,
      value: ""
    },
    arrCityName: {
      type: String,
      value: ""
    },
    depCityCode: {
      type: String,
      value: ""
    },
    arrCityCode: {
      type: String,
      value: ""
    },
    flightNo: {
      type: String,
      value: ""
    },
    orderNo: {
      type: String,
      value: ""
    },
    signId: {
      type: String,
      value: ""
    },
    timestamp: {
      type: Number,
      value: 0
    }
  },
  data: {
    barText: "全平台消费可参与",
    barWidth: 0,
    actInfo: null,
    WK_PAGE_NAME_MAP: {
      BOOK1: "book1",
      BOOK1_5: "book1.5",
      BOOK3: "book3"
    },
    WK_PAGE_ID_MAP: {
      BOOK1: "1",
      BOOK1_5: "2",
      BOOK3: "5"
    }
  },
  methods: {
    fetchActInfo: function() {
      var t = this,
        a = wx.tcUtil.getUser(),
        e = a.openId,
        d = a.unionId,
        o = {
          memberId: a.memberId,
          openId: e,
          unionId: d,
          channel: "852",
          source: 0,
          takeOffTime: this.data.takeOffTime || ""
        };
      (0, i.request)({
        url: "https://wx.17u.cn/mihawkapi/jointAct/actDetail",
        method: "POST",
        data: o,
        $strategy: {
          sampling: .01
        },
        success: function(a) {
          if (a.data && a.data.success && a.data.data && 1 == a.data.data.actStatus && 0 == a.data.data.equityStatus) {
            var e = a.data.data;
            t.setData({
              actInfo: e
            }), t.handleBarInfo(), t.triggerEvent("show", !0);
            var d = "起抵城市:" + t.data.depCityName + "-" + t.data.arrCityName + "^起抵三字码:" + t.data.depCityCode + "-" + t.data.arrCityCode + "^查询日期:" + wx.tcDate(t.data.takeOffTime).format("YYYY/MM/DD,ddd") + "^当前日期:" + wx.tcDate().format("YYYY/MM/DD,ddd") + "^signId:" + t.data.signId + "^营销活动code:" + (e && e.actCode || ""),
              i = "1_64";
            "BOOK1" === t.data.page ? (d += "^当前金额:" + (e && e.paymentAmount || 0), i = "1_64") : "BOOK1_5" === t.data.page ? (d += "^航班号:" + t.data.flightNo + "^当前金额:" + (e && e.paymentAmount || 0), i = "2_75") : "BOOK3" === t.data.page && (d += "^正式单:" + t.data.orderNo + "^当前金额:" + ((e && e.paymentAmount || 0) + (t.data.orderFee || 0)), i = "5_14"), r.sendEvent2({
              projectId: 1,
              rootPageName: t.data.WK_PAGE_NAME_MAP[t.data.page],
              rootPageCode: t.data.WK_PAGE_ID_MAP[t.data.page],
              subPageName: "联订活动",
              subPageCode: i,
              actionCode: i + "_1",
              actionName: "模块曝光",
              extra: d
            })
          } else t.setData({
            actInfo: null
          }), t.triggerEvent("show", !1)
        },
        fail: function(a) {
          t.setData({
            actInfo: null
          }), t.triggerEvent("show", !1)
        }
      })
    },
    showLayer: function() {
      this.triggerEvent("showJointActLayer", this.data.actInfo)
    }
  },
  lifetimes: {
    attached: function() {
      this.data.timestamp || this.fetchActInfo()
    }
  },
  observers: {
    timestamp: function(t) {
      t && this.fetchActInfo()
    }
  }
});