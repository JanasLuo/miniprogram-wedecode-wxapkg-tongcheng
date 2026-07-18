Component({
  properties: {
    visible: {
      type: Boolean,
      value: !1
    },
    zIndex: {
      type: Number,
      value: 100
    },
    closeOnClickOverlay: {
      type: Boolean,
      value: !0
    },
    position: {
      type: String,
      value: "center"
    }
  },
  methods: {
    handleClickOverlay: function() {
      this.data.closeOnClickOverlay && this.handleClose()
    },
    handleClose: function() {
      this.setData({
        visible: !1
      }), this.triggerEvent("close")
    },
    preventStop: function() {}
  }
});