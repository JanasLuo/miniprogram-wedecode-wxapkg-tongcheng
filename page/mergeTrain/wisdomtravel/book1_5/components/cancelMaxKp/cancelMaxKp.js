Component({
  properties: {
    noVerify12306: {
      type: Object,
      value: {},
      observer: function(e) {
        console.log("val", e), e.configTextList && (e.configTextList.proBriefDes = ((e.configTextList || {}).proBriefDes || "").replace(/@salePrice/g, "¥" + e.salePrice), this.setData({
          noVerify12306: e
        }))
      }
    }
  },
  data: {},
  methods: {
    init: function() {
      this.selectComponent("#noverify12306Model").show()
    },
    confirm: function() {
      this.close(1), this.triggerEvent("noVerify12306Confirm")
    },
    cancel: function() {
      this.close(1), this.triggerEvent("noVerify12306Cancel")
    },
    close: function(e) {
      this.selectComponent("#noverify12306Model").hide()
    }
  }
});