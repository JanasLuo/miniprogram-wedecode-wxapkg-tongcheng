(0, require("../../../../../utils/proxy").$Component)({
  properties: {
    showCashBackPop: Boolean,
    cashBackData: Object
  },
  methods: {
    onClose: function(o) {
      this.setData({
        showCashBackPop: !1
      }), this.triggerEvent("closeCashBackPop", !1)
    }
  }
});