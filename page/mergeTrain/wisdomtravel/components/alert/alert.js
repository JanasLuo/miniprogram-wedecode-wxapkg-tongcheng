Component({
  options: {
    multipleSlots: !0
  },
  properties: {
    visible: {
      type: Boolean,
      value: !1
    },
    title: {
      type: String,
      value: "温馨提示"
    },
    message: {
      type: String,
      value: ""
    },
    closeOnClickOverlay: {
      type: Boolean,
      value: !1
    },
    zIndex: {
      type: Number,
      value: 110
    },
    autoClose: {
      type: Boolean,
      value: !1
    },
    mainText: {
      type: String,
      value: "知道了"
    },
    mainColor: String,
    otherText: String,
    otherColor: String,
    btnCount: {
      type: Number,
      value: 1
    }
  },
  methods: {
    handleClose: function() {
      this.triggerEvent("close")
    },
    handleAutoClose: function() {
      this.data.autoClose && (this.handleClose(), this.setData({
        visible: !1
      }))
    },
    handleOther: function() {
      this.triggerEvent("sure", {
        type: "other"
      }), this.handleAutoClose()
    },
    handleMain: function() {
      this.triggerEvent("sure", {
        type: "main"
      }), this.handleAutoClose()
    }
  }
});