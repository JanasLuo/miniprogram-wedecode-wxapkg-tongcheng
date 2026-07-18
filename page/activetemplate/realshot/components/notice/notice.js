Component({
  properties: {
    show: {
      type: Boolean,
      value: !1
    }
  },
  data: {},
  methods: {
    onCloseBtn: function() {
      this.triggerEvent("closeBtn")
    },
    onCancel: function() {
      this.triggerEvent("cancel")
    },
    onConfirm: function() {
      this.triggerEvent("confirm")
    },
    preventTouchMove: function() {}
  }
});