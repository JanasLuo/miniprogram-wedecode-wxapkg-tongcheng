var t = null;
Component({
  properties: {
    data: {
      type: Object,
      value: {},
      observer: function(t, i) {
        var e = this;
        wx.nextTick((function() {
          e.init()
        }))
      }
    }
  },
  data: {
    noticeWidth: 0,
    maxWidth: 0,
    hideAnim: !1,
    animationData: {}
  },
  lifetimes: {
    attached: function() {
      var t = this;
      wx.createSelectorQuery().in(this).select(".notice__content").boundingClientRect((function(i) {
        t.setData({
          maxWidth: i.width
        })
      })).exec()
    },
    detached: function() {
      t && clearTimeout(t)
    }
  },
  methods: {
    init: function() {
      var t = this;
      return new Promise((function(i) {
        wx.createSelectorQuery().in(t).select(".notice__item").boundingClientRect((function(e) {
          t.setData({
            noticeWidth: e.width
          }), t.data.noticeWidth > t.data.maxWidth && t.runAnim(!0), i()
        })).exec()
      }))
    },
    raf: function(t) {
      return wx.createSelectorQuery().selectViewport().boundingClientRect().exec((function() {
        t()
      }))
    },
    runAnim: function(i) {
      var e = this,
        n = wx.createAnimation({
          duration: 0,
          timingFunction: "linear"
        }),
        a = i ? 0 : this.data.maxWidth;
      this.setData({
        animationData: n.translateX(a).step().export()
      });
      var c = 16 * (this.data.noticeWidth + a);
      this.raf((function() {
        var i = wx.createAnimation({
          duration: c,
          timingFunction: "linear",
          delay: 1
        });
        e.setData({
          animationData: i.translateX(-e.data.noticeWidth).step().export()
        }), t = setTimeout((function() {
          e.runAnim()
        }), c)
      }))
    },
    click: function(t) {
      this.triggerEvent("click", {
        fromChildComp: !0,
        info: t.currentTarget.dataset
      })
    }
  }
});