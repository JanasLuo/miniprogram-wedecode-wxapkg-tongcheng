var e = require("../../../../../utils/proxy"),
  t = require("../../../../../track/eventTrack");
wx.tn.regeneratorRuntime;
(0, e.$Component)({
  properties: {
    journeyInfo: {
      type: Object,
      value: {}
    },
    productCode: {
      type: String,
      value: ""
    },
    productName: {
      type: String,
      value: ""
    }
  },
  data: {
    isExpanded: !1,
    hasOverflow: !1,
    mapVisible: !1,
    details: []
  },
  observers: {
    journeyInfo: function(e) {
      e && e.details && e.details.length > 0 && (this.setData({
        isExpanded: !1,
        hasOverflow: !1
      }), this.checkHeight())
    }
  },
  lifetimes: {
    ready: function() {
      this.checkHeight()
    },
    attached: function() {
      t.EventTrack.track(101012, {
        type: "product",
        productCode: this.properties.productCode,
        productName: this.properties.productName
      })
    }
  },
  methods: {
    toggleExpand: function() {
      t.EventTrack.track(101013, {
        type: "product",
        clickType: this.data.isExpanded ? "收起" : "查看更多"
      }), this.setData({
        isExpanded: !this.data.isExpanded
      })
    },
    checkHeight: function() {
      var e = this;
      wx.nextTick((function() {
        var t = e.createSelectorQuery();
        t.select(".journey-inner").boundingClientRect(), t.exec((function(t) {
          t[0] && (t[0].height > 602 / 750 * wx.getSystemInfoSync().windowWidth && e.setData({
            hasOverflow: !0
          }))
        }))
      }))
    }
  }
});