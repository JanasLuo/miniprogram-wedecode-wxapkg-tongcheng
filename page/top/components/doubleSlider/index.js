var t = require("../../../../@babel/runtime/helpers/regeneratorRuntime");

function e(t) {
  return function() {
    var e = t.apply(this, arguments);
    return new Promise((function(t, a) {
      return function i(n, r) {
        try {
          var s = e[n](r),
            u = s.value
        } catch (t) {
          return void a(t)
        }
        return s.done ? void t(u) : Promise.resolve(u).then((function(t) {
          i("next", t)
        }), (function(t) {
          i("throw", t)
        }))
      }("next")
    }))
  }
}
var a = require("../../utils/proxy");
wx.tn.regeneratorRuntime;
(0, a.$Component)({
  properties: {
    min: {
      type: Number,
      value: 0
    },
    max: {
      type: Number,
      value: 100
    },
    step: {
      type: Number,
      value: 1
    },
    minValue: {
      type: Number,
      value: 20
    },
    maxValue: {
      type: Number,
      value: 80
    }
  },
  data: {
    minPosition: 0,
    maxPosition: 100,
    selectedWidth: 60,
    sliderWidth: 0,
    activeThumb: null,
    minLabelClass: "",
    maxLabelClass: ""
  },
  lifetimes: {
    attached: function() {
      this.calculatePositions()
    }
  },
  methods: {
    calculatePositions: function() {
      var t = this.properties,
        e = t.min,
        a = t.max - e,
        i = (t.minValue - e) / a * 100,
        n = (t.maxValue - e) / a * 100,
        r = n - i,
        s = 10 > n - i;
      this.setData({
        minPosition: i,
        maxPosition: n,
        selectedWidth: r,
        minLabelClass: s ? "left" : "",
        maxLabelClass: s ? "right" : ""
      })
    },
    getSliderWidth: function() {
      var t = this;
      return new Promise((function(e) {
        t.createSelectorQuery().select(".slider-track").boundingClientRect((function(a) {
          t.setData({
            sliderWidth: a.width
          }), e(a.width)
        })).exec()
      }))
    },
    handleTrackTap: function(a) {
      var i = this;
      return e(t().mark((function e() {
        var n, r, s, u, o, h;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return n = i.properties, r = n.min, s = n.max, u = n.step, o = n.minValue, h = n.maxValue, t.next = 3, i.getSliderWidth();
            case 3:
              t.sent, i.createSelectorQuery().select(".slider-track").boundingClientRect((function(t) {
                var e = (a.detail.x - t.left) / t.width * 100,
                  n = r + e / 100 * (s - r),
                  c = Math.round(n / u) * u,
                  m = Math.abs(i.data.minPosition - e);
                if (Math.abs(i.data.maxPosition - e) >= m) {
                  var l = Math.min(h - u, c);
                  i.setData({
                    minValue: l
                  }), i.triggerEvent("changeend", {
                    min: l,
                    max: h
                  })
                } else {
                  var d = Math.max(o + u, c);
                  i.setData({
                    maxValue: d
                  }), i.triggerEvent("changeend", {
                    min: o,
                    max: d
                  })
                }
              })).exec();
            case 6:
            case "end":
              return t.stop()
          }
        }), e, i)
      })))()
    },
    handleMinTouchStart: function(a) {
      var i = this;
      return e(t().mark((function e() {
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return i.setData({
                activeThumb: "min"
              }), i.startX = a.touches[0].pageX, i.startMin = i.properties.minValue, t.next = 5, i.getSliderWidth();
            case 5:
            case "end":
              return t.stop()
          }
        }), e, i)
      })))()
    },
    handleMinTouchMove: function(t) {
      if ("min" === this.data.activeThumb) {
        var e = this.properties,
          a = e.min,
          i = e.max,
          n = e.step,
          r = e.maxValue,
          s = this.data.sliderWidth,
          u = (t.touches[0].pageX - this.startX) / s * 100 / 100 * (i - a),
          o = this.startMin + u;
        o = Math.max(a, Math.min(o, r - n)), o = Math.round(o / n) * n, this.setData({
          minValue: o
        }), this.calculatePositions(), this.triggerEvent("change", {
          min: o,
          max: r
        })
      }
    },
    handleMinTouchEnd: function() {
      this.setData({
        activeThumb: null
      }), this.triggerEvent("changeend", {
        min: this.properties.minValue,
        max: this.properties.maxValue
      })
    },
    handleMaxTouchStart: function(a) {
      var i = this;
      return e(t().mark((function e() {
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return i.setData({
                activeThumb: "max"
              }), i.startX = a.touches[0].pageX, i.startMax = i.properties.maxValue, t.next = 5, i.getSliderWidth();
            case 5:
            case "end":
              return t.stop()
          }
        }), e, i)
      })))()
    },
    handleMaxTouchMove: function(t) {
      if ("max" === this.data.activeThumb) {
        var e = this.properties,
          a = e.min,
          i = e.max,
          n = e.step,
          r = e.minValue,
          s = this.data.sliderWidth,
          u = (t.touches[0].pageX - this.startX) / s * 100 / 100 * (i - a),
          o = this.startMax + u;
        o = Math.min(i, Math.max(o, r + n)), o = Math.round(o / n) * n, this.setData({
          maxValue: o
        }), this.calculatePositions(), this.triggerEvent("change", {
          min: r,
          max: o
        })
      }
    },
    handleMaxTouchEnd: function() {
      this.setData({
        activeThumb: null
      }), this.triggerEvent("changeend", {
        min: this.properties.minValue,
        max: this.properties.maxValue
      })
    }
  },
  observers: {
    "min, max, step, minValue, maxValue": function() {
      this.calculatePositions()
    }
  }
});