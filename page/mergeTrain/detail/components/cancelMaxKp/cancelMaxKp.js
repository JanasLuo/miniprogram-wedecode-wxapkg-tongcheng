require("../../../../mergeTraincommon/script/tUtil.js");
Component({
  properties: {
    noVerify12306: {
      type: Object,
      value: {}
    }
  },
  data: {},
  methods: {
    init: function() {
      this.selectComponent("#noverify12306Model").show()
    },
    confirm: function() {
      this.close(!0), this.triggerEvent("noVerify12306Confirm")
    },
    cancel: function() {
      this.close(!0), this.triggerEvent("noVerify12306Cancel")
    },
    close: function(e) {
      this.selectComponent("#noverify12306Model").hide(), !e && this.triggerEvent("noVerify12306Close")
    }
  }
});