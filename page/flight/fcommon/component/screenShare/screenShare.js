Component({
  properties: {
    shareScreen: {
      type: Object,
      value: {},
      observer: "init"
    }
  },
  data: {},
  lifetimes: {
    attached: function() {
      this.setData({
        skyline: "skyline" === this.renderer
      })
    }
  },
  methods: {
    init: function() {
      this.screenTimer()
    },
    closeScreen: function() {
      this.triggerEvent("closeScreen")
    },
    goShare: function() {
      this.closeScreenTimer && clearTimeout(this.closeScreenTimer), this.screenTimer()
    },
    screenTimer: function() {
      var e = this;
      this.data.shareScreen && this.data.shareScreen.show && (this.closeScreenTimer = setTimeout((function() {
        e.triggerEvent("closeScreen")
      }), 3e3))
    }
  }
});