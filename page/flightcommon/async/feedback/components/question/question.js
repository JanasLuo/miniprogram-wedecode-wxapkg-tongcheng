var t, e = require("../../../../util/iComponent"),
  n = (t = e) && t.__esModule ? t : {
    default: t
  },
  i = require("../../common");
(0, n.default)({
  options: {
    virtualHost: !0
  },
  properties: {
    topicInfo: {
      type: Object,
      value: {}
    },
    replySuccess: {
      type: Boolean,
      value: !1
    },
    show: {
      type: Boolean,
      value: !0
    },
    topicInfos: {
      type: Object,
      value: {}
    },
    questionData: {
      type: Object,
      value: {}
    },
    contentStyle: {
      type: String,
      value: ""
    },
    discount: {
      type: Object,
      value: {
        already: 0,
        remain: 0,
        cashback: 0,
        real: 0
      }
    }
  },
  data: {
    skyline: !1,
    scoreList: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    starList: [{
      value: 0,
      text: "非常不满意"
    }, {
      value: 1,
      text: "比较不满意"
    }, {
      value: 2,
      text: "一般"
    }, {
      value: 3,
      text: "比较满意"
    }, {
      value: 4,
      text: "非常满意"
    }],
    emojiList: [],
    type2component: {
      1: "single",
      2: "multiple",
      6: "comment",
      7: "star",
      8: "score",
      27: "emoji"
    },
    component: "",
    discountText: {
      highlight: "",
      normal: ""
    },
    strategyStyle: !1,
    discountStrategy: !1,
    discountStrategyAb: "Z",
    discountStrategyBtnStatus: !0
  },
  observers: {
    discount: function() {
      this.dealDiscountText()
    }
  },
  lifetimes: {
    attached: function() {
      var t = this.data,
        e = t.topicInfo,
        n = t.type2component,
        o = t.questionData;
      if (e && e.type) {
        var a = n[e.type],
          r = !1,
          s = !1;
        (e.type === i.QUEST_TYPE.Single || e.type === i.QUEST_TYPE.Multiple) && (r = e.optionInfos && e.optionInfos.findIndex((function(t) {
          return t.optionPrompt
        })) > -1, s = e.optionInfos && e.optionInfos.findIndex((function(t) {
          return "DISCOUNT_STRATEGY" === t.optionPrompt
        })) > -1), this.setData({
          skyline: "skyline" === this.renderer,
          emojiList: e.optionInfos || [],
          component: a || "",
          strategyStyle: r,
          discountStrategy: s,
          discountStrategyAb: o.abExpGroup
        })
      }
      this.dealDiscountText()
    }
  },
  methods: {
    questionClick: function(t) {
      if (!this.data.replySuccess) {
        var e = this.data.topicInfo,
          n = t.currentTarget.dataset,
          o = n.item,
          a = n.type,
          r = o;
        if (("multipleother" === a || "singleother" === a) && (r = {
            order: -1,
            content: o
          }), (e.type === i.QUEST_TYPE.Score || e.type === i.QUEST_TYPE.Star || e.type === i.QUEST_TYPE.Emoji) && (e.replyResultInfo = [{
            order: 1,
            content: r
          }]), e.type === i.QUEST_TYPE.Single && (e.replyResultInfo = [{
            order: r.order,
            content: r.content
          }]), e.type === i.QUEST_TYPE.Multiple) {
          var s = e.replyResultInfo || [],
            l = s.findIndex((function(t) {
              return t.content === r.content
            }));
          l > -1 ? s.splice(l, 1) : s.push({
            order: r.order,
            content: r.content
          }), e.replyResultInfo = s
        }
        if (e.type === i.QUEST_TYPE.Comment) {
          var u = t.detail.value;
          u ? (e.replyResultInfo = [{
            order: 1,
            content: u
          }], e.directResult = u) : e.replyResultInfo = []
        } else null != o && (e.directResult = o.content || o);
        this.triggerEvent("itemClick", e)
      }
    },
    commentotherClick: function(t) {
      if (!this.data.replySuccess) {
        var e = this.data.topicInfo,
          n = t.detail.value;
        e.subResultValue = n, e.directResult = n, this.triggerEvent("itemClick", e)
      }
    },
    dealDiscountText: function() {
      var t = this.data,
        e = t.discountStrategy,
        n = t.discount,
        i = t.discountStrategyAb,
        o = t.discountStrategyBtnStatus;
      if (e && n) {
        var a = n.already,
          r = n.remain,
          s = n.cashback,
          l = n.real,
          u = {
            highlight: "",
            normal: ""
          },
          c = "A" === i ? l : r;
        a + c > 0 ? a > 0 && c > 0 ? u = "A" === i && o ? {
          highlight: "发现您有¥" + c + "优惠未使用，是否使用？",
          normal: "",
          showBtn: !0
        } : "B" === i || "A" === i && !o ? {
          highlight: "您有¥" + c + "优惠未使用 ",
          normal: "当前订单已享¥" + a + "优惠，在上方【预定可享】区域可勾选未选择的优惠"
        } : {
          highlight: "您有¥" + c + "优惠未使用 ",
          normal: "当前订单已享¥" + a + "优惠，上方【本单优惠】区域还有未选择的优惠，勾选后预计可再省¥" + c
        } : a > 0 ? u = {
          highlight: "当前订单已享最大优惠(共省¥" + a + ") ",
          normal: "机票价格实时变动，建议您在当前低价时尽快支付"
        } : c > 0 && (u = "A" === i && o ? {
          highlight: "发现您有¥" + c + "优惠未使用，是否使用？",
          normal: "",
          showBtn: !0
        } : "B" === i || "A" === i && !o ? {
          highlight: "您有¥" + c + "优惠未使用 ",
          normal: "在上方【预定可享】区域可勾选未选择的优惠"
        } : {
          highlight: "您有¥" + c + "优惠未使用 ",
          normal: "在上方【本单优惠】区域勾选后，本订单预计可省¥" + c
        }) : s > 0 && (u = {
          highlight: "出行后可提现¥" + s + " ",
          normal: "当前已享最大优惠，建议尽快支付"
        }), this.setData({
          discountText: u
        })
      }
    },
    discountClick: function(t) {
      var e = t.currentTarget.dataset.item;
      e || (this.setData({
        discountStrategyBtnStatus: !1
      }), this.dealDiscountText()), this.triggerEvent("discountClick", e)
    }
  }
});