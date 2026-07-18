Component({
  properties: {
    shownum: {
      type: Number,
      value: 0,
      observer: function(t) {
        var e = this;
        2 > t ? setTimeout((function() {
          e.setData({
            showB: !0
          })
        }), 100) : this.setData({
          showB: !1
        })
      }
    }
  },
  lifetimes: {
    detached: function() {
      this.setData({
        show: !1
      })
    }
  },
  pageLifetimes: {
    show: function() {
      this.setData({
        show: !0
      })
    },
    hide: function() {
      this.setData({
        show: !1
      })
    }
  },
  data: {
    showB: !0,
    show: !0
  },
  methods: {
    onLeave: function(t) {
      this.triggerEvent("back", {
        back: 1
      })
    },
    onBeforeEnter: function(t) {},
    onEnter: function(t) {},
    onAfterEnter: function(t) {},
    onBeforeLeave: function(t) {
      this.setData({
        showB: !1
      })
    },
    onAfterLeave: function(t) {},
    onClickOverlay: function(t) {}
  }
});