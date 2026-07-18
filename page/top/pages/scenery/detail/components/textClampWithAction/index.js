var e = require("../../../../../utils/proxy");
wx.tn.regeneratorRuntime;
(0, e.$Component)({
  properties: {
    contentText: {
      type: String,
      value: "",
      observer: function(e) {
        e && (this.setData({
          isExpanded: !1,
          isMeasured: !1
        }), this.calculateHeight())
      }
    },
    expandable: {
      type: Boolean,
      value: !1
    },
    textClass: {
      type: String,
      value: ""
    }
  },
  data: {
    isExpanded: !1,
    hasOverflow: !1,
    isMeasured: !1,
    exactLineHeight: 0
  },
  methods: {
    toggleExpand: function() {
      if (this.properties.expandable) {
        var e = !this.data.isExpanded;
        this.triggerEvent("statusChange", {
          isExpanded: e,
          text: this.properties.contentText
        }), this.setData({
          isExpanded: e
        })
      }
    },
    calculateHeight: function() {
      var e = this;
      this.properties.contentText && wx.nextTick((function() {
        var t = e.createSelectorQuery();
        t.select(".measure-container").boundingClientRect(), t.select(".measure-line").boundingClientRect(), t.exec((function(t) {
          if (t[0] && t[1]) {
            var i = t[0].height,
              a = t[1].height;
            e.setData({
              exactLineHeight: a,
              hasOverflow: i > 2 * a + 2,
              isMeasured: !0
            })
          }
        }))
      }))
    }
  }
});