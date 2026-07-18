var t = require("../../../../../utils/proxy"),
  e = require("../../../../../track/eventTrack");
wx.tn.regeneratorRuntime;
(0, t.$Component)({
  properties: {
    visible: {
      type: Boolean,
      value: !1
    },
    explainObj: {
      type: Object,
      value: {},
      observer: function(t) {
        if (t) {
          var e = t.guide,
            r = t.couponList;
          this.setData({
            cardListLength: (r && r.length || 0) + (e ? 1 : 0)
          })
        }
      }
    },
    footerBtnText: {
      type: String,
      value: "知道了"
    }
  },
  observers: {},
  data: {
    cardListLength: 0
  },
  lifetimes: {
    attached: function() {}
  },
  methods: {
    onClose: function() {
      this.triggerEvent("close"), e.EventTrack.track("100917", {
        type: "关闭"
      })
    },
    onGoBuy: function() {
      this.triggerEvent("gobuy"), e.EventTrack.track("100917", {
        type: this.data.footerBtnText
      })
    }
  }
});