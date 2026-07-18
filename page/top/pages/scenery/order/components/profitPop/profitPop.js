(0, require("../../../../../utils/proxy").$Component)({
  properties: {
    showProfitPop: Boolean,
    descAssetsInfo: Array
  },
  methods: {
    onClose: function(o) {
      this.setData({
        showProfitPop: !1
      }), this.triggerEvent("closeProfitPop", !1)
    }
  }
});