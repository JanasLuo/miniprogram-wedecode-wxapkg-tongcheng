var t = require("../../../../mergeTraincommon/script/tUtil.js");
Component({
  properties: {
    vipMileage: {
      type: Object,
      value: null
    }
  },
  data: {
    visible: !1
  },
  methods: {
    show: function() {
      this.data.vipMileage.showPop && (t.getStorage("VIPMileagePromotionPopup") || (this.setData({
        visible: !0
      }), t.pushEvent("lby-LichengActivity-show", {
        activityID: this.data.vipMileage.code,
        abGroup: this.data.vipMileage.abGroup
      }), t.setStorage("VIPMileagePromotionPopup", this.data.vipMileage.code), this.triggerEvent("hideAdPop")))
    },
    hide: function() {
      this.setData({
        visible: !1
      })
    },
    onClose: function() {
      this.setData({
        visible: !1
      }), this.triggerEvent("close")
    }
  },
  lifetimes: {
    attached: function() {
      var t = this;
      setTimeout((function() {
        t.show()
      }), 1e3)
    }
  }
});