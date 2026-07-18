function t(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}
t(require("../../../../utils/navigation"));
var e = require("../../../../utils/proxy"),
  a = t(require("../../../../utils/track"));
(0, e.$Component)({
  properties: {
    cashBackData: {
      type: Object,
      value: null
    },
    showHotelCashBackPop: {
      type: Boolean,
      value: !1,
      observer: function(t, e) {
        var n = this.data,
          o = n.cashFromType,
          s = n.cashBackData,
          i = n.sceneryId,
          l = n.sceneryName,
          c = n.unionId,
          r = n.showBotton;
        a.default.detailEv({
          value: {
            "来源": o,
            "类型": r ? "被动触达" : "主动触达",
            "是否曝光底部按钮": r ? "是" : "否",
            "按钮名称": s && s.btnText ? s.btnText : "预订",
            "景点id": i,
            "景点名称": l,
            unionid: c
          },
          action: "低价返现任务说明弹窗曝光"
        })
      }
    },
    showBotton: {
      type: Boolean,
      value: !0
    },
    handleBook: {
      type: Function,
      value: null
    },
    cashFromType: {
      type: String,
      value: null
    },
    sceneryId: {
      type: String,
      value: null
    },
    sceneryName: {
      type: String,
      value: null
    },
    unionId: {
      type: String,
      value: null
    }
  },
  data: {
    showMoreRule: !1,
    small: !1,
    isIOS: !1,
    scrollViewId: ""
  },
  lifetimes: {
    attached: function() {
      try {
        var t = wx.getSystemInfoSync();
        this.setData({
          isIOS: t.model.match("iPhone") ? 1 : 0
        })
      } catch (t) {}
      var e = this.data.cashBackData;
      if (e && e.cashbackAmount) {
        var a = (e.cashbackAmount + "").split(".").length > 1;
        this.setData({
          small: a
        })
      }
    },
    detached: function() {}
  },
  methods: {
    showMoreRule: function(t) {
      var e = t.target.dataset.type;
      this.setData({
        showMoreRule: !("show" !== e),
        scrollViewId: "show" === e ? "hotelCashDesc" : ""
      })
    },
    closePop: function() {
      this.triggerEvent("closeHotelCashBackPop")
    },
    handleClickBtn: function() {
      var t = this.data,
        e = t.cashFromType,
        n = t.cashBackData,
        o = t.sceneryId,
        s = t.sceneryName,
        i = t.unionId;
      a.default.detailEv({
        value: {
          "来源": e,
          "类型": "被动触达",
          "按钮名称": n && n.btnText ? n.btnText : "预订",
          "景点id": o,
          "景点名称": s,
          unionid: i
        },
        action: "低价返现任务弹窗按钮点击"
      }), "order" == this.data.cashBackData.from ? this.triggerEvent("submitBtn") : (this.data.handleBook && this.data.handleBook(), this.closePop())
    }
  }
});