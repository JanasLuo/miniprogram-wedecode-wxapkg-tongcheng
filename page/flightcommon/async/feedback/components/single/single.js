var e, t = require("../../../../util/iComponent"),
  i = (e = t) && e.__esModule ? e : {
    default: e
  };
require("../../common");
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
    questionIndex: 0
  },
  lifetimes: {
    attached: function() {}
  },
  methods: {
    itemClick: function(e) {
      var t = e.detail;
      this.triggerEvent("itemClick", t);
      for (var i = this.data, o = i.topicInfos, n = i.questionIndex + 1; n < o.length && !o[n].topicShow;) n++;
      n < o.length ? this.setData({
        questionIndex: n
      }) : this.triggerEvent("reply")
    }
  }
});