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
      value: "价格说明"
    },
    categorylist: {
      type: Array,
      value: []
    },
    discountList: {
      type: Array,
      value: []
    },
    savePrice: {
      type: Number,
      value: 0
    },
    footerSlot: {
      type: Boolean,
      value: !1
    }
  },
  methods: {
    onClose: function() {
      this.triggerEvent("close")
    }
  }
});