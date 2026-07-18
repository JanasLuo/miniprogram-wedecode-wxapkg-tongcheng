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
    }
  },
  data: {
    questionIndex: 0,
    unSingleShow: !1,
    btnDisabled: !1,
    ntype: [n.QUEST_TYPE.Single, n.QUEST_TYPE.Score, n.QUEST_TYPE.Star, n.QUEST_TYPE.Emoji]
  },
  observers: {
    topicInfos: function(t) {
      this.checkBtnDisabled()
    }
  },
  lifetimes: {
    attached: function() {
      var t = this.data,
        e = t.topicInfos,
        i = t.ntype;
      e && e[0] && -1 === i.indexOf(e[0].type) && this.setData({
        unSingleShow: !0
      })
    }
  },
  methods: {
    itemClick: function(t) {
      var e = t.detail;
      this.triggerEvent("itemClick", e);
      var i = this.data,
        n = i.topicInfos,
        o = i.questionIndex,
        s = i.unSingleShow,
        a = i.ntype;
      if (!s) {
        for (var l = o + 1; l < n.length && !n[l].topicShow;) l++;
        l < n.length ? (console.log("nextIndex", l, n[l]), this.setData({
          questionIndex: l
        }), n && n[l] && -1 === a.indexOf(n[l].type) && this.setData({
          unSingleShow: !0
        })) : this.triggerEvent("reply")
      }
    },
    checkBtnDisabled: function() {
      var t = !1;
      this.data.topicInfos.filter((function(t) {
        return t.topicShow && t.type !== n.QUEST_TYPE.Single
      })).some((function(t) {
        return t.required && (!t.replyResultInfo || 0 === t.replyResultInfo.length)
      })) && (t = !0), this.setData({
        btnDisabled: t
      })
    },
    submit: function() {
      this.data.btnDisabled || this.triggerEvent("reply")
    }
  }
});