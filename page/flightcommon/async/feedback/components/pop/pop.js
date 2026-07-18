var t = require("../../common");
Component({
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
  observers: {
    topicInfos: function(t) {
      this.setData({
        topicInfoGreaterThanOne: t.slice(1)
      })
    },
    "topicInfoGreaterThanOne, questionIndex": function(e, n) {
      var i = e[n];
      this.setData({
        showPrev: e.findIndex((function(t) {
          return t.topicShow
        })) < n,
        isNext: (0, t.findLastIndex)(e, (function(t) {
          return t.topicShow
        })) > n,
        btnDisabled: i && i.required && (!i.replyResultInfo || !i.replyResultInfo[0])
      })
    }
  },
  data: {
    showPop: !1,
    questionIndex: 0,
    topicInfoGreaterThanOne: [],
    showPrev: !1,
    isNext: !0,
    btnDisabled: !1
  },
  methods: {
    itemClick0: function(t) {
      var e = this,
        n = t.detail;
      this.triggerEvent("itemClick", n);
      var i = this.data,
        o = i.questionIndex,
        s = i.topicInfoGreaterThanOne;
      if (s.filter((function(t) {
          return t.topicShow
        })).length > 0) {
        for (var r = o; r < s.length && !s[r].topicShow;) r++;
        this.setData({
          questionIndex: r,
          showPop: !0
        }, (function() {
          e.selectComponent("#pop").updateScrollHeight()
        }))
      } else this.triggerEvent("reply")
    },
    itemClick: function(t) {
      var e = t.detail;
      this.triggerEvent("itemClick", e)
    },
    popClose: function() {
      var t = this;
      this.setData({
        questionIndex: 0,
        showPop: !1
      }, (function() {
        t.selectComponent("#pop").updateScrollHeight()
      })), this.triggerEvent("clearpop")
    },
    prevClick: function() {
      var e = this,
        n = this.data,
        i = n.questionIndex,
        o = n.topicInfoGreaterThanOne,
        s = (0, t.findLastIndex)(o.slice(0, i), (function(t) {
          return t.topicShow
        }));
      this.setData({
        questionIndex: s
      }, (function() {
        e.selectComponent("#pop").updateScrollHeight()
      }))
    },
    nextClick: function() {
      var t = this,
        e = this.data,
        n = e.questionIndex,
        i = e.topicInfoGreaterThanOne,
        o = e.isNext;
      if (!e.btnDisabled)
        if (o) {
          for (var s = n + 1; s < i.length && !i[s].topicShow;) s++;
          this.setData({
            questionIndex: s
          }, (function() {
            t.selectComponent("#pop").updateScrollHeight()
          }))
        } else this.triggerEvent("reply"), this.setData({
          showPop: !1
        })
    }
  }
});