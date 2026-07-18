var t, e = require("../../../../util/iComponent"),
  i = (t = e) && t.__esModule ? t : {
    default: t
  },
  n = require("../../common");
(0, i.default)({
  properties: {
    topicInfos: {
      type: Object,
      value: {}
    },
    replySuccess: {
      type: Boolean,
      value: !1
    },
    questionData: {
      type: Object,
      value: {}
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
    source: {
      type: Number,
      value: 1
    },
    pageId: {
      type: String,
      value: ""
    }
  },
  data: {
    showBtn: !1,
    btnDisabled: !1,
    btnNewStyle: !1
  },
  observers: {
    topicInfos: function(t) {
      this.checkBtnShow(), this.checkBtnDisabled()
    }
  },
  lifetimes: {
    attached: function() {
      this.setData({
        btnNewStyle: ("A" === this.data.questionData.abExpGroup || "B" === this.data.questionData.abExpGroup) && 1 == this.data.source && "BOOK2" === this.data.pageId
      })
    }
  },
  methods: {
    checkBtnShow: function() {
      var t = this.data,
        e = t.topicInfos,
        i = t.showBtn;
      if (e)
        if (e.filter((function(t) {
            return t.topicShow
          })).length > 1) i = !0;
        else if (1 === e.filter((function(t) {
          return t.topicShow
        })).length) {
        var o = e.filter((function(t) {
          return t.topicShow
        }))[0];
        i = o.type === n.QUEST_TYPE.Comment || o.type === n.QUEST_TYPE.Multiple
      } else i = !1;
      this.setData({
        showBtn: i
      })
    },
    itemClick: function(t) {
      var e = t.detail;
      this.triggerEvent("itemClick", e);
      var i = this.data.topicInfos;
      if (1 === i.filter((function(t) {
          return t.topicShow
        })).length) {
        var o = i.filter((function(t) {
          return t.topicShow
        }))[0];
        o.type !== n.QUEST_TYPE.Comment && o.type !== n.QUEST_TYPE.Multiple && this.triggerEvent("reply")
      }
    },
    checkBtnDisabled: function() {
      var t = !1;
      this.data.topicInfos.filter((function(t) {
        return t.topicShow
      })).some((function(t) {
        return t.required && (!t.replyResultInfo || 0 === t.replyResultInfo.length)
      })) && (t = !0), this.setData({
        btnDisabled: t
      })
    },
    submit: function() {
      this.data.btnDisabled || this.triggerEvent("reply")
    },
    discountClick: function(t) {
      this.triggerEvent("discountClick", t.detail)
    }
  }
});