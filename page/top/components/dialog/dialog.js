(0, require("../../utils/proxy").$Component)({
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
      value: ""
    },
    content: {
      type: String,
      value: ""
    },
    cancelText: {
      type: String,
      value: "取消"
    },
    confirmText: {
      type: String,
      value: "确认"
    },
    customFooter: {
      type: Boolean,
      value: !1
    }
  },
  data: {},
  methods: {
    onClose: function() {
      this.triggerEvent("close")
    },
    onConfirm: function() {
      this.triggerEvent("confirm")
    },
    afterleave: function() {
      console.log("afterleave")
    },
    closeAndUnmount: function() {
      console.log("closeAndUnmount")
    }
  }
});