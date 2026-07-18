Component({
  options: {
    multipleSlots: !0
  },
  properties: {
    visible: {
      type: Boolean,
      value: !1
    },
    closeOnClickOverlay: {
      type: Boolean,
      value: !0
    },
    cancelText: {
      type: String,
      value: "取消"
    },
    cancelColor: {
      type: String,
      value: "#333"
    },
    confirmText: {
      type: String,
      value: "确定"
    },
    confirmColor: {
      type: String,
      value: "#06C584"
    },
    zIndex: {
      type: Number,
      value: 100
    },
    btnCount: {
      type: Number,
      value: 2
    },
    extendConfig: {
      type: Object,
      value: {}
    }
  },
  methods: {
    preventStop: function() {},
    handleClose: function() {
      this.triggerEvent("close")
    },
    handleCancel: function() {
      this.triggerEvent("cancel")
    },
    handleConfirm: function() {
      this.triggerEvent("confirm")
    }
  }
});