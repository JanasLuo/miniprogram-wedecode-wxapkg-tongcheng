var t = require("../../../../../utils/proxy");
wx.tn.regeneratorRuntime;
(0, t.$Component)({
  options: {
    multipleSlots: !0
  },
  properties: {
    activeIndex: {
      type: Number,
      default: 0,
      observer: function(t, i) {
        t !== i && this.animateToIndex(t)
      }
    },
    currentNearByHeight: {
      type: String,
      default: "auto"
    }
  },
  data: {
    currentPosition: 0,
    isAnimating: !1,
    isMounted: !1
  },
  lifetimes: {
    attached: function() {
      this.setData({
        isMounted: !0,
        currentPosition: 100 * -this.properties.activeIndex
      })
    },
    detached: function() {
      this.setData({
        isMounted: !1
      })
    }
  },
  methods: {
    animateToIndex: function(t) {
      var i = this;
      if (!this.data.isAnimating) {
        var e = Math.abs(this.data.currentPosition) / 100,
          n = Math.abs(t - e),
          a = 100 * -t;
        if (Math.abs(n) > 1) {
          var s = 100 * -(e + (t > e ? 1 : -1));
          this.setData({
            currentPosition: s
          }), setTimeout((function() {
            i.setData({
              isAnimating: !0,
              currentPosition: a
            })
          }), 16)
        } else this.setData({
          isAnimating: !0,
          currentPosition: a
        });
        setTimeout((function() {
          i.setData({
            isAnimating: !1
          })
        }), 200)
      }
    }
  }
});