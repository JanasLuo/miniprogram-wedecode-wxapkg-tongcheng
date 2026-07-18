var t = getApp();
Component({
  properties: {
    monthCardData: Object,
    advanceList: {
      type: Array,
      value: [],
      observer: function(t, e) {
        this.init()
      }
    },
    customStyleName: {
      type: String,
      value: ""
    },
    toInit: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    grabMatchRule: !1,
    scrollLeft: 0,
    grabFitRule: t.globalData.train.grabFitRule
  },
  methods: {
    initSlider: function() {
      var t = this.selectComponent("#advanceSlider");
      wx.nextTick((function() {
        t && t.init()
      }))
    },
    init: function() {
      var e = this.data.advanceList.find((function(t) {
        return t.checked
      }));
      this.setData({
        advanceChecked: e || {},
        grabMatchRule: t.globalData.train.grabMatchRule,
        scrollLeft: 0
      })
    },
    submitSliderEv: function(t) {
      var e = this.data.advanceList,
        a = t.detail.targetIndex;
      if (e[a].disabled) {
        var n = e.findIndex((function(t) {
            return t.checked
          })),
          i = this.selectComponent("#advanceSlider");
        i && i.setSlider(n)
      } else {
        var r = e.map((function(t, e) {
          var n = Object.assign({}, t);
          return n.checked = a == e, n
        }));
        r.length && this.triggerEvent("updateAdvanceList", {
          advanceList: r
        })
      }
    },
    speedUpEv: function() {
      var t = this.data.advanceList,
        e = t.findIndex((function(t) {
          return t.checked
        }));
      if (-1 == e && (e = 0), e < t.length - 1) {
        var a = e + 1,
          n = this.selectComponent("#advanceSlider");
        n && n.setSlider(e), this.submitSliderEv({
          detail: {
            targetIndex: a
          }
        })
      }
    }
  }
});