(0, require("../../../utils/proxy").$Component)({
  options: {
    multipleSlots: !0
  },
  buffer: !1,
  properties: {
    visible: {
      type: Boolean,
      value: !1,
      observer: function(e) {
        this.buffer !== e && (this.buffer = e, e && (this._openTime = Date.now(), this.setData({
          delayVisible: !0
        })))
      }
    },
    title: {
      type: String,
      value: ""
    },
    titleBorder: {
      type: Boolean,
      value: !1
    },
    titleSlot: {
      type: Boolean,
      value: !1
    },
    closeIcon: {
      type: Boolean,
      value: !1
    },
    footerSlot: {
      type: Boolean,
      value: !1
    },
    scrollAuto: {
      type: Boolean,
      value: !1
    },
    scrollBuffer: {
      type: Boolean,
      value: !1
    },
    safeArea: {
      type: Boolean,
      value: !1,
      observer: function(e) {
        var t = e ? "safe-padding-bottom" : "";
        t !== this.data.safeAreaClass && this.setData({
          safeAreaClass: t
        })
      }
    },
    heightFull: {
      type: Boolean,
      value: !1
    },
    disableRoot: {
      type: Boolean,
      value: !1
    },
    destroyOnClose: {
      type: Boolean,
      value: !0
    },
    height: {
      type: String,
      value: "auto"
    },
    minHeight: {
      type: String,
      value: "30vh"
    },
    maxHeight: {
      type: String,
      value: "80vh"
    },
    enhanced: {
      type: Boolean,
      value: !1
    },
    bounces: {
      type: Boolean,
      value: !0
    },
    showScrollbar: {
      type: Boolean,
      value: !0
    },
    contentStyle: {
      type: String,
      value: ""
    },
    containerStyle: {
      type: String,
      value: ""
    }
  },
  data: {
    delayVisible: !1,
    safeAreaClass: "",
    contentHeight: 0,
    scrollTop: 0
  },
  observers: {
    delayVisible: function(e) {
      e && this.updateHeight()
    }
  },
  methods: {
    _calcDuration: function() {
      var e = this._openTime ? Math.floor((Date.now() - this._openTime) / 1e3) : 0;
      return {
        staySeconds: e,
        stayTime: [Math.floor(e / 3600), Math.floor(e % 3600 / 60), e % 60].map((function(e) {
          return String(e).padStart(2, "0")
        })).join(":")
      }
    },
    updateHeight: function() {
      var e = this;
      if (this.properties.scrollAuto) return 0 !== this.data.contentHeight ? void this.setData({
        contentHeight: 0
      }, this.updateHeight) : void wx.nextTick((function() {
        wx.createSelectorQuery().in(e).select("#content").boundingClientRect((function(t) {
          t && e.setData({
            contentHeight: t.height
          }, (function() {
            e.properties.scrollBuffer && e.setScrollTop(e.scrollTop)
          }))
        })).exec()
      }))
    },
    setScrollTop: function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      this.setData({
        scrollTop: e
      }), this.scrollTop = e
    },
    afterleave: function() {
      this.triggerEvent("afterleave")
    },
    closeAndUnmount: function() {
      this.setData({
        delayVisible: !1
      }), this.triggerEvent("closeAndUnmount")
    },
    close: function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        t = e.currentTarget || {},
        o = t.dataset,
        a = void 0 === o ? {
          closeType: "base"
        } : o,
        l = this._calcDuration(),
        i = l.staySeconds,
        n = l.stayTime;
      this.triggerEvent("close", {
        closeType: a.closeType,
        staySeconds: i,
        stayTime: n
      })
    },
    scroll: function(e) {
      var t = this,
        o = e.detail;
      this.properties.scrollBuffer && (clearTimeout(this.timeout), this.timeout = setTimeout((function() {
        t.scrollTop = o.scrollTop
      }), 100))
    }
  }
});