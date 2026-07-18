var t = require("../../../../mergeTraincommon/script/tUtil.js");
Component({
  properties: {
    advanceList: {
      type: Array,
      value: [],
      observer: function(t, i) {
        var e = this;
        wx.nextTick((function() {
          e.init()
        }))
      }
    }
  },
  data: {
    trackWidth: 0,
    stepWidth: 0,
    progressWidth: 0,
    disabledWidth: 0,
    closeAnim: !1,
    grabFitRule: t.getGlobalTrainData("grabFitRule")
  },
  methods: {
    init: function() {
      var t = this;
      this.progressX = 0, this.progressStart = 0;
      var i = this.data.advanceList,
        e = this.createSelectorQuery(),
        r = e.select("#slider"),
        s = e.select("#list > .combo-item");
      r.boundingClientRect(), s.boundingClientRect(), e.exec((function(e) {
        var r = e[0],
          s = e[1],
          a = r.width - s.width,
          n = a / (i.length - 1),
          o = i.findIndex((function(t) {
            return t.checked
          })),
          h = 0;
        i.forEach((function(t, i) {
          t.disabled && (h = i + 1)
        })), t.setData({
          trackWidth: a,
          stepWidth: n,
          progressWidth: o * n,
          disabledWidth: h * n
        })
      }))
    },
    touchSliderEv: function(t) {
      var i = this,
        e = this.data.trackWidth,
        r = t.currentTarget.dataset.type,
        s = 0;
      if ("left" == r) s = 0;
      else if ("right" == r) s = e;
      else if ("track" == r) {
        var a = t.touches[0].pageX - t.currentTarget.offsetLeft;
        if (0 > a || a > e) return;
        s = a
      }
      this.setData({
        progressWidth: s
      }, (function() {
        i.modifySlider()
      }))
    },
    touchStartEv: function(t) {
      this.progressX = t.touches[0].pageX, this.progressStart = this.data.progressWidth
    },
    touchMoveEv: function(t) {
      var i = this.data.trackWidth,
        e = this.progressStart,
        r = this.progressX,
        s = e + (t.touches[0].pageX - r);
      0 > s ? s = 0 : s > i && (s = i), this.setData({
        progressWidth: s,
        closeAnim: !0
      })
    },
    touchEndEv: function() {
      var t = this;
      this.setData({
        closeAnim: !1
      }, (function() {
        t.modifySlider()
      }))
    },
    modifySlider: function() {
      var t = this,
        i = this.data,
        e = i.trackWidth,
        r = i.progressWidth,
        s = e / (i.advanceList.length - 1),
        a = 0;
      (e - r) % s != 0 && s - (e - r) % s > s / 2 && (a = 1);
      var n = (Math.floor(r / s) + a) * s,
        o = Math.round(n / s);
      this.setData({
        progressWidth: o * s
      }, (function() {
        t.submitSlider(o)
      }))
    },
    submitSlider: function(t) {
      this.triggerEvent("submit", {
        targetIndex: t
      })
    },
    setSlider: function(t) {
      var i = this.data.stepWidth;
      this.setData({
        progressWidth: t * i
      })
    }
  }
});