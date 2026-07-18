(0, require("../../utils/proxy").$Component)({
  properties: {
    defaultHeight: {
      type: Number,
      value: 0
    },
    visible: {
      type: Boolean,
      value: !1,
      observer: function(e) {
        this.handleVisibleChange(e)
      }
    }
  },
  data: {
    height: 0
  },
  lifetimes: {
    ready: function() {
      var e = this;
      this.properties.visible && wx.nextTick((function() {
        e.updateContentHeight()
      }))
    }
  },
  methods: {
    handleVisibleChange: function(e) {
      var t = this;
      e ? wx.nextTick((function() {
        setTimeout((function() {
          t.updateContentHeight()
        }), 50)
      })) : this.setData({
        height: this.properties.defaultHeight
      })
    },
    updateContentHeight: function() {
      this.ensureCalculateHeight()
    },
    ensureCalculateHeight: function() {
      var e = this;
      this.createSelectorQuery().select("#content-wrapper").boundingClientRect((function(t) {
        if (t) {
          var i = t.height ? t.height + 2 : 0;
          e.properties.visible && e.setData({
            height: i
          })
        } else e.properties.visible && e.setData({
          height: e.properties.defaultHeight
        })
      })).exec()
    }
  }
});