Component({
  properties: {},
  data: {
    show: !1,
    title: "",
    duration: 2e3,
    lastTitle: "",
    lastShowTime: 0,
    timer: null
  },
  methods: {
    showToast: function(t) {
      var a = t.title,
        i = t.duration,
        e = void 0 === i ? 2e3 : i,
        s = Date.now();
      a === this.data.lastTitle && s - this.data.lastShowTime < 1e3 || (clearTimeout(this.data.timer), this._showToast(a, e, s))
    },
    _showToast: function(t, a, i) {
      var e = this;
      this.setData({
        show: !0,
        title: t,
        lastTitle: t,
        lastShowTime: i || Date.now()
      }), this.data.timer = setTimeout((function() {
        e.setData({
          show: !1
        })
      }), a)
    },
    hideToast: function() {
      clearTimeout(this.data.timer), this.setData({
        show: !1
      })
    }
  },
  detached: function() {
    clearTimeout(this.data.timer)
  }
});